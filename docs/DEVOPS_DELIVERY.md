# Guia técnico — Integração DevOps do Orbi

**Integrantes:** Marcos de Sousa Morais de Melo e Giovanna de Sousa Rodrigues.

Este documento complementa o [README](../README.md) com os procedimentos de operação e manutenção da entrega. As evidências foram produzidas no fork `marcos314159/orbi-mvp`. A integração no repositório original e a configuração dos respectivos ambientes são etapas distintas.

## Estado validado

| Critério | Resultado |
| --- | --- |
| API REST e banco | API e PostgreSQL implantados localmente a partir da imagem publicada |
| Versionamento | GitHub Flow; PRs #1, #2 e #3 integrados no fork |
| CI | Push/PR configurados; execução hospedada com sete testes aprovados |
| Falha controlada | 6 testes aprovados e 1 falha de regressão, seguida de 7/7 aprovados |
| Artefatos | Publicação .NET, relatórios TRX e imagem Docker |
| Entrega | v1.0.0 publicada no GHCR; deploy por digest validado |
| Infraestrutura | Docker Compose, configuração externa e volume persistente |
| Segurança | Lockfiles, assinaturas, auditoria e CodeQL executados |
| Observabilidade | HTTP 503 com banco parado; HTTP 200 após recuperação sem reiniciar a API |
| Rollback | Procedimento documentado, não executado entre versões |
| Colaboração | Revisão e integração final no repositório original ainda pendentes |

## Evidências rastreáveis

