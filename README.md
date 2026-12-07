# Orbi — API de Aprendizagem Pessoal

Projeto acadêmico da disciplina Integração DevOps — CEUB.

**Integrantes:** Giovanna Rodrigues e Marcos Melo  
**Tecnologias:** C#, .NET 10, ASP.NET Core Web API, Entity Framework Core, PostgreSQL, xUnit, Docker e GitHub Actions.

## Objetivo

Evoluir o Orbi, uma plataforma de aprendizagem pessoal, para uma API REST que permite cadastrar conteúdos de aprendizagem e acompanhar o progresso.

## Funcionalidades da primeira versão

- Consultar, cadastrar, editar e excluir conteúdos.
- Consultar o progresso dos conteúdos.
- Marcar um conteúdo como não iniciado, em andamento ou concluído.
- Verificar a saúde da API pelo endpoint `/health`.

## Estrutura

```text
orbi/
├── src/Orbi.Api/
│   ├── Controllers/
│   ├── Data/
│   ├── Models/
│   └── Services/
├── tests/Orbi.Tests/
├── .github/workflows/
├── Dockerfile
└── docker-compose.yml
```

A organização foi mantida intencionalmente pequena: Controllers recebem as requisições, Services aplicam regras simples, Models representam os dados e OrbiDbContext conversa com o PostgreSQL.

## Executar com Docker Compose

Requisitos: Docker Engine com Docker Compose v2. O Compose usa a imagem publicada e não compila o código localmente.

1. Após uma publicação autorizada, copie `.env.example` para `.env`; defina uma senha sintética forte e cole o valor `Image digest` do resumo do workflow em `ORBI_IMAGE`:

```powershell
Copy-Item .env.example .env
```

2. Baixe a imagem e inicie os serviços:

```bash
docker compose pull
docker compose up -d --no-build --wait
```

3. A API ficará disponível em `http://127.0.0.1:8080`; Swagger em `http://127.0.0.1:8080/swagger`.
4. Consulte `http://127.0.0.1:8080/health`. A resposta `200` indica que a API alcançou o PostgreSQL; falha de conexão retorna `503` e registra a causa nos logs da API.

O ambiente Compose usa `Development` para habilitar Swagger, mas publica a porta somente no loopback (`127.0.0.1`). O CORS aceita apenas as origens locais `127.0.0.1:5500` e `localhost:5500`, configuradas externamente. Isto não substitui autenticação: a API não tem login e qualquer processo local pode acessá-la. Use somente dados sintéticos; não exponha a porta em `0.0.0.0`, proxy reverso, túnel ou rede compartilhada.

O Compose exige uma referência em `ORBI_IMAGE`; o exemplo mostra o formato digest, que deve ser substituído pelo digest real do resumo de publicação. O pacote GHCR precisa estar público para `docker compose pull` sem login. Para pacote privado, autentique no GHCR antes de baixar usando um token de leitura guardado fora do repositório. Nunca inclua o token em `.env` ou no histórico do terminal.

Para executar uma imagem construída localmente, use `docker build -t orbi-api:dev .`, defina `ORBI_IMAGE=orbi-api:dev` no `.env` e execute `docker compose up -d --no-build`. `.dockerignore` limita o contexto Docker aos arquivos da API.

### Indisponibilidade controlada do PostgreSQL

Com os serviços em execução, pare somente o banco. O readiness da API deve retornar `503`, o container da API deve ficar `unhealthy` e o log deve identificar a indisponibilidade do PostgreSQL:

```bash
docker compose stop database
curl -i http://127.0.0.1:8080/health
docker compose ps
docker compose logs api database
```

Restaure o banco e acompanhe a recuperação:

```bash
docker compose start database
docker compose ps --wait
curl -i http://127.0.0.1:8080/health
```

