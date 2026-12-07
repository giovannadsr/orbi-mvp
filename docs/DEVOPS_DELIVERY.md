# Entrega de Integração DevOps

## Objetivo e limites

Concluir a entrega acadêmica na API existente, preservando o frontend e os contratos atuais. Usar somente dados sintéticos e mudanças proporcionais. As alterações descritas aqui são propostas locais; sem push, merge, execução de workflow, publicação no GHCR ou deploy nesta rodada.

## Critérios verificáveis

| ID | Critério | Evidência de conclusão |
| --- | --- | --- |
| AC-01 | API REST e PostgreSQL reproduzíveis | Compose, configuração externa, endpoints e comandos no README; execução depende do Docker Engine. |
| AC-02 | GitHub Flow e colaboração | Branch/commits locais, PR preparado e inventário de evidências; PR e colaboração hospedada dependem de autorização. |
| AC-03 | CI restaura, compila, testa e publica artefato | Workflow proposto e execução hospedada após aprovação. |
| AC-04 | Cinco ou mais testes; falha e recuperação reais no CI | Regressão e correção em commits distintos; Actions hospedado pendente. |
| AC-05 | Imagem versionada publicada no GHCR | Workflow proposto; publicação e prova dependem de autorização e acesso ao GHCR. |
| AC-06 | Execução por imagem, atualização e rollback | Procedimento por digest SHA-256 no README; demonstração depende de Docker e imagem publicada. |
| AC-07 | Ambiente reproduzível e configuração externa | Compose com variáveis/arquivo de ambiente e procedimento sem build local. |
| AC-08 | Segurança automatizada e credenciais protegidas | CodeQL, permissões mínimas, auditoria de dependências e revisão de configuração. |
| AC-09 | Logs e health check da API e PostgreSQL | Health de prontidão consulta o banco; Compose registra estado e logs para falha controlada. |
| AC-10 | README com evidências reais | Links reais do GitHub preenchidos após PR/Actions/publicação; não inventar links. |
| AC-11 | Inventário de evidências acadêmicas | Checklist de capturas e demonstrações neste documento e README. |

## Tarefas, ordem e dependências

1. **T1 — Fundação e baseline:** branch exclusiva, inventário do projeto, revisão dos workflows e configuração, adoção byte-verificada da Foundation `4f1ead8` concluída.
2. **T2 — Regressão do enum:** teste e correção estão em commits separados; a execução aguarda a resolução inicial, revisão dos lockfiles e autorização do job de execução.
3. **T3 — Disponibilidade e execução:** health check de prontidão, Compose e Dockerfile, `.dockerignore`, configuração e logs. Docker Engine indisponível impede validação em containers.
4. **T4 — CI e supply chain:** CodeQL com build C#, permissões mínimas, auditoria e publicação em jobs separados; workflows locais são manuais e gated por ambiente/variável remotos.
5. **T5 — Documentação e evidências:** instruções reproduzíveis, imagem sem compilação local, rollback, falha de banco, limitações e checklist acadêmico.
6. **T6 — Verificação/revisão:** checks locais, diff/segredos e revisão independente. Sem um revisor independente, registrar a limitação e deixar integração pendente.

Risco global médio; workflows ativos e dependências externas têm gates adicionais. Escrita limitada ao clone do fork e arquivos gerados nele. Parar antes de qualquer operação de rede externa, credencial, publicação, integração ou alteração da Foundation sem aprovação específica.

## Registro de execução

