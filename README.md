<div align="center">
  <img src="./favicon.svg" alt="Símbolo do Orbi" width="76" />
  <h1>Orbi</h1>
  <p><strong>Curiosidade em movimento.</strong></p>
  <p>Microaprendizagem, API REST e integração contínua</p>
  <img alt="HTML, CSS e JavaScript" src="https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JS-7955D9" />
  <img alt=".NET 10" src="https://img.shields.io/badge/.NET-10-512BD4" />
  <img alt="PostgreSQL 17" src="https://img.shields.io/badge/PostgreSQL-17-336791" />
  <img alt="Docker" src="https://img.shields.io/badge/Docker-Compose-2496ED" />
  <img alt="GitHub Actions" src="https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-2088FF" />
  <img alt="xUnit" src="https://img.shields.io/badge/xUnit-7%2F7%20testes%20validados-238636" />
</div>

Projeto acadêmico de **Integração DevOps — CEUB**, evolução do MVP desenvolvido em Metodologias de Desenvolvimento de Software.

**Integrantes:** Marcos de Sousa Morais de Melo e Giovanna de Sousa Rodrigues.

## Sobre o produto

O Orbi é uma plataforma de microaprendizagem que busca tornar o aprendizado cotidiano mais acessível. A proposta é permitir que pessoas curiosas, estudantes e outros interessados explorem assuntos variados em conteúdos curtos, no próprio ritmo.

O MVP oferece catálogo por categoria, busca, interesses, acompanhamento do progresso e cadastro de novos conteúdos. A visão futura inclui criação de cursos por diferentes autores e monetização; essa última funcionalidade ainda não foi implementada.

Nesta entrega, o foco é evoluir o frontend demonstrativo para uma aplicação com API REST, banco de dados persistente e um fluxo reproduzível de integração e entrega.

## Arquitetura

```mermaid
flowchart LR
    U["Usuário"] --> F["Frontend<br/>HTML · CSS · JavaScript"]
    F <-->|"HTTP / JSON"| A["ASP.NET Core API<br/>C# / .NET 10"]
    A <-->|"EF Core / Npgsql"| D[("PostgreSQL 17")]
    A --> H["/health"]
    F -.-> L["localStorage<br/>login demonstrativo e interesses"]
```

API e PostgreSQL são executados em containers Docker Compose. O frontend é servido localmente e acessa a API em `http://127.0.0.1:8080`. O volume do PostgreSQL mantém os dados ao recriar containers.

Quando a API não está disponível, o frontend pode apresentar os dados locais da demonstração, mas o cadastro de novos conteúdos requer o backend ativo.

| Camada | Tecnologias |
| --- | --- |
| Frontend | HTML, CSS, JavaScript |
| Backend | C#, .NET 10, ASP.NET Core, Swagger |
| Persistência | Entity Framework Core, Npgsql, PostgreSQL |
| Testes | xUnit, EF Core InMemory |
| Infraestrutura | Docker, Docker Compose |
| CI/CD e segurança | GitHub Actions, GHCR, NuGet Audit, CodeQL |

## Executar localmente

**Requisitos:** Git, Docker Engine em execução com Docker Compose v2; para a interface, um servidor HTTP local (por exemplo, Live Server no VS Code, porta 5500).

A imagem abaixo foi publicada no fork e validada localmente. Não é necessário instalar o SDK .NET nem compilar a API no notebook.

```powershell
git clone https://github.com/marcos314159/orbi-mvp.git
cd orbi-mvp
Copy-Item .env.example .env
```

Edite o arquivo `.env` local, substituindo a senha de exemplo por uma senha exclusiva do ambiente de demonstração. Defina `ORBI_IMAGE` com a referência imutável da versão validada:

```dotenv
POSTGRES_PASSWORD=troque_esta_senha
ORBI_IMAGE=ghcr.io/marcos314159/orbi-mvp/orbi-api@sha256:0591c4d3e30a1d5cfa0ec2d3d0d3ea41480ba6bd57303d67936a334900d8384b
```

Não versione `.env`. Se estiver reutilizando um volume já inicializado, mantenha a senha correspondente ao banco existente.

```powershell
docker compose pull
docker compose up -d --no-build --wait
docker compose ps
Invoke-RestMethod http://localhost:8080/health
```

| Serviço | Endereço |
| --- | --- |
| Frontend (Live Server) | http://127.0.0.1:5500 |
| API | http://127.0.0.1:8080 |
| Swagger | http://127.0.0.1:8080/swagger |
| Health check | http://127.0.0.1:8080/health |

Abra `index.html` pelo Live Server na porta 5500, faça login demonstrativo e acesse **Explorar conteúdos → Cadastrar conteúdo**. Os cursos cadastrados são enviados à API e armazenados no PostgreSQL. A lista também pode ser consultada pelo Swagger ou por `GET /api/courses`.

Para encerrar os serviços sem excluir os dados:

```powershell
docker compose down
```

