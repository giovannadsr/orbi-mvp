#!/usr/bin/env python3
"""Fail closed unless NuGet.Config matches the live official nuget.org signer list."""

import json
import ssl
import sys
import urllib.request
from urllib.parse import urlparse
import xml.etree.ElementTree as ET


SERVICE_INDEX = "https://api.nuget.org/v3/index.json"
AUDIT_INDEX = "https://data.nuget.org/v3/index.json"
SIGNATURE_RESOURCE = "RepositorySignatures/5.0.0"
SHA256_OID = "2.16.840.1.101.3.4.2.1"
NS = ""


def get_json(url):
    request = urllib.request.Request(url, headers={"User-Agent": "Orbi-NuGet-Policy-Check"})
    with urllib.request.urlopen(request, timeout=20, context=ssl.create_default_context()) as response:
        return json.load(response)


def children(node):
    return list(node) if node is not None else []


def main():
    path = sys.argv[1] if len(sys.argv) == 2 else "NuGet.Config"
    root = ET.parse(path).getroot()

    sources = root.find("packageSources")
    package_sources = [(item.attrib.get("key"), item.attrib.get("value"))
                       for item in children(sources) if item.tag == "add"]
    if package_sources != [("nuget.org", SERVICE_INDEX)]:
        raise SystemExit("NuGet package sources must contain only official nuget.org")

    audit = root.find("auditSources")
    audit_sources = [(item.attrib.get("key"), item.attrib.get("value"))
                     for item in children(audit) if item.tag == "add"]
    if audit_sources != [("nuget.org-audit", AUDIT_INDEX)]:
        raise SystemExit("NuGet audit source must be the official vulnerability feed")

    config = root.find("config")
    settings = {item.attrib.get("key"): item.attrib.get("value")
                for item in children(config) if item.tag == "add"}
    if settings.get("signatureValidationMode") != "require":
        raise SystemExit("NuGet signatureValidationMode must be require")

    mapping = root.find("packageSourceMapping")
    mapped_sources = children(mapping)
    if (len(mapped_sources) != 1 or mapped_sources[0].tag != "packageSource"
            or mapped_sources[0].attrib.get("key") != "nuget.org"
            or [item.attrib.get("pattern") for item in mapped_sources[0]
                if item.tag == "package"] != ["*"]):
        raise SystemExit("All package IDs must map to the sole nuget.org source")

    trusted = root.find("trustedSigners")
    repositories = [item for item in children(trusted) if item.tag == "repository"]
    authors = [item for item in children(trusted) if item.tag == "author"]
    if (authors or len(repositories) != 1
            or repositories[0].attrib.get("name") != "nuget.org"
            or repositories[0].attrib.get("serviceIndex") != SERVICE_INDEX):
        raise SystemExit("Only repository signatures from nuget.org may be trusted")

    configured = set()
    for cert in repositories[0].findall("certificate"):
        if cert.attrib.get("hashAlgorithm", "").upper() != "SHA256":
            raise SystemExit("Trusted signer fingerprints must use SHA256")
        if cert.attrib.get("allowUntrustedRoot", "true").lower() != "false":
            raise SystemExit("Untrusted certificate roots are not allowed")
        configured.add(cert.attrib.get("fingerprint", "").lower())
    if not configured or any(len(value) != 64 for value in configured):
        raise SystemExit("Trusted signer SHA256 fingerprints are missing or malformed")

    service = get_json(SERVICE_INDEX)
    resources = []
    for resource in service.get("resources", []):
        resource_types = resource.get("@type", [])
        if isinstance(resource_types, str):
            resource_types = [resource_types]
        if SIGNATURE_RESOURCE in resource_types:
            resources.append(resource)
    if len(resources) != 1:
        raise SystemExit("Official NuGet repository-signature resource is missing or ambiguous")

    signature_url = resources[0].get("@id", "")
    parsed_signature_url = urlparse(signature_url)
    if parsed_signature_url.scheme != "https" or parsed_signature_url.hostname != "api.nuget.org":
        raise SystemExit("NuGet repository-signature resource URL is not the official HTTPS host")

    signature_index = get_json(signature_url)
    if signature_index.get("allRepositorySigned") is not True:
        raise SystemExit("nuget.org no longer reports all packages repository-signed")
    live = {item["fingerprints"][SHA256_OID].lower()
            for item in signature_index.get("signingCertificates", [])}
    if not live or live != configured:
        print("Configured fingerprints:", *sorted(configured), sep="\n  ")
        print("Live nuget.org fingerprints:", *sorted(live), sep="\n  ")
        raise SystemExit("Signer list changed; stop and review before any restore")

    print("nuget.org signer fingerprints match the official live repository-signature index:")
    for fingerprint in sorted(live):
        print(f"  {fingerprint}")


if __name__ == "__main__":
    main()