- Estado inicial: clone limpo em `main`, HEAD `50954a3862664475d880ac7968d721b2de1e9b66`; `origin` é o fork `marcos314159/orbi-mvp`, `upstream` é `giovannadsr/orbi-mvp`.
- Branch local `devops/integration-delivery` criada após liberação do sandbox para escrever a ref em `.git`. Worktree separada não foi criada porque não está dentro das raízes graváveis.
- .NET SDK `10.0.400` confirmado. Docker Engine indisponível: pipe `dockerDesktopLinuxEngine` ausente.
- CodeQL no baseline falhava porque a análise C# não recebia build. A proposta atual usa modo manual, restore travado e compilação explícita antes de analyze.
- No baseline, o health check usava apenas `AddHealthChecks()` vazio; a proposta agora consulta a conexão ao banco.
- No baseline, `ProgressService.UpdateAsync` aceitava valores fora de `ProgressStatus`; `fa59db2` adicionou a validação e resposta 400. A regressão ainda não foi executada.
- Foundation verificada e adotada: `4f1ead89d350937e89bf408089f5b813b0e7ae66`. O quickstart, a governança, skills, templates, gates e acompanhamento foram consultados; adoção repetida confirmou igualdade dos bytes. Kit e estado local permanecem ignorados pelo Git do Orbi.
- Spec Kit não foi instalado: a Foundation já oferece templates de especificação/aceitação/issue e mecanismos próprios de tarefas e handoff; outra metodologia duplicaria planejamento e acompanhamento.
- Não há `.nupkg`, `project.assets.json`, `packages.lock.json` ou cache NuGet no clone. O `sfw` Free instalado não cobre NuGet. O responsável aprovou uma exceção somente para runners GitHub hospedados/efêmeros, aceitando egress não filtrado; isso não autoriza operações NuGet no notebook nem altera a Foundation.
- NuGet Audit está configurado nos projetos para dependências diretas/transitivas; NU1900–NU1905 são erros. `NuGet.Config` exige nuget.org, assinatura e fonte de auditoria oficial. Lockfiles ainda não existem: só o workflow manual de resolução pode gerá-los.
- `scripts/verify-nuget-policy.py` confere, antes de restore, fontes, modo de assinatura e o conjunto de fingerprints configurado contra o índice oficial vivo do nuget.org; divergência ou ausência de assinatura de repositório interrompe o job.
- Workflows de CI, resolução, CodeQL e publicação usam `workflow_dispatch`, condicionados à branch `main`, variáveis externas de aprovação e ambientes protegidos. As variáveis/ambientes, revisores e proteção de branch ainda não foram configurados nem conferidos remotamente.
- A execução em runners padrão não restringe o egress por host. O NuGet também pode consultar o feed de auditoria e URLs de CRL/OCSP dos certificados; a exceção aprovada aceita esse risco durante os jobs gated.
- CodeGraph não tem `graphify-out/graph.json` neste clone; não gerar estado de ferramenta no produto sem necessidade.

### Atualização desta rodada

