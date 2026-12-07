# Entrega de Integração DevOps

## Objetivo e limites

Concluir a entrega acadêmica na API existente, preservando o frontend e os contratos atuais. Usar somente dados sintéticos e mudanças proporcionais. Sem push, merge, ativação de workflows, publicação no GHCR ou deploy nesta rodada.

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
2. **T2 — Regressão do enum:** teste e correção estão em commits separados; a execução da suíte e a demonstração hospedada estão bloqueadas por restore NuGet não controlado.
3. **T3 — Disponibilidade e execução:** health check de prontidão, Compose e Dockerfile, `.dockerignore`, configuração e logs. Docker Engine indisponível impede validação em containers.
4. **T4 — CI e supply chain:** CodeQL com build C#, permissões e publicação por tag, auditoria de dependências. Mudanças ficam locais como propostas; ativação e execução hospedada aguardam aprovação.
5. **T5 — Documentação e evidências:** instruções reproduzíveis, imagem sem compilação local, rollback, falha de banco, limitações e checklist acadêmico.
6. **T6 — Verificação/revisão:** checks locais, diff/segredos e revisão independente. Sem um revisor independente, registrar a limitação e deixar integração pendente.

Risco global médio; workflows ativos e dependências externas têm gates adicionais. Escrita limitada ao clone do fork e arquivos gerados nele. Parar antes de qualquer operação de rede externa, credencial, publicação, integração ou alteração da Foundation sem aprovação específica.

## Registro de execução

- Estado inicial: clone limpo em `main`, HEAD `50954a3862664475d880ac7968d721b2de1e9b66`; `origin` é o fork `marcos314159/orbi-mvp`, `upstream` é `giovannadsr/orbi-mvp`.
- Branch local `devops/integration-delivery` criada após liberação do sandbox para escrever a ref em `.git`. Worktree separada não foi criada porque não está dentro das raízes graváveis.
- .NET SDK `10.0.400` confirmado. Docker Engine indisponível: pipe `dockerDesktopLinuxEngine` ausente.
- CodeQL foi configurado sem etapa de compilação/autobuild; análise C# precisa da etapa `github/codeql-action/autobuild@v3` entre init e analyze.
- No baseline, o health check usava apenas `AddHealthChecks()` vazio; a proposta agora consulta a conexão ao banco.
- No baseline, `ProgressService.UpdateAsync` aceitava valores fora de `ProgressStatus`; `fa59db2` adicionou a validação e resposta 400. A regressão ainda não foi executada.
- Foundation verificada e adotada: `4f1ead89d350937e89bf408089f5b813b0e7ae66`. O quickstart, a governança, skills, templates, gates e acompanhamento foram consultados; adoção repetida confirmou igualdade dos bytes. Kit e estado local permanecem ignorados pelo Git do Orbi.
- Spec Kit não foi instalado: a Foundation já oferece templates de especificação/aceitação/issue e mecanismos próprios de tarefas e handoff; outra metodologia duplicaria planejamento e acompanhamento.
- Não há `.nupkg`, `project.assets.json`, `packages.lock.json` ou cache NuGet no clone. O `sfw` Free instalado não cobre NuGet (o suporte é npm/yarn/pnpm, pip/uv e Cargo; NuGet exige Socket Enterprise). O operador confirmou que não há firewall/mirror aprovado e pediu para não contornar. Restore, build e testes locais bloqueados até avaliação de alternativa controlada.
- NuGet Audit nativo do SDK .NET 10 configurado para consultar dependências diretas/transitivas e falhar se o feed de auditoria estiver indisponível ou houver qualquer alerta NU1900–NU1905. A validação hospedada ainda não foi executada.
- Workflows editados são propostas locais. Antes de ativá-los, o repositório consumidor precisa de controle não contornável que vincule aprovação de dependências ao conjunto exato de arquivos da revisão; a auditoria do NuGet não substitui um firewall de pacotes.
- Antes de usar publicação, configure revisão/CI obrigatórios para `main` e proteção para tags `v*`; esses controles externos não foram conferidos nem alterados.
- CodeGraph não tem `graphify-out/graph.json` neste clone; não gerar estado de ferramenta no produto sem necessidade.

### Atualização desta rodada

