
# Etapa de compilação
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build

WORKDIR /src

# Copia os arquivos do projeto
COPY . .

# Restaura as dependências após copiar os arquivos
RUN dotnet restore src/Orbi.Api/Orbi.Api.csproj

# Publica a aplicação
RUN dotnet publish src/Orbi.Api/Orbi.Api.csproj \
    -c Release \
    -o /app/publish \
    --no-restore

# Etapa de execução
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final

WORKDIR /app

COPY --from=build /app/publish .

ENTRYPOINT ["dotnet", "Orbi.Api.dll"]