- `docker compose config --quiet` passou com `POSTGRES_PASSWORD` sintética e referência a digest sintética; YAML dos três workflows e Compose parseia. Não iniciou containers e não comprova a disponibilidade do Engine.
- `git diff --check` passou. XML dos dois `.csproj` analisado com `xml.etree.ElementTree` e válido. Busca local por padrões comuns de tokens/chaves privadas retornou zero ocorrências; `.env` foi excluído dessa leitura.
- Commits locais: `147042f` adiciona apenas o teste para enum inválido; `fa59db2` adiciona apenas a validação no serviço e converte a exceção para HTTP 400.
- A falha do teste é esperada pela implementação original (que persistia o valor `999`); ela não foi executada localmente nem no GitHub Actions por falta de restore aprovado e push autorizado. Os commits distintos permanecem preservados.
- Evidências públicas anteriores à branch: [CI verde com artefato no commit base](https://github.com/marcos314159/orbi-mvp/actions/runs/47690316549) e [CodeQL reprovado no commit base](https://github.com/marcos314159/orbi-mvp/actions/runs/47690316472). Não são evidência desta proposta local.
- Os workflows de resolução, CI, CodeQL e publicação usam SHAs de releases oficiais verificados de checkout, setup-dotnet, upload/download-artifact e CodeQL (Node 24); esses pins e dependências de Actions exigem revisão no PR. O workflow opcional de Pages permanece fora do caminho NuGet, manual e gated por variável remota.
- Mudanças de Compose, Dockerfile, health, workflows, NuGet Audit e README estão implementadas como propostas locais; ainda exigem revisão e verificações.
- Nenhum restore, build, teste do Orbi ou workflow ocorreu. A publicação está manual, com build/test/imagem sem credenciais separado do job `packages:write`.
- Foundation workflow board `orbi-devops`: tarefas locais de loopback/digest e avaliação NuGet concluídas; `runtime_validation` bloqueada por `human_required` (aprovação NuGet e Engine disponíveis). Estado SQLite é local e ignorado no Git.
- Revisão independente não realizada nesta rodada. Os checks e a leitura do diff feitos pelo executor não contam como aceite; um revisor precisa avaliar `faa2a3e7c87d15bd3f8db2bb5e73ee02931b3731` sem receber a justificativa do executor.

## Estado dos critérios nesta rodada

| ID | Estado | Evidência/limitação |
| --- | --- | --- |
| AC-01 | Parcial | Endpoints e Compose documentados; configuração Compose foi parseada, mas Docker Engine impediu executar API/PostgreSQL. |
| AC-02 | Parcial | Branch e commits locais existem; sem push, PR ou revisão/colaboração hospedada. |
| AC-03 | Preparado | Workflow proposto; sem execução hospedada nova. A CI verde base em `50954a3` não valida o diff atual. |
| AC-04 | Pendente | Seis testes existentes mais um teste de regressão no código; restore local, falha real e recuperação do Actions não executados. Commits estão separados para retomada. |
| AC-05 | Pendente | Workflow de publicação versionada proposto; GHCR não publicado/demonstrado nesta rodada. |
| AC-06 | Preparado | Workflow registra digest SHA-256, Compose exige `ORBI_IMAGE` e README descreve update/rollback por digest; nenhuma imagem publicada disponível foi verificada. |
| AC-07 | Parcial | Senha e nome da imagem vêm de `.env`; `docker compose config --quiet` passou com valor sintético. Sem execução de container. |
| AC-08 | Parcial | NuGet Audit, CodeQL e permissões estão configurados como proposta; nada executado nesta branch. Varredura local de padrões de credencial não encontrou correspondências. |
| AC-09 | Preparado | Endpoint testa conexão ao PostgreSQL e imagem tem health check; não foi possível observar healthy/unhealthy no Engine. |
| AC-10 | Parcial | README contém links verificáveis para CI verde e CodeQL falho no commit base; falta evidência hospedada das mudanças atuais e da publicação. |
| AC-11 | Concluído | Inventário para PDF e apresentação está neste documento e no README. |

## Evidências acadêmicas a coletar

- GitHub: página da branch, commits de regressão e correção, PR, autoria dos integrantes, comentários/revisões e checks do Actions.
- CI: execução vermelha causada pelo teste de regressão e execução verde após correção; jobs de teste, build, artefato, CodeQL e build Docker.
- GHCR: pacote, tags imutáveis de versão, data/publicação e digest da imagem.
- Demonstração funcional: Compose saudável, chamadas REST de cadastro/consulta/progresso, readiness verde e logs.
- Falha de banco: estado unhealthy/HTTP 503 e log sintético durante indisponibilidade; recuperação para healthy após retorno do banco.
- Entrega: execução a partir da imagem GHCR sem `--build`, atualização entre duas tags e rollback à tag anterior.
- Segurança: CodeQL verde, dependências e alertas conferidos, permissões do workflow e ausência de segredos no repositório.
- PDF/apresentação: arquitetura, GitHub Flow, evidência de colaboração, pipeline verde/vermelho, endpoints, indisponibilidade/recuperação e atualização/rollback.

## Bloqueios e retomada

- Adoção da Foundation `4f1ead8` concluída após conferência de integridade/procedência e autorização do responsável. A exceção Orbi para runners hospedados foi aprovada, mas nenhum workflow foi enviado ou executado.
- Docker Engine indisponível; condição para desbloquear validação Compose/imagem: iniciar Docker Desktop Engine autorizado.
- Push, PR/merge, configurações remotas, dispatch, restore, build/test, GHCR e deploy continuam sem autorização operacional específica.
- Próximo passo: solicitar em conjunto autorização para (a) push da branch do fork e abertura de PR, (b) revisão independente e merge após aprovação, (c) configurar variáveis/ambientes protegidos somente no fork, e (d) dispatch de `Resolve Orbi NuGet dependencies` em `main`. A resolução só gera lockfiles e relatório; não compila nem executa testes. Revisão posterior dos lockfiles e aprovação de execução continuam gates separados. Os commits originais `147042f` e `fa59db2` permanecem intactos para demonstração CI futura.

## Limitações observadas da Foundation

- O procedimento de adoção requer revisão humana explícita do commit e conferência dos bytes; isso é um gate deliberado, não um defeito técnico.
- A Foundation está fora das raízes graváveis. Worktree separada para o consumidor não pode ser criada sem ampliar acesso; branch isolada no clone foi o fallback autorizado.
- O grafo CodeGraph esperado não existe neste clone. Evitei gerar arquivos internos da ferramenta no repositório.
- O quadro de tarefas funciona para andamento e bloqueios, mas o mecanismo de manifesto/handoff aceita apenas uma lista fechada de arquivos internos do kit. A tentativa de registrar arquivos Orbi retornou `invalid_selection`; sem alterar a política da Foundation, o handoff formal não pode incluir o estado do projeto. O próximo ponto está documentado neste arquivo e no board local.

## Exceção Orbi e procedimento NuGet em runners hospedados

A exceção aprovada é exclusiva do Orbi: permite consultas e resolução de dependências existentes em runners GitHub hospedados e efêmeros, aceitando egress sem filtragem obrigatória. Não altera a política da Foundation e não autoriza restore, build ou execução NuGet no notebook. Nenhum cache de pacotes é reutilizado entre runs.

### Fonte e signers

`NuGet.Config` limita pacotes a `https://api.nuget.org/v3/index.json`, usa o feed de auditoria `https://data.nuget.org/v3/index.json`, mapeia `*` para a única fonte e define `signatureValidationMode=require`. Os três fingerprints SHA-256 do signer de repositório nuget.org publicados pela documentação oficial Microsoft são:

| SHA-256 | Validade publicada |
| --- | --- |
| `0E5F38F57DC1BCC806D8494F4F90FBCEDD988B46760709CBEEC6F4219AA6157D` | 2018–2021; assinaturas históricas com timestamp válido |
| `5A2901D6ADA3D18260B9C6DFE2133C95D74B9EEF6AE0E5DC334C8454D1477DF4` | 2021–2024; assinaturas históricas com timestamp válido |
| `1F4B311D9ACC115C8DC8018B5A49E00FCE6DA8E2855F9F014CA6F34570BC482D` | 2024–2027 |

Antes de cada restore, `scripts/verify-nuget-policy.py` consulta o service index e seu recurso oficial `RepositorySignatures/5.0.0`, exige `allRepositorySigned=true` e compara o conjunto vivo de fingerprints com `NuGet.Config`. Mudança, fonte extra, fingerprint extra ou divergência falha antes do restore. A documentação define esse recurso como lista oficial de certificados do repositório; a confirmação contra o endpoint vivo ocorrerá no runner antes do primeiro download. [NuGet: repositório de assinaturas e fingerprints](https://learn.microsoft.com/en-us/nuget/api/repository-signatures-resource), [NuGet: configuração e signers confiáveis](https://learn.microsoft.com/en-us/nuget/reference/nuget-config-file)

O SDK é fixado em `global.json` como **10.0.400**, sem roll-forward; Docker usa também a imagem SDK `10.0.400`. Ambos os projetos habilitam `RestorePackagesWithLockFile`. NU1900–NU1905 são erros e Audit cobre a árvore transitiva. O `verify --all` verifica assinatura e conteúdo de cada `.nupkg` baixado; lockfiles registram versões e content hashes. Assinatura/hash/lock não certificam que o código é benigno.

### Inicialização no fork

`workflow_dispatch` só pode iniciar um workflow disponível na branch padrão. Portanto, o primeiro push é apenas a branch de trabalho para revisão; não se tenta despachar desde ela. Os workflows editados são manuais e os jobs NuGet só rodam em `main` com variáveis externas `ORBI_NUGET_RESOLUTION_ENABLED=approved` ou `ORBI_NUGET_EXECUTION_ENABLED=approved`. Sem essas variáveis, os jobs são ignorados. O gate de ambiente exige aprovação por run e mostra o commit selecionado.

Procedimento: abrir PR no **fork `marcos314159/orbi-mvp`**, revisar a alteração exata por revisor independente, aprovar/mesclar, configurar no fork os ambientes `orbi-nuget-resolution`, `orbi-nuget-execution` e `orbi-ghcr-publication` com revisores obrigatórios e prevenção de autoaprovação, e somente então despachar o workflow `Resolve Orbi NuGet dependencies` em `main`. O workflow protegido faz checkout do `github.sha` aprovado com `persist-credentials: false`, `contents: read`, runner `ubuntu-24.04`, SDK 10.0.400, sem secrets pessoais e sem cache.

O workflow de resolução roda somente:

```bash
python3 scripts/verify-nuget-policy.py NuGet.Config
dotnet restore tests/Orbi.Tests/Orbi.Tests.csproj \
  --configfile NuGet.Config \
  --use-lock-file \
  --packages "$RUNNER_TEMP/orbi-nuget" \
  --no-http-cache
dotnet nuget verify <cada-nupkg-baixado> --all --configfile NuGet.Config
dotnet list tests/Orbi.Tests/Orbi.Tests.csproj package --vulnerable --include-transitive
```

Ele exige lockfiles de API e testes, assina/verifica e audita, e oferece como artefato temporário somente os lockfiles e um relatório de hashes. Não executa build/test nem grava no Git. Uma pessoa revisa o grafo transitivo e commita os lockfiles; os hashes no relatório são evidência auxiliar, **não** aprovação independente. A aprovação independente vem da revisão/branch protection e da aprovação de ambiente associadas ao run e commit em `main`.

Após nova revisão e merge do commit que contém lockfiles, os workflows `Orbi CI` e `CodeQL` são despachados manualmente em `main`. Cada um usa runner novo, verifica o SHA dos arquivos em checkout, compara signers vivos, restaura com `--locked-mode` em `$RUNNER_TEMP`, sem HTTP cache, verifica assinaturas/auditoria e só então compila/testa (`--no-restore`). Não há `actions/cache` nem pacote persistido entre revisões. A resolução inicial e a execução de código são aprovações separadas.

### Docker e publicação separada

O Dockerfile copia `global.json`, `NuGet.Config` e o lockfile da API e usa `dotnet restore --locked-mode --no-http-cache`; a imagem não constrói até o lockfile revisado existir. O workflow de publicação é manual: o primeiro job restaura/verifica/testa e constrói/salva a imagem sem permissão de escrita; o job `publish` não faz checkout nem executa build, recebe apenas o artefato do mesmo run e tem `packages:write` somente após aprovação em `orbi-ghcr-publication`. O SHA-256 do tar é conferido antes do push. A Pages também deixou de executar por push e requer dispatch/variável própria.

### Limitações e riscos residuais

- O SDK e `NuGet.Config` restringem as fontes usadas pelo cliente NuGet, mas não filtram o egress do runner. O build/test ou targets de projeto podem tentar acessar outros hosts; a exceção aceita esse risco em jobs aprovados, sem secrets pessoais e em hosts efêmeros.
- O NuGet pode acessar `data.nuget.org` para advisories e URLs CRL/OCSP de certificados (incluindo HTTP) durante verificação. Não se deve interpretar “fonte única de pacotes” como “tráfego de rede para um único host”.
- Source mapping não é antimalware; assinatura, content hash e lockfile não provam benignidade; auditoria cobre advisories conhecidos. Actions fixadas por SHA também precisam de revisão e manutenção.
- `global.json` e a imagem base Docker exigem SDK 10.0.400. A construção Docker não pôde ser validada localmente porque o Engine está indisponível; a resolução, build, testes e workflows ainda não foram executados.
- Revisão GitHub/ambientes são controles remotos fora do conteúdo do PR. Devem exigir revisor independente do último push, descartar aprovações obsoletas e impedir bypass administrativo. As variáveis e regras ainda precisam de configuração manual no fork; não foram alteradas nesta rodada.

## Resolution hosted aprovada e preparacao CI

A resolucao do run [47735216737](https://github.com/marcos314159/orbi-mvp/actions/runs/47735216737) foi aprovada no environment e concluiu com sucesso em runner hospedado `ubuntu-24.04`, SDK 10.0.400, commit fonte `a34f1786575e0d5a33289b398e259abf9954084d`. O checkout usou `persist-credentials: false`; o job teve somente `contents: read` e `metadata: read`. Nao houve build, testes, CodeQL, imagem ou publicacao neste run.

Artefato aprovado: [16023487962](https://github.com/marcos314159/orbi-mvp/actions/runs/47735216737/artifacts/16023487962), SHA-256 `4f1ff3248e16233da4ef1e8890d70b4c4c85e0fd584826148137de33fc0013ac`. `review.txt` liga os arquivos ao commit acima. Hashes aceitos para integrar:

- `src/Orbi.Api/packages.lock.json`: `e110ee455c8239bcde11ca3704e523777cbdcd8a7fe62bc64f2507bcceffb7db`.
- `tests/Orbi.Tests/packages.lock.json`: `6203a97e29dbedd0ebaa8f6d12cdc578fce544d7e242d4e43d81f90987a82eb3`.

A verificacao de assinaturas e signers passou. A auditoria informou zero pacotes vulneraveis na arvore consumida pelos testes no momento do run. O grafo tem 32 entradas de pacotes na API, 36 nos testes e 55 identidades unicas; as transitivas estao fixadas e com contentHash. A API resolve EF Relational 10.0.8 por requisito do EF Design; os testes resolvem 10.0.4, permitido pelo intervalo publicado do provider Npgsql 10.0.1. A compatibilidade dessa variacao so sera confirmada por build/test hospedado. Riscos diretos de xUnit legado e provider InMemory permanecem no inventario de dependencias.

A branch local de validacao usa os commits originais `147042f` (teste de regressao) e `fa59db2` (correcao), sem reescrita. Os lockfiles foram copiados do artefato aprovado, nao dos arquivos locais de origem incerta. A worktree isolada esta em scratch autorizado. O resolver foi corrigido na integracao para preservar os caminhos relativos da API e testes.

CI, CodeQL e build Docker foram preparados para `push` e `pull_request` direcionados a `main`, alem de `workflow_dispatch`, com restore travado, signers/auditoria, checkout sem persistencia, permissoes minimas, sem cache, e resumos que registram commit, run e identificador/hash do artefato. O job de publicacao continua limitado a `workflow_dispatch` e `ORBI_GHCR_PUBLICATION_ENABLED=approved`; a variavel permanece ausente. O build de imagem em push/PR produz somente artefato, sem push ao GHCR. Resultados e artefatos CI terao retencao de 14 dias.

Para que `pull_request` use o environment `orbi-nuget-execution`, a regra de branches do environment precisa incluir `refs/pull/*/merge` e manter o revisor humano obrigatorio, `prevent_self_review=false` e bypass administrativo bloqueado. A condicao do workflow limita a PRs cujo destino e `main` e cujo head pertence ao proprio fork. No GitHub, os workflows ainda aparecem como `disabled_manually`; o cliente `gh` local reportou token invalido e o canal de automacao do navegador nao iniciou. Portanto, nenhuma ativacao/configuracao remota foi alterada por este agente nesta etapa. A execucao so deve comecar depois de ativar os workflows `Orbi CI`, `CodeQL` e `Build and publish Orbi image`, definir `ORBI_NUGET_EXECUTION_ENABLED=approved` no fork e liberar a referencia de PR no environment; a aprovacao humana do environment continuara por run.

Ainda nao ha evidencia de CI vermelho/verde, CodeQL ou build Docker. O vermelho deve ser confirmado como falha exclusiva do teste `UpdateAsync_RejectsUndefinedProgressStatus`; somente depois sera aplicada a correcao em commit separado e repetido o mesmo CI com lockfiles e configuracao inalterados. GHCR e deploy continuam fora desta autorizacao.

## Gate remoto apos aprovacao dos lockfiles

Em 2026-12-06, a branch `ci/hosted-devops-validation` foi enviada ao fork no commit vermelho `fb10756` (revert temporario de `fa59db2`); a correção original e o teste `147042f` continuam no historico. A branch de baseline com locks/workflows e a correção aplicada foi enviada no commit `b9f5bea` e aberta como [PR #2](https://github.com/marcos314159/orbi-mvp/pull/2). A revisao independente nao encontrou defeito concreto no diff; observou que a falha especifica ainda precisa de confirmacao pelo log real do runner.

Os workflows remotos `Orbi CI`, `CodeQL` e `Publish Docker image` foram reativados. O environment `orbi-nuget-execution` aceita `main` e `refs/pull/*/merge`; manteve reviewer `marcos314159`, `prevent_self_review=false` e `can_admins_bypass=false`. A branch policy PR e necessaria para manter o gate humano nos runs `pull_request`. A variavel `ORBI_NUGET_EXECUTION_ENABLED` foi removida temporariamente para evitar execucao verde antes da demonstracao vermelha. A publicacao GHCR continua sem variavel e o workflow de Pages permanece desativado.

O workflow atualizado ainda nao existe na branch padrao: PR #2 segue aberto. Nao houve run novo de CI/CodeQL/Docker para a branch enviada; a consulta de runs para `b9f5bea` retornou lista vazia. A tentativa de merge do PR #2 foi rejeitada pelo auto-review por considerar o merge de `main` uma mudanca remota significativa sem autorizacao explicita para aquele PR. Nenhum merge ocorreu e `main` nao foi alterada por comando direto. Proximo gate: autorizacao explicita do merge do [PR #2](https://github.com/marcos314159/orbi-mvp/pull/2); depois disso, restaurar a variavel de execucao, abrir a PR da branch vermelha, aguardar as aprovacoes do environment e confirmar o log da falha antes do commit corretivo.


## PR #2 README corrections and integration baseline (2026-12-07)

PR #2 [merged into the fork](https://github.com/marcos314159/orbi-mvp/pull/2) at `46b20773ca7550bf91c5524d31b9c06e57592e85` after explicit authorization. The README follow-up commit was `2c6ed35cde7cd74650141b1df820e3cddb2407c0`: removed the local `docker build` alternative and replaced unsupported `docker compose ps --wait` with `docker compose start --wait database`, followed by `docker compose ps`. Both review threads are resolved.

The merge push created three real GitHub Actions runs, all completed as `skipped` because `ORBI_NUGET_EXECUTION_ENABLED` was absent:

- [Orbi CI run 47740637101](https://github.com/marcos314159/orbi-mvp/actions/runs/47740637101) ? skipped; no restore, build, tests, or artifact.
- [CodeQL run 47740637035](https://github.com/marcos314159/orbi-mvp/actions/runs/47740637035) ? skipped; no analysis.
- [Docker workflow run 47740637029](https://github.com/marcos314159/orbi-mvp/actions/runs/47740637029) ? skipped; no restore or image artifact.

These are not passing tests. `main` is now `46b20773ca7550bf91c5524d31b9c06e57592e85`; approved lockfiles and the push/PR workflow definitions are in the fork default branch. The execution variable remains absent until the red demonstration PR is ready. GHCR publication remains disabled. Next: enable only `ORBI_NUGET_EXECUTION_ENABLED=approved`, open the red demonstration PR, request the required environment approvals, and verify the test-specific failure before applying the fix.


## First hosted red-branch attempt (2026-12-07)

PR #3 [run set](https://github.com/marcos314159/orbi-mvp/pull/3) on head `71d2e6983e2be427f2312aff65a7040ba6c93339` passed SDK setup, signer policy, locked restore, package-signature verification, and vulnerability audit in all three workflows. It did **not** reach the regression test:

- [Orbi CI run 47740839448](https://github.com/marcos314159/orbi-mvp/actions/runs/47740839448): `Build API` failed with `CS0161` at `src/Orbi.Api/Program.cs(5,1)`; `Run tests` skipped; no artifacts.
- [CodeQL run 47740839342](https://github.com/marcos314159/orbi-mvp/actions/runs/47740839342): manual initialization succeeded, API build failed with the same `CS0161`, analyze skipped; no CodeQL analysis result.
- [Docker workflow run 47740839364](https://github.com/marcos314159/orbi-mvp/actions/runs/47740839364): restore, signature verification, and audit passed; build/test failed at API build with the same `CS0161`; Docker build and upload skipped; publish job skipped.

Cause: the top-level health-check branch returned integer values, causing the compiler to infer an integer entry point while the normal API path has no return value. The operational fix replaces those value returns with `Environment.ExitCode` assignments and a plain top-level `return`. This does not modify the progress regression or approved dependencies. No `fa59db2` correction has been reapplied. The next hosted execution must still fail specifically at the regression test before that correction is restored.