## Endpoints

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/api/courses` | Lista conteúdos |
| GET | `/api/courses/{id}` | Consulta um conteúdo |
| POST | `/api/courses` | Cadastra conteúdo |
| PUT | `/api/courses/{id}` | Atualiza conteúdo |
| DELETE | `/api/courses/{id}` | Exclui conteúdo |
| GET | `/api/progress` | Lista progresso |
| PUT | `/api/progress` | Atualiza progresso |
| GET | `/health` | Verifica a saúde da API |

Exemplo de cadastro:

```json
{
  "title": "Introdução ao C#",
  "description": "Conceitos básicos da linguagem",
  "category": "Programação",
  "durationMinutes": 30,
  "isPublished": true
}
```

Exemplo de atualização de progresso:

```json
{
  "courseId": "COLE-AQUI-O-ID-DO-CONTEUDO",
  "status": 1
}
```

Os valores de status são `0` (não iniciado), `1` (em andamento) e `2` (concluído). Valores numéricos fora desse conjunto recebem `400 Bad Request`.

## Testes

Os testes são executados no runner efêmero hospedado pelo GitHub depois da revisão dos lockfiles. Esta exceção do Orbi não autoriza restore ou execução de dependências NuGet no notebook. Para validação local posterior, siga `docs/DEVOPS_DELIVERY.md` e obtenha autorização específica.

```bash
dotnet test tests/Orbi.Tests/Orbi.Tests.csproj
```

A suíte cobre regras de negócio de cursos e validação do status de progresso. O relatório do comando mostra a contagem efetivamente executada.

## CI, artefato e segurança

Os workflows `nuget-resolve.yml`, `ci.yml` e `codeql.yml` são manuais e gated. Primeiro, `Resolve Orbi NuGet dependencies` resolve as versões existentes em runner hospedado e produz lockfiles candidatos, sem compilar nem executar testes. Uma pessoa revisa o grafo e os lockfiles; depois de integrar os lockfiles revisados, CI e CodeQL usam restore travado e só então compilam/testam. Nenhum cache de pacotes é compartilhado entre runs. Os detalhes de bootstrap e aprovações estão em [`docs/DEVOPS_DELIVERY.md`](docs/DEVOPS_DELIVERY.md).

O workflow `codeql.yml` prepara e compila o projeto C# antes da análise CodeQL. `publish.yml` separa construção e testes da publicação: apenas o job de publicação recebe `packages:write`, após aprovação no ambiente protegido. Todos exigem dispatch na `main` e variáveis de aprovação configuradas no fork; não há execução ou publicação automática nesta proposta local.

NuGet alerta sobre dependências vulneráveis durante a restauração. O CodeQL analisa o código-fonte. `.env` é ignorado pelo Git e a configuração de banco é injetada pelo Compose; use somente valores sintéticos nesta demonstração.

## Entrega e rollback

Após a revisão dos lockfiles e dos workflows, merge autorizado e aprovação específica para publicar, despache `Publish Orbi image` em `main` com uma versão (por exemplo `v1.0.0`). O primeiro job constrói a imagem; o segundo, separado e protegido, publica no GHCR. Não use tag Git como gatilho automático:

```bash
gh workflow run publish.yml --ref main -f version=v1.0.0
```

A imagem conserva as tags legíveis da versão (`v1.0.0`) e `latest`; o resumo do workflow registra também `ghcr.io/marcos314159/orbi-mvp/orbi-api@sha256:…`. Implante sempre usando esse valor completo de digest em `ORBI_IMAGE`, depois execute `docker compose pull` e `docker compose up -d --no-build`. Para atualizar ou reverter, escolha o digest registrado para a versão desejada, altere `.env`, baixe e recrie o serviço. Tags ajudam a localizar versões, mas podem mudar; o digest fixa o manifesto exato publicado. O volume `orbi_data` preserva os dados do PostgreSQL. Como o MVP usa `EnsureCreated`, mudanças incompatíveis de esquema exigem planejamento antes de reutilizar dados em outra versão.

## Estratégia Git

Utilizar GitHub Flow:

1. Criar uma Issue para cada tarefa.
2. Criar uma branch `feature/nome-da-tarefa` ou `fix/nome-da-correcao`.
3. Fazer commits pequenos com mensagens claras.
4. Abrir Pull Request para `main`.
5. O outro integrante revisa e executa os testes.
6. Integrar somente após aprovação e CI verde.

Antes de habilitar a entrega, configure `main` para exigir Pull Request, revisão e CI verde; proteja tags `v*` contra movimentação/exclusão e limite quem pode criá-las. As regras são configurações do repositório e precisam ser verificadas pelos responsáveis.

Cada integrante deve produzir evidências reais de sua participação: commits, branches, revisões e Pull Requests.

## Demonstração de falha real no CI

A demonstração planejada usa um teste de regressão para status de progresso inválido e mantém o teste que falha e a correção em commits separados. No GitHub, abra um PR apontando para o commit de regressão e registre o job vermelho; em seguida, atualize o PR com o commit corretivo e registre a execução verde. Não altere uma expectativa sem relação com defeito real.

Não mantenha defeito no código final. A demonstração hospedada depende do push do branch e da abertura/atualização do PR.

## Evidências para o PDF e apresentação

As URLs abaixo identificam as áreas reais do repositório. Capture resultados após executar os workflows; a existência de um workflow não prova uma execução.

- [GitHub Actions](https://github.com/marcos314159/orbi-mvp/actions): capturar a falha de regressão e a execução corrigida verde, incluindo jobs de teste, artefato, CodeQL e Docker.
- [CI verde no commit base `50954a3`](https://github.com/marcos314159/orbi-mvp/actions/runs/47690316549): execução preexistente de CI com artefato; não valida estas alterações locais.
- [CodeQL falhou no commit base `50954a3`](https://github.com/marcos314159/orbi-mvp/actions/runs/47690316472): evidência do problema anterior à inclusão do autobuild.
- [Workflows versionados](https://github.com/marcos314159/orbi-mvp/tree/main/.github/workflows): mostrar CI, CodeQL e publicação por tag.
- [Pacotes do repositório](https://github.com/marcos314159/orbi-mvp/packages): capturar a versão e o digest realmente publicados no GHCR.
- PR e commits: registrar link do PR, commit de teste, commit corretivo, revisão do outro integrante e autoria dos participantes.
- Demonstração: capturar endpoints REST, Compose healthy/unhealthy/healthy, logs de indisponibilidade e execução/rollback entre tags.
- Apresentação: incluir arquitetura API/PostgreSQL, GitHub Flow, fluxo CI/CD, controles de segurança e limitações observadas.

## Observações

Este é um MVP acadêmico. O login demonstrativo do front-end antigo não deve ser tratado como autenticação real. A primeira versão da API não implementa cadastro de usuários, JWT ou dados pessoais. O banco é inicializado com `EnsureCreated` para facilitar a demonstração; em uma evolução posterior, adote migrations do Entity Framework Core.

Nunca envie `.env`, senhas, tokens ou dados reais para o GitHub.


## Integração do frontend com a API

O `app.js` consome os endpoints da API em `http://127.0.0.1:8080`:

