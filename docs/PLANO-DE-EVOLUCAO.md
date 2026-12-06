# Plano de evolução do Orbi

## Escopo mínimo para a entrega

1. API REST em .NET 10 com conteúdos e progresso.
2. PostgreSQL via Docker Compose.
3. Seis testes automatizados com xUnit.
4. CI com build, testes e artefato.
5. Dockerfile e publicação versionada no GHCR.
6. CodeQL, logs padrão do ASP.NET Core e `/health`.
7. README e PDF de evidências.

## Divisão sugerida

- Giovanna: estrutura da API, controllers, documentação e evidências de execução.
- Marcos: serviços, testes automatizados, Docker e workflow.
- Ambos: revisão cruzada de PR, testes de aceitação e apresentação.

A divisão é uma sugestão. Os dois integrantes devem compreender todos os componentes.

## Ordem de execução

- [ ] Criar branch `feature/api-dotnet`.
- [ ] Adicionar a pasta `src/Orbi.Api`.
- [ ] Adicionar a pasta `tests/Orbi.Tests`.
- [ ] Executar `dotnet test`.
- [ ] Executar `docker compose up --build`.
- [ ] Testar endpoints no Swagger ou Postman.
- [ ] Abrir PR e solicitar revisão.
- [ ] Validar workflow verde.
- [ ] Criar uma falha controlada de teste e registrar evidência.
- [ ] Corrigir a falha e registrar a execução verde.
- [ ] Criar tag de versão e validar publicação do container.
- [ ] Preparar PDF de evidências e apresentação.

## Próxima evolução opcional

Após o escopo mínimo estar funcionando, conectar a interface HTML/CSS/JS existente à API. Não priorize JWT, papéis de usuário ou funcionalidades avançadas antes de comprovar o pipeline exigido.
