# Revisão prévia das dependências NuGet

Data da consulta: 2026-12-06. Escopo: somente referências diretas já presentes nos dois `.csproj`; nenhuma versão foi adicionada ou atualizada. A revisão de identidade, versão e metadados públicos não equivale à aprovação do código dos pacotes.

| Projeto | Pacote e versão fixada | Identidade/procedência publicada no NuGet | Compatibilidade/observação |
| --- | --- | --- | --- |
| API | `Microsoft.EntityFrameworkCore.Design` 10.0.8 | Prefixo reservado Microsoft; proprietário Microsoft | Alvo .NET 10. `PrivateAssets=all`; inclui dependências transitivas necessárias ao design/restore. [Ficha NuGet](https://www.nuget.org/packages/Microsoft.EntityFrameworkCore.Design/10.0.8) |
| API | `Microsoft.OpenApi` 2.7.5 | Prefixo reservado Microsoft | Ficha oficial NuGet indica suporte a .NET 8 e .NET Standard compatível com .NET 10. Versão mantida como existente. [Ficha NuGet](https://www.nuget.org/packages/Microsoft.OpenApi/2.7.5) |
| API | `Npgsql.EntityFrameworkCore.PostgreSQL` 10.0.1 | Proprietários publicados: `roji`, `Npgsql` | Pacote PostgreSQL/EF Core para .NET 10. Há versões posteriores no feed, mas não foram propostas atualizações. [Ficha NuGet](https://www.nuget.org/packages/Npgsql.EntityFrameworkCore.PostgreSQL/10.0.1) |
| API | `Swashbuckle.AspNetCore` 10.1.7 | Proprietário publicado: `domaindrivendev` | Documentação OpenAPI para ASP.NET Core; ficha lista ativos `net10.0` e dependências Swashbuckle correlatas. [Ficha NuGet](https://www.nuget.org/packages/Swashbuckle.AspNetCore/10.1.7) |
| Testes | `Microsoft.NET.Test.Sdk` 17.14.1 | Prefixo reservado Microsoft; proprietários Microsoft e vstest | Infraestrutura de teste; para `net8.0`, a ficha lista `Microsoft.CodeCoverage` e `Microsoft.TestPlatform.TestHost`. [Ficha NuGet](https://www.nuget.org/packages/Microsoft.NET.Test.Sdk/17.14.1) |
| Testes | `Microsoft.EntityFrameworkCore.InMemory` 10.0.8 | Prefixo reservado Microsoft; proprietários Microsoft/EntityFramework | Compatível com .NET 10. A própria ficha alerta que o provider InMemory não é recomendado como substituto de banco relacional em testes; resultados não provam equivalência com PostgreSQL. [Ficha NuGet](https://www.nuget.org/packages/Microsoft.EntityFrameworkCore.InMemory/10.0.8) |
| Testes | `xunit` 2.9.3 | Prefixo reservado; proprietário publicado `xunit` | **Depreciado/legado e sem manutenção de funcionalidades**; a ficha informa que só receberá correções de segurança. Registrado como risco conhecido; a versão fica inalterada para não ampliar escopo. [Ficha NuGet](https://www.nuget.org/packages/xunit/2.9.3) |
| Testes | `xunit.runner.visualstudio` 3.1.5 | Proprietário publicado `xunit` | Adaptador de descoberta/execução para Visual Studio Test Platform; ficha e versão oficial. `PrivateAssets=all` evita propagar o adaptador como dependência pública. [Ficha NuGet](https://www.nuget.org/packages/xunit.runner.visualstudio/3.1.5) |

## Limites antes da resolução

- O PR não contém lockfiles nem grafo transitivo revisado. Dois `packages.lock.json` de origem incerta apareceram depois da troca para a branch bootstrap; foram deixados intactos, untracked e não foram usados ou enviados. Assim, não é possível usar esses arquivos como evidência aprovada nem afirmar quais versões transitivas serão aceitas.
- A ficha pública de cada pacote confirma a identidade registrada e os metadados listados; não prova que o conteúdo é benigno nem que a conta/publicação não foi comprometida. A exigência de assinatura do repositório, os signers confiáveis e `dotnet nuget verify --all` são verificações complementares no runner.
- O índice oficial de vulnerabilidades NuGet respondeu com atualização `2026-12-06T05:44:42Z`; porém, sem restore e sem consumir o payload de advisories, esta revisão não declara a árvore sem vulnerabilidades. O resolver executará a auditoria SDK para a árvore completa e deve falhar em NU1900–NU1905. O artefato de lockfiles só pode ser aprovado depois de analisar o grafo e os avisos efetivos.
- Acesso aos metadados oficiais consultados: [NuGet Gallery](https://www.nuget.org/) e [índice oficial de vulnerabilidades](https://api.nuget.org/v3/vulnerabilities/index.json). A resolução aprovada é restrita ao runner GitHub hospedado. O agente não executou deliberadamente comandos restore/build/test locais; como os lockfiles apareceram de origem incerta, não afirmo que nenhum processo externo/IDE tenha baixado pacotes.

## Exceção de governança específica do fork

Autorizada pelo responsável em 2026-12-06, aplicável somente a `marcos314159/orbi-mvp`; não altera a Foundation nem `giovannadsr/orbi-mvp`:

- Na `main`, exige-se Pull Request, sem contagem obrigatória de aprovações nem aprovação por outra pessoa; mantém-se enforcement para administradores, proibição de force-push/exclusão e descarte de aprovações obsoletas. A exceção não muda a exigência de PR.
- Nos environments do Orbi, `marcos314159` é revisor humano obrigatório, `prevent_self_review=false`, `can_admins_bypass=false`; deployments só podem vir de branches protegidas. Revisões automatizadas de agentes são evidência técnica e não foram registradas como aprovações humanas.
- A variável `ORBI_NUGET_RESOLUTION_ENABLED=approved` foi habilitada para permitir o dispatch manual após o bootstrap chegar à `main`. `ORBI_NUGET_EXECUTION_ENABLED` e `ORBI_GHCR_PUBLICATION_ENABLED` seguem ausentes. Os workflows legados de CI, CodeQL e publish continuam desativados até serem substituídos pelas versões gated.

## Estado, SDK e evidências remotas

Verificado em 2026-12-06 (horário de São Paulo):

- PR de bootstrap [#1](https://github.com/marcos314159/orbi-mvp/pull/1), branch `bootstrap/nuget-resolution`, base `main` no commit `50954a3862664475d880ac7968d721b2de1e9b66`. Permanece aberto e não mergeado. A branch de desenvolvimento `devops/integration-delivery` não foi enviada.
- A abertura do PR disparou os workflows legados. [Orbi CI run 47731298265](https://github.com/marcos314159/orbi-mvp/actions/runs/47731298265) falhou na etapa `dotnet restore` antes de iniciar o restore: o runner tinha SDKs até `10.0.404`, mas `global.json` exigia exatamente `10.0.400` com roll-forward desabilitado. O workflow legado usava `setup-dotnet@v4` com `dotnet-version: 10.0.x`; essa faixa resolveu para o SDK mais novo instalado, incompatível com o pin. Build, testes e Docker foram pulados. [CodeQL run 47731298273](https://github.com/marcos314159/orbi-mvp/actions/runs/47731298273) também falhou sem build. Não há evidência de download NuGet nesses runs.
- O SDK `10.0.400` existe no canal oficial .NET 10. Os workflows novos usam `setup-dotnet@v6` com `global-json-file: global.json`, que instala a versão exata declarada; a incompatibilidade observada era da configuração antiga, não indisponibilidade do SDK. A validação operacional ainda depende do resolver hospedado. [Downloads oficiais .NET 10](https://dotnet.microsoft.com/en-us/download/dotnet/10.0), [setup-dotnet: leitura de global.json](https://github.com/actions/setup-dotnet#using-the-global-json-file-input).
- Para evitar nova execução sem gates, os workflows legados `Orbi CI`, `CodeQL`, `Publish Docker image` e `Publicar Orbi no GitHub Pages` foram desativados no fork. O Pages tinha gatilho push em `main`; foi desativado para impedir deploy incidental no merge, que não foi autorizado.
- As proteções e environments foram relidos pela API depois da exceção: PR continua obrigatório; aprovação requerida é zero e `require_last_push_approval=false`; enforcement de admins, force-push/exclusão proibidos permanecem. Os três environments usam o dono como reviewer humano, permitem autoaprovação e bloqueiam bypass administrativo.
- O agente Codex deixou revisão técnica no PR sobre o commit `9ae16e1`; a atualização posterior `38a2232` só mudou documentação. O comentário do agente e a revisão automatizada não são aprovação humana.
- A variável de resolução está habilitada, mas o workflow só existe na branch proposta até o PR ser mergeado. Execução e publicação seguem desativadas. O job de resolução ainda precisa da aprovação humana requerida pelo environment após o dispatch.
- O proprietário ainda pode alterar/remover as próprias configurações remotas. `can_admins_bypass=false` protege o gate durante a execução, mas não impede um administrador de editar a política.
- Surgiram dois lockfiles untracked no clone com origem não verificada. Nenhum comando `dotnet restore` foi executado pelo agente; ainda assim, uma restauração automática do IDE não pode ser descartada. Os arquivos e qualquer cache local foram preservados sem inspeção/uso adicional; os lockfiles só serão aceitos após serem gerados pelo resolver hospedado e revisados.

## Lockfiles resolvidos no runner hospedado

O run aprovado [47735216737](https://github.com/marcos314159/orbi-mvp/actions/runs/47735216737) em `a34f1786575e0d5a33289b398e259abf9954084d` gerou o artefato [16023487962](https://github.com/marcos314159/orbi-mvp/actions/runs/47735216737/artifacts/16023487962). O artefato foi revisado e explicitamente aprovado pelo responsavel. SHA-256 da API: `e110ee455c8239bcde11ca3704e523777cbdcd8a7fe62bc64f2507bcceffb7db`; SHA-256 dos testes: `6203a97e29dbedd0ebaa8f6d12cdc578fce544d7e242d4e43d81f90987a82eb3`.

A auditoria reportou nenhum pacote vulneravel na arvore revisada naquele momento. As assinaturas e a lista oficial viva de signers passaram. Sao resultados pontuais: nao garantem que futuras advisories nao surjam nem que pacote assinado seja benigno. A divergencia EF Relational (10.0.8 na API; 10.0.4 nos testes) e permitida pelo intervalo de Npgsql 10.0.1 e decorre do EF Design privado na API; build/test hospedado ainda precisa confirmar compatibilidade.

Os lockfiles locais de origem incerta no clone principal permanecem intocados e nao foram usados. Nenhum restore/build/test local foi executado. O runner hospedado nao tem filtragem obrigatoria de egress conforme excecao Orbi aprovada. O workflow de resolucao emitiu avisos nao bloqueantes de deprecacao do ElementTree; foi preparada correcao minima para substituir testes de verdade de Element por comparacao explicita com `None`.