- `GET /api/courses`: carrega o catálogo.
- `POST /api/courses`: cadastra na API os conteúdos de demonstração que ainda não existem no banco e novos conteúdos enviados pelo formulário do catálogo.
- `GET /api/progress`: consulta o progresso salvo.
- `PUT /api/progress`: atualiza o progresso de um curso.

Na primeira entrada, o frontend sincroniza os cursos de demonstração com o PostgreSQL. Cursos adicionados pela API (por exemplo, pelo Swagger) também aparecem no catálogo. A tela “Explorar conteúdos” inclui o formulário “Cadastrar conteúdo”, que envia novos cursos ao PostgreSQL.

### Executar localmente

1. Inicie os containers na pasta do projeto:

   ```powershell
   docker compose pull
   docker compose up -d --no-build --wait
   ```

2. Confirme se API e banco estão ativos:

   ```powershell
   docker compose ps
   ```

3. Abra o projeto no VS Code e inicie `index.html` com a extensão **Live Server** (normalmente em `http://127.0.0.1:5500`).

4. Acesse o frontend pelo endereço do Live Server. A API fica em `http://127.0.0.1:8080` e o Swagger em `http://127.0.0.1:8080/swagger`.

### Publicação

O endereço da API está centralizado no início de `app.js`, na constante `API_BASE_URL`. Para publicar o frontend no GitHub Pages, seria necessário um ambiente autorizado com HTTPS, autenticação e CORS configurado para o domínio do frontend; isso está fora desta demonstração. O endereço local só funciona na máquina em que a API está executando.

### Limitações conhecidas do MVP

- O login e os interesses continuam armazenados no `localStorage`; ainda não existe autenticação de usuários no backend.
- O progresso é armazenado pela API associado ao curso, sem identificação de usuário. Portanto, nesta versão, o progresso é compartilhado entre contas.
- O status de progresso possui três estados na API: não iniciado, em andamento e concluído. A interface representa “em andamento” como 50%.
- O CORS do ambiente demonstrativo aceita somente origens do Live Server local. CORS não autentica clientes nem protege contra processos locais.