- `docker compose config --quiet` passou com `POSTGRES_PASSWORD` sintética e referência a digest sintética; YAML dos três workflows e Compose parseia. Não iniciou containers e não comprova a disponibilidade do Engine.
- `git diff --check` passou. XML dos dois `.csproj` analisado com `xml.etree.ElementTree` e válido. Busca local por padrões comuns de tokens/chaves privadas retornou zero ocorrências; `.env` foi excluído dessa leitura.
- Commits locais: `147042f` adiciona apenas o teste para enum inválido; `fa59db2` adiciona apenas a validação no serviço e converte a exceção para HTTP 400.
- A falha do teste é esperada pela implementação original (que persistia o valor `999`); ela não foi executada localmente nem no GitHub Actions por falta de restore aprovado e push autorizado. Os commits distintos permanecem preservados.
- Evidências públicas anteriores à branch: [CI verde com artefato no commit base](https://github.com/marcos314159/orbi-mvp/actions/runs/47690316549) e [CodeQL reprovado no commit base](https://github.com/marcos314159/orbi-mvp/actions/runs/47690316472). Não são evidência desta proposta local.
- O resumo do CI base também registrou aviso de depreciação do Node 20 para checkout/setup-dotnet/upload-artifact; a atualização dessas Actions fica para revisão de dependências, sem atualizar versões nesta rodada.
- Mudanças de Compose, Dockerfile, health, workflows, NuGet Audit e README estão implementadas como propostas locais; ainda exigem revisão e verificações.
- Workflows de CI, CodeQL e publicação continuam propostas locais; nenhuma execução ou publicação ocorreu.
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

- Adoção da Foundation `4f1ead8` concluída após conferência de integridade/procedência e autorização do responsável. Restore NuGet segue bloqueado: não há cache offline completo nem firewall/mirror aprovado; a alternativa controlada foi proposta sem contornar a política.
- Docker Engine indisponível; condição para desbloquear validação Compose/imagem: iniciar Docker Desktop Engine autorizado.
- Push, PR, Actions hospedado, GHCR e deploy não autorizados nesta execução.
- Próxima retomada: solicitar em conjunto autorização para consulta controlada de signers e restore inicial isolado; depois, após revisão dos lockfiles/hashes, autorização separada para build/test. Para a demonstração do Actions, preparar branch de demonstração a partir de commit que já contenha o workflow (`1f41014` ou sucessor): registrar um commit que reintroduza apenas a condição inválida, executar CI vermelha e então um commit de correção para CI verde. Os commits originais `147042f` e `fa59db2` permanecem intactos. Iniciar Docker Engine para validar Compose; publicar/testar imagem por digest somente após aprovação própria.

## Limitações observadas da Foundation

- O procedimento de adoção requer revisão humana explícita do commit e conferência dos bytes; isso é um gate deliberado, não um defeito técnico.
- A Foundation está fora das raízes graváveis. Worktree separada para o consumidor não pode ser criada sem ampliar acesso; branch isolada no clone foi o fallback autorizado.
- O grafo CodeGraph esperado não existe neste clone. Evitei gerar arquivos internos da ferramenta no repositório.
- O quadro de tarefas funciona para andamento e bloqueios, mas o mecanismo de manifesto/handoff aceita apenas uma lista fechada de arquivos internos do kit. A tentativa de registrar arquivos Orbi retornou `invalid_selection`; sem alterar a política da Foundation, o handoff formal não pode incluir o estado do projeto. O próximo ponto está documentado neste arquivo e no board local.

## Alternativa controlada para dependências NuGet

O SDK instalado (`10.0.400`) oferece `dotnet restore --configfile`, `--packages`, `--no-http-cache`, `--use-lock-file` e `--locked-mode`; também oferece `dotnet nuget trust` e `dotnet nuget verify --all`. Não executei restore ou comandos contra pacotes.

| Controle | Disponível | Limite |
| --- | --- | --- |
| Fonte e source mapping | NuGet.Config suporta `<clear/>`, fontes explícitas e `packageSourceMapping` no NuGet 6+. | Mapping filtra restore/install/update, não é inspeção antimalware; operações de metadados podem consultar fontes. |
| Assinatura | `signatureValidationMode=require` e `trustedSigners`; o SDK verifica assinaturas e pode exigir signers autorizados. | Assinatura confirma integridade/origem, não benignidade. Trust/fingerprints exigem revisão. |
| Auditoria | NuGet Audit está habilitado nos projetos e NU1900–NU1905 são erros; lista vulnerabilidades transitivas com `dotnet list package --vulnerable --include-transitive`. | Só encontra advisories conhecidos na fonte de auditoria; não detecta malware ou comprometimento sem advisory. |
| Lock e hash | `--use-lock-file` cria fechamento transitivo e content hashes; `--locked-mode` rejeita divergência. `verify --all` também mostra content hash. | Lock e hash podem ser alterados junto ao projeto; precisam de revisão/aprovação dos arquivos exatos. |
| Isolamento | `--packages` permite cache descartável dedicado. | SDK não fornece sandbox de processos nem filtro de rede; build/test executam targets, analyzers e código de dependências. |

Essas camadas melhoram reprodutibilidade, identidade, integridade e auditoria, mas não são equivalentes ao Socket Firewall: não interceptam todos os downloads para classificar pacotes maliciosos nem bloqueiam pacotes sem advisory.

### Procedimento candidato, sujeito a aprovações

Escopo: referências existentes em `src/Orbi.Api/Orbi.Api.csproj` e `tests/Orbi.Tests/Orbi.Tests.csproj`, e todo o fechamento transitivo. Não adicionar nem atualizar versões.

1. Em clone/worktree descartável, sem credenciais, perfil pessoal, cache global ou dados reais, preparar `NuGet.Config`: limpar fontes herdadas; apenas `https://api.nuget.org/v3/index.json`; mapear IDs de pacote para essa fonte; usar `https://data.nuget.org/v3/index.json` para auditoria; exigir assinaturas. Não aceitar signers por TOFU: obter e revisar fingerprints por canal oficial antes de declarar confiança.
2. Com autorização para consulta de metadados, obter a lista de signers e revisar alterações em `NuGet.Config`:

   ```powershell
   dotnet nuget trust source nuget.org --source-url https://api.nuget.org/v3/index.json --configfile .\NuGet.Config
   dotnet nuget trust list --configfile .\NuGet.Config
   ```

   Parar se os pacotes atuais não atenderem à política de assinatura; não relaxar para `accept` sem nova aprovação.
3. Com autorização específica para resolução/download, restaurar somente o projeto de testes e sua referência à API, sem build ou execução de targets:

   ```powershell
   dotnet restore tests/Orbi.Tests/Orbi.Tests.csproj --configfile .\NuGet.Config --use-lock-file --packages .\.nuget\packages --no-http-cache
   ```

4. Revisar manifests, configuração, lockfiles, dependências diretas/transitivas, hashes, signers e advisories. Verificar pacotes e vulnerabilidades:

   ```powershell
   Get-ChildItem .\.nuget\packages -Recurse -Filter *.nupkg | ForEach-Object { dotnet nuget verify $_.FullName --all --configfile .\NuGet.Config; if ($LASTEXITCODE -ne 0) { throw "Falha ao verificar pacote" } }
   dotnet list tests/Orbi.Tests/Orbi.Tests.csproj package --vulnerable --include-transitive
   ```

5. Solicitar revisão humana dos hashes exatos de `.csproj`, configuração e lockfiles. Somente após aprovar execução, rodar em ambiente descartável sem rede e credenciais:

   ```powershell
   dotnet restore tests/Orbi.Tests/Orbi.Tests.csproj --configfile .\NuGet.Config --locked-mode --packages .\.nuget\packages --no-http-cache
   dotnet test tests/Orbi.Tests/Orbi.Tests.csproj --configuration Release --no-restore
   dotnet build src/Orbi.Api/Orbi.Api.csproj --configuration Release --no-restore
   ```

   Teste/build executam código; lockfiles e assinaturas não substituem aprovação para essa execução.

GitHub Actions efêmero também mantém rede e executa código durante build/test, portanto não dispensa a política. Antes de habilitar workflows, um controle confiável fora do PR precisa vincular a aprovação aos hashes da revisão; proteger workflows/config/manifests/locks; evitar segredos e credenciais de checkout nos jobs de resolução/teste; não compartilhar cache entre revisões não aprovadas; usar restore locked e `--no-restore` nas etapas seguintes. O workflow atual e o Dockerfile ainda restauram sem esse regime, por isso nenhum push/CI remoto foi feito.