> O ambiente é exclusivamente local, com Swagger em Development, porta da API vinculada a 127.0.0.1 e CORS limitado às origens locais da porta 5500. Use apenas dados sintéticos. Não exponha a API sem autenticação em rede pública. O download da imagem publicada foi confirmado sem login no ambiente de demonstração.

## API REST

| Método | Endpoint | Finalidade |
| --- | --- | --- |
| GET | `/api/courses` | Listar cursos |
| GET | `/api/courses/{id}` | Consultar curso |
| POST | `/api/courses` | Cadastrar curso |
| PUT | `/api/courses/{id}` | Editar curso |
| DELETE | `/api/courses/{id}` | Excluir curso |
| GET | `/api/progress` | Consultar progresso |
| PUT | `/api/progress` | Atualizar progresso |
| GET | `/health` | Verificar prontidão da API e banco |

Exemplo de cadastro (JSON para o Swagger):

```json
{
  "title": "Introdução ao DevOps",
  "description": "Fundamentos de integração e entrega contínua.",
  "category": "Tecnologia",
  "durationMinutes": 30,
  "isPublished": true
}
```

Exemplo de atualização do progresso:

```json
{
  "courseId": "COLE-O-ID-DO-CURSO",
  "status": 1
}
```

Status aceitos: 0 (não iniciado), 1 (em andamento) e 2 (concluído). Valores numéricos inválidos retornam HTTP 400.

## Integração e entrega contínua

```mermaid
flowchart TD
    G["Push em main / PR interno para main"] --> E["Gates de execução"]
    E --> R["SDK fixo · restore travado · assinaturas · auditoria"]
    R --> B["Build"]
    B --> T{"Testes xUnit"}
    T -->|Falha| F["CI vermelho · relatório TRX<br/>sem artefato de entrega"]
    T -->|Sucesso| A["Artefato da API · imagem Docker"]
    R --> Q["CodeQL · análise C#"]
    M["Dispatch manual em main"] --> P["Build e testes da versão"]
    P --> V["Artefato da imagem verificado por SHA-256"]
    V --> H["Aprovação de publicação"]
    H --> C["GHCR · versão e digest"]
    C --> D["Deploy local · Docker Compose"]
```

| Workflow | Gatilho e função |
| --- | --- |
| `nuget-resolve.yml` | Manual em main: gera candidatos a lockfiles, sem build/test |
| `ci.yml` | Push em main, PR interno para main ou manual em main: restore, build, testes e artefato |
| `codeql.yml` | Mesmos gatilhos de CI: build manual C# e análise estática |
| `publish.yml` | Push/PR interno: valida e constrói imagem como artefato; dispatch manual em main: permite publicação após os gates |
| `pages.yml` | Manual em main: publicação do frontend estático, com variável de habilitação |

A execução é disparada automaticamente pelos eventos configurados, mas os jobs protegidos aguardam aprovação humana. PRs de forks externos não executam os jobs protegidos. Jobs ignorados não comprovam sucesso de testes.

### Estratégia Git

Adotamos GitHub Flow: issues, branches de trabalho, commits identificáveis, Pull Requests, revisão e integração em main. O fork foi utilizado como ambiente de validação, preservando o repositório original para a revisão dos integrantes.

### Testes e regressão

A suíte possui sete testes automatizados de regras de negócio de cursos e progresso. O teste de regressão verifica a rejeição de um status inválido.

| Execução | Aprovados | Falhas | Resultado |
| --- | ---: | ---: | --- |
| Antes da correção | 6 | 1 | CI falhou no teste esperado |
| Após a correção | 7 | 0 | CI passou e gerou artefatos |

O teste detectou que a implementação aceitava um enum inválido sem lançar a exceção esperada. A correção valida o valor e converte a exceção em HTTP 400 no controller. O build Docker também foi impedido pela falha do teste; após a correção, a imagem foi gerada.

A suíte é executada nos runners hospedados do GitHub. Não execute restore, build ou testes locais sem autorização específica conforme a política adotada para o projeto. O provedor InMemory valida regras de negócio, mas não substitui um teste de integração real com PostgreSQL.

## DevSecOps

- SDK 10.0.400 fixado; versões e hashes registrados nos lockfiles NuGet.
- Fonte de pacotes restrita a NuGet.org na configuração do cliente; signers conferidos antes da restauração.
- Restore em modo travado, verificação de assinaturas e auditoria de dependências diretas e transitivas.
- Runners efêmeros hospedados, sem cache compartilhado, checkout sem persistência de credenciais e permissões por job.
- Análise estática C# com CodeQL; publicação GHCR separada da construção da imagem, com permissão de escrita somente no job de publicação.
- Senha do banco externa ao código, `.env` ignorado pelo Git, exposição local e CORS restrito.

A auditoria executada não reportou vulnerabilidades conhecidas na árvore examinada naquele momento. CodeQL concluiu a análise; isso não equivale a garantir ausência de vulnerabilidades. Assinaturas e hashes verificam integridade/procedência, não a benignidade de código; os runners padrão não restringem todo o tráfego de saída.

