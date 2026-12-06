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

## Executar localmente

Requisitos: .NET 10 SDK e Docker Desktop.

1. Copie `.env.example` para `.env` e altere a senha.
2. Na pasta raiz, execute:

```bash
docker compose up --build
```

3. A API ficará disponível em `http://localhost:8080`.
4. Verifique `http://localhost:8080/health`.

O Swagger é habilitado no ambiente Development. Para abrir a interface Swagger localmente, execute a API pelo perfil Development com `dotnet run` e consulte `/swagger`.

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
  "status": "InProgress"
}
```

## Testes

Execute:

```bash
dotnet test tests/Orbi.Tests/Orbi.Tests.csproj
```

A suíte inicial contém seis testes de regras de negócio do cadastro, consulta, atualização e exclusão de conteúdos.

## CI, artefato e segurança

O workflow `ci.yml` é executado em push e pull request. Ele restaura dependências, compila, executa testes, publica o resultado da aplicação como artefato e constrói uma imagem Docker.

O workflow `codeql.yml` executa análise estática de segurança no código C#.

O workflow `publish.yml` publica a imagem no GitHub Container Registry quando uma tag `v*` é enviada. A autenticação utiliza o `GITHUB_TOKEN` fornecido pelo GitHub Actions; não coloque tokens no código.

## Entrega e rollback

A implantação demonstrável pode ser feita localmente com Docker Compose. Para gerar uma versão:

```bash
git tag v1.0.0
git push origin v1.0.0
```

A imagem publicada recebe a tag da versão. Para voltar, execute a imagem de uma tag anterior, por exemplo `v1.0.0`, em vez da mais recente. Em ambiente local, `docker compose down` e a execução da versão anterior permitem demonstrar a reversão.

## Estratégia Git

Utilizar GitHub Flow:

1. Criar uma Issue para cada tarefa.
2. Criar uma branch `feature/nome-da-tarefa` ou `fix/nome-da-correcao`.
3. Fazer commits pequenos com mensagens claras.
4. Abrir Pull Request para `main`.
5. O outro integrante revisa e executa os testes.
6. Integrar somente após aprovação e CI verde.

Cada integrante deve produzir evidências reais de sua participação: commits, branches, revisões e Pull Requests.

## Demonstração de falha real no CI

Para registrar a evidência exigida pelo trabalho, em uma branch temporária altere uma expectativa de um teste para um valor incorreto. Abra um Pull Request e confirme que o job de testes falha. Depois, corrija a expectativa, envie novo commit e mostre a execução verde.

Não mantenha a alteração proposital no código final. A falha deve ser verdadeira, controlada e explicada na apresentação.

## Observações

Este é um MVP acadêmico. O login demonstrativo do front-end antigo não deve ser tratado como autenticação real. A primeira versão da API não implementa cadastro de usuários, JWT ou dados pessoais. O banco é inicializado com `EnsureCreated` para facilitar a demonstração; em uma evolução posterior, adote migrations do Entity Framework Core.

Nunca envie `.env`, senhas, tokens ou dados reais para o GitHub.


## Integração do frontend com a API

O `app.js` consome os endpoints da API em `http://localhost:8080`:

- `GET /api/courses`: carrega o catálogo.
- `POST /api/courses`: cadastra na API os conteúdos de demonstração que ainda não existem no banco e novos conteúdos enviados pelo formulário do catálogo.
- `GET /api/progress`: consulta o progresso salvo.
- `PUT /api/progress`: atualiza o progresso de um curso.

Na primeira entrada, o frontend sincroniza os cursos de demonstração com o PostgreSQL. Cursos adicionados pela API (por exemplo, pelo Swagger) também aparecem no catálogo. A tela “Explorar conteúdos” inclui o formulário “Cadastrar conteúdo”, que envia novos cursos ao PostgreSQL.

### Executar localmente

1. Inicie os containers na pasta do projeto:

   ```powershell
   docker compose up -d --build
   ```

2. Confirme se API e banco estão ativos:

   ```powershell
   docker compose ps
   ```

3. Abra o projeto no VS Code e inicie `index.html` com a extensão **Live Server** (normalmente em `http://127.0.0.1:5500`).

4. Acesse o frontend pelo endereço do Live Server. A API fica em `http://localhost:8080` e o Swagger em `http://localhost:8080/swagger`.

### Publicação

O endereço da API está centralizado no início de `app.js`, na constante `API_BASE_URL`. Para publicar o frontend no GitHub Pages, primeiro publique a API em um serviço com HTTPS e substitua `http://localhost:8080` pelo endereço público HTTPS. O endereço local só funciona na máquina em que a API está executando.

### Limitações conhecidas do MVP

- O login e os interesses continuam armazenados no `localStorage`; ainda não existe autenticação de usuários no backend.
- O progresso é armazenado pela API associado ao curso, sem identificação de usuário. Portanto, nesta versão, o progresso é compartilhado entre contas.
- O status de progresso possui três estados na API: não iniciado, em andamento e concluído. A interface representa “em andamento” como 50%.
- O CORS está aberto para facilitar a demonstração acadêmica. Antes de uma publicação real, restrinja as origens aos domínios oficiais do frontend.
