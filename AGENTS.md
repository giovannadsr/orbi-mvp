# Instruções do projeto Orbi

- Objetivo: API REST .NET 10 com PostgreSQL e frontend acadêmico existente. Preserve os contratos e prefira a menor alteração que atende a um critério.
- Escopo de escrita: branch autorizada neste clone; dados sintéticos. Não altere `main` diretamente, não reescreva histórico e não modifique o repositório original.
- Verificação local sem dependências: `docker compose config --quiet`, `git diff --check` e validação dos workflows. `dotnet restore`, build e testes exigem autorização NuGet específica e ambiente isolado.
- Dependências: adote `foundation-kit/skills/seguranca-dependencias/SKILL.md` quando o kit local estiver instalado. A exceção aprovada para este projeto permite resolução/execução somente em runners hospedados e efêmeros do GitHub Actions, após revisão e gates do repositório; não autoriza operações NuGet no notebook. Não contorne os gates.
- Workflows: mudanças são propostas locais até revisão, autorização e controles de dependências do repositório. Push, PR, ativação, publicação e deploy exigem autorização específica.
- Revisão: consulte as skills locais da Foundation para código, segurança e simplificação. Para mudanças médias, obtenha revisão independente antes da integração; a checagem do executor não a substitui.
- Retomada: leia `docs/DEVOPS_DELIVERY.md`, confirme branch/HEAD/worktree e preserve os commits de regressão e correção.