## Observabilidade e recuperação

O endpoint `/health` verifica a conexão real com o PostgreSQL e registra indisponibilidade nos logs da API. O Docker utiliza o health check para sinalizar a saúde do container.

Demonstração validada:

```powershell
docker compose stop database
curl.exe -i http://localhost:8080/health
docker compose logs --tail 30 api
docker compose start --wait database
curl.exe -i http://localhost:8080/health
```

| Estado | Resposta observada |
| --- | --- |
| API e banco disponíveis | HTTP 200 — Healthy |
| Banco parado | HTTP 503 — Unhealthy |
| Banco restaurado | HTTP 200 — Healthy, sem reiniciar a API |

O status do container pode demorar até o próximo health check para refletir a falha. O endpoint responde diretamente ao estado da conexão.

## Entrega, atualização e rollback

A publicação utiliza o workflow **Build and publish Orbi image**, acionado manualmente em main com uma versão como `v1.0.0` e os gates de execução e publicação habilitados.

O job de construção valida os testes e gera a imagem; o job de publicação verifica o hash do artefato do mesmo run, publica as tags de versão e latest no GHCR e registra o digest do manifesto.

**Versão publicada e implantada:** `v1.0.0`.

Para atualizar ou reverter, altere `ORBI_IMAGE` no `.env` para o digest da versão desejada e execute:

```powershell
docker compose pull api
docker compose up -d --no-build --no-deps --wait api
curl.exe -i http://localhost:8080/health
```

O volume do banco é preservado. Não utilize `docker compose down -v` para atualização ou rollback. Tags são referências mutáveis; prefira digests. Mudanças incompatíveis de esquema precisam de planejamento e backup.

O procedimento de rollback está documentado; não foi realizada uma troca entre duas versões publicadas na demonstração validada.

## Evidências da entrega

As execuções e a publicação abaixo foram realizadas no fork, não no repositório original.

| Evidência | Resultado |
| --- | --- |
| [Resolução NuGet](https://github.com/marcos314159/orbi-mvp/actions/runs/47735216737) | Lockfiles gerados, assinaturas e auditoria aprovadas |
| [CI vermelho](https://github.com/marcos314159/orbi-mvp/actions/runs/47741923879) | 6 aprovados, 1 falha de regressão |
| [CI verde](https://github.com/marcos314159/orbi-mvp/actions/runs/47742651636) | 7/7 aprovados |
| [Artefato da API](https://github.com/marcos314159/orbi-mvp/actions/runs/47742651636/artifacts/16026766743) | Publicação .NET gerada pelo CI |
| [CodeQL](https://github.com/marcos314159/orbi-mvp/actions/runs/47742651647) | Análise C# concluída |
| [Build Docker](https://github.com/marcos314159/orbi-mvp/actions/runs/47742651643) | Imagem construída e armazenada como artefato |
| [CI da main após merge](https://github.com/marcos314159/orbi-mvp/actions/runs/47761195936) | Sucesso |
| [Publicação no GHCR](https://github.com/marcos314159/orbi-mvp/actions/runs/47761937515) | v1.0.0 e latest com digest idêntico |
| [PR #1 — Bootstrap](https://github.com/marcos314159/orbi-mvp/pull/1) | Resolução hospedada |
| [PR #2 — Integração](https://github.com/marcos314159/orbi-mvp/pull/2) | Lockfiles e workflows |
| [PR #3 — Regressão e correção](https://github.com/marcos314159/orbi-mvp/pull/3) | Validação e integração |

Os artefatos temporários do Actions possuem prazo de retenção. A imagem versionada no GHCR é o artefato utilizado para implantação.

## Configuração dos workflows em outro repositório

As configurações remotas de Actions, variáveis, ambientes e permissões não acompanham um merge ou fork. Antes de ativar os jobs no repositório original, os responsáveis devem revisar a política e configurar os gates descritos no [guia técnico](docs/DEVOPS_DELIVERY.md).

## Estrutura e limitações

```text
├── index.html / app.js / styles.css
├── src/Orbi.Api/        # Controllers, Services, Models, Data
├── tests/Orbi.Tests/    # Testes automatizados
├── .github/workflows/   # CI, segurança e entrega
├── docs/                # Guia técnico e revisão de dependências
├── NuGet.Config / global.json
├── Dockerfile / docker-compose.yml
└── .env.example
```

- Login e interesses permanecem no localStorage; não há autenticação real na API.
- Progresso associado ao curso, sem identificação de usuário; portanto, compartilhado entre contas.
- Banco inicializado com EnsureCreated; migrations são uma evolução necessária para produção.
- GitHub Pages hospeda o frontend estático, não a API; uma publicação real do backend exige HTTPS, autenticação e configuração de CORS adequada.
- Monetização e demais funcionalidades futuras não foram implementadas.

[Guia técnico de entrega e configuração](docs/DEVOPS_DELIVERY.md) · [Revisão das dependências](docs/DEPENDENCY_REVIEW.md)