| Item | Referência |
| --- | --- |
| Bootstrap | [PR #1](https://github.com/marcos314159/orbi-mvp/pull/1), merge `a34f178` |
| Lockfiles e CI | [PR #2](https://github.com/marcos314159/orbi-mvp/pull/2), merge `46b2077` |
| Regressão e correção | [PR #3](https://github.com/marcos314159/orbi-mvp/pull/3), merge `b09fa88` |
| Resolução NuGet | [47735216737](https://github.com/marcos314159/orbi-mvp/actions/runs/47735216737) |
| Lockfiles candidatos | [Artefato 16023487962](https://github.com/marcos314159/orbi-mvp/actions/runs/47735216737/artifacts/16023487962) |
| CI vermelho | [47741923879](https://github.com/marcos314159/orbi-mvp/actions/runs/47741923879) |
| CI verde | [47742651636](https://github.com/marcos314159/orbi-mvp/actions/runs/47742651636) |
| Relatório TRX verde | [Artefato 16026732936](https://github.com/marcos314159/orbi-mvp/actions/runs/47742651636/artifacts/16026732936) |
| Publicação .NET | [Artefato 16026766743](https://github.com/marcos314159/orbi-mvp/actions/runs/47742651636/artifacts/16026766743) |
| CodeQL | [47742651647](https://github.com/marcos314159/orbi-mvp/actions/runs/47742651647) |
| Build Docker | [47742651643](https://github.com/marcos314159/orbi-mvp/actions/runs/47742651643) |
| Imagem do PR | [Artefato 16025584808](https://github.com/marcos314159/orbi-mvp/actions/runs/47742651643/artifacts/16025584808) |
| CI pós-merge | [47761195936](https://github.com/marcos314159/orbi-mvp/actions/runs/47761195936) |
| CodeQL pós-merge | [47761195970](https://github.com/marcos314159/orbi-mvp/actions/runs/47761195970) |
| GHCR v1.0.0 | [47761937515](https://github.com/marcos314159/orbi-mvp/actions/runs/47761937515) |

Imagem implantada:

```text
ghcr.io/marcos314159/orbi-mvp/orbi-api@sha256:0591c4d3e30a1d5cfa0ec2d3d0d3ea41480ba6bd57303d67936a334900d8384b
```

O SHA-256 do arquivo tar do build do PR foi registrado como `e677eb7877078a0bf89ccfdc6b86155b06416b2acb3665def0ed212937869c0c`. Esse hash não é o digest do manifesto publicado no GHCR. A publicação reconstrói e valida a imagem a partir da main, depois verifica o tar gerado no mesmo run antes do push. As tags v1.0.0 e latest apontavam para o mesmo digest na publicação validada.

Os artefatos do Actions têm retenção limitada: candidatos NuGet por três dias, artefatos de CI e imagem por 14 dias. Não confundir a expiração de um artefato com a inexistência da execução.

## Operação e demonstração local

Siga as instruções do README com Docker Desktop/Engine em execução e arquivo `.env` ignorado pelo Git. O ambiente utiliza dados sintéticos e a imagem publicada, não build local.

1. Inicie os serviços com `docker compose up -d --no-build --wait`.
2. Confira `docker compose ps` e `GET /health`.
3. Abra o frontend com Live Server em localhost ou 127.0.0.1 na porta 5500.
4. Cadastre um conteúdo na interface e consulte `GET /api/courses` no Swagger. Use exclusivamente dados de demonstração.
5. Pare somente o banco: `docker compose stop database`. Consulte `curl.exe -i http://localhost:8080/health` e os logs.
6. Recupere com `docker compose start --wait database` e repita a consulta.

Resultado observado em 7 de dezembro de 2026: ambos os serviços iniciaram saudáveis, o endpoint retornou HTTP 503 durante a parada do PostgreSQL e HTTP 200 após sua recuperação, sem reiniciar a API. A captura do terminal integra o PDF acadêmico.

Para atualizar ou reverter, selecione o digest publicado da versão desejada, altere `ORBI_IMAGE` no arquivo local e execute `docker compose pull api` e `docker compose up -d --no-build --no-deps --wait api`. Verifique o health check e os endpoints. Não remova o volume do banco. O rollback exige uma versão anterior disponível e compatível com o esquema; apenas uma versão foi validada para esta entrega.

## Segurança de dependências e critérios de revisão

A exceção de segurança adotada no Orbi permite resolução e execução de dependências nos runners hospedados efêmeros, com revisão e gates. Ela aceita egress não filtrado no runner e não autoriza restore/build/test no notebook. Não altera a política global da Foundation.

- SDK fixado em 10.0.400 por `global.json`; Dockerfile utiliza o SDK correspondente.
- `NuGet.Config` limita fontes de pacotes a nuget.org, exige assinaturas e utiliza o feed oficial de auditoria.
- `scripts/verify-nuget-policy.py` verifica a configuração e compara o conjunto de signers com os metadados oficiais antes do restore. Mudanças devem ser revisadas; não aceitar fingerprints automaticamente.
- Os projetos usam lockfiles e auditam dependências diretas/transitivas; avisos NU1900–NU1905 são tratados como erros.
- O restore posterior utiliza `--locked-mode`, sem HTTP cache e com diretório de pacotes temporário no runner. A verificação de assinaturas precede build/test.
- Actions dos workflows NuGet, CI, CodeQL e publicação são fixadas por SHA; checkout sem persistência de credenciais. Não há cache compartilhado de pacotes.
- CodeQL utiliza modo manual para C# e compilação explícita sem restore implícito.
- Publicação separada da construção; somente o job publish recebe escrita em packages.

### Lockfiles aprovados

Fonte: run 47735216737, commit `a34f1786575e0d5a33289b398e259abf9954084d`.

| Arquivo | SHA-256 |
| --- | --- |
| src/Orbi.Api/packages.lock.json | `e110ee455c8239bcde11ca3704e523777cbdcd8a7fe62bc64f2507bcceffb7db` |
| tests/Orbi.Tests/packages.lock.json | `6203a97e29dbedd0ebaa8f6d12cdc578fce544d7e242d4e43d81f90987a82eb3` |

O artefato 16023487962 teve SHA-256 `4f1ff3248e16233da4ef1e8890d70b4c4c85e0fd584826148137de33fc0013ac`. Os candidatos foram revisados e integrados; arquivos locais de origem incerta foram excluídos. Os hashes auxiliam a rastreabilidade, mas não substituem a revisão humana.

O grafo revisado tinha 32 entradas na API, 36 nos testes e 55 identidades únicas. A API resolve EF Relational 10.0.8 e os testes 10.0.4, conforme as restrições de seus grafos; o build e os testes passaram. Consulte a [revisão de dependências](DEPENDENCY_REVIEW.md) para procedência e riscos conhecidos, incluindo xUnit legado e limitações do provider InMemory.

Assinaturas, hashes, auditoria e CodeQL não provam ausência de código malicioso ou vulnerabilidades desconhecidas. O runner pode acessar outros hosts, e a verificação de certificados e advisories exige acesso aos serviços correspondentes.

## Configuração em um repositório GitHub

As configurações de repositório são externas ao Git. A transferência dos YAMLs e lockfiles não copia regras de branch, environments, variáveis nem permissões.

### 1. Revisão e proteção

- Revisar os arquivos e o commit exato antes de liberar execução. Usar PR para a main, bloquear force-push e exclusão e configurar revisão/checagens compatíveis com a equipe.
- O fork de validação adotou uma exceção explícita de proprietário único: o dono é revisor humano obrigatório dos environments, pode aprovar o próprio run e a proteção continua exigindo PR. Não presumir que essa exceção se aplica ao repositório original; a dupla deve decidir sua configuração.
- Revisar as permissões de Actions e CodeQL e a disponibilidade dos controles para a visibilidade/plano do repositório.

### 2. Environments

Em Settings → Environments:

| Nome | Função | Referências autorizadas |
| --- | --- | --- |
| orbi-nuget-resolution | Resolução inicial de candidatos | main |
| orbi-nuget-execution | Restore travado, build, testes, CodeQL e imagem | main e refs/pull/*/merge |
| orbi-ghcr-publication | Publicação após construção/testes | main |

Configurar revisores humanos obrigatórios e desabilitar bypass administrativo quando suportado. Definir a regra de autoaprovação conforme os responsáveis e a governança aprovada. Não liberar ambientes sem os controles esperados.

### 3. Variáveis e gatilhos

Em Settings → Secrets and variables → Actions → Variables:

| Variável | Valor quando autorizada | Efeito |
| --- | --- | --- |
| ORBI_NUGET_RESOLUTION_ENABLED | approved | Permite resolução manual em main |
| ORBI_NUGET_EXECUTION_ENABLED | approved | Permite jobs de CI, CodeQL e imagem |
| ORBI_GHCR_PUBLICATION_ENABLED | approved | Permite publicação manual em main |
| ORBI_PAGES_DEPLOYMENT_ENABLED | approved | Permite publicação manual do frontend |

Manter ausentes as variáveis ainda não autorizadas. As variáveis habilitam o fluxo, não substituem a aprovação de cada environment.

Os workflows CI, CodeQL e build Docker possuem gatilhos de push em main, PR interno direcionado a main e dispatch em main. O filtro exclui PRs com head de outro repositório: o PR do fork para o original pode ter jobs ignorados. Não interpretar checks ignorados como validação. Após a integração autorizada, validar o commit da main do original e registrar seus próprios resultados.

O resolver é manual em main e não compila nem testa. Ele deve ser usado para mudanças de dependências previamente autorizadas; a árvore candidata precisa ser revisada antes de integrar novos locks e liberar build. Não é necessário resolver novamente versões idênticas já aprovadas só por mudar de repositório.

### 4. Publicação

No GitHub Actions, selecione **Build and publish Orbi image**, Run workflow, main e uma versão semântica como v1.0.0. A publicação exige a variável de execução, a variável de publicação e as aprovações dos respectivos environments.

O workflow primeiro constrói/testa a versão do commit, gera um tar e registra seu hash. O job publish baixa exclusivamente o artefato desse run, verifica o SHA-256 e usa o token temporário do GitHub para publicar no GHCR.

O caminho GHCR é derivado de `GITHUB_REPOSITORY`. Se a publicação ocorrer no repositório original, o namespace será diferente daquele usado na demonstração do fork. Verificar permissões do pacote, escolher a visibilidade autorizada e registrar o novo digest. O usuário pode continuar utilizando a imagem validada do fork sem publicar outra, enquanto o objetivo for reproduzir a demonstração local.

Tags de versão devem ser tratadas como identificadores de release, sem reutilização deliberada. Tags são tecnicamente mutáveis; utilizar o digest do manifesto para implantar/reverter.

### 5. GitHub Pages

A publicação estática é manual e possui uma variável própria. Não substitui o backend e não expõe o PostgreSQL. A demonstração executa o frontend via servidor HTTP local; não disponibilizar publicamente a API sem autenticação, HTTPS e revisão da arquitetura.

## Histórico de desenvolvimento e limitações

O [registro histórico anterior à consolidação](https://github.com/marcos314159/orbi-mvp/blob/b09fa8852d52cd0676aa209ecccfeb7e987b0525/docs/DEVOPS_DELIVERY.md) permanece no Git, incluindo adoção da Foundation, planejamento, bloqueios e falhas intermediárias. Suas descrições de pendências são históricas; este guia e o README apresentam o estado consolidado.

Falhas anteriores de instalação do SDK, CodeQL e compilação CS0161 foram diagnosticadas durante a preparação. Elas não substituem a demonstração obrigatória de falha de um teste. Os commits de teste e correção foram preservados; o CI vermelho efetivamente falhou porque a exceção esperada não foi lançada, e o CI verde executou os sete testes.

Limitações: login demonstrativo e interesses locais, progresso compartilhado entre usuários, EF InMemory não equivalente a PostgreSQL, EnsureCreated sem migrations, ausência de autenticação real e apenas uma versão publicada validada para rollback. A Foundation permanece como infraestrutura de desenvolvimento separada; não é requisito para executar a aplicação publicada.
