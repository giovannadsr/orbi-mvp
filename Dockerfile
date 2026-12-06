
# Etapa de compilação
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build

WORKDIR /src

# Restaura antes de copiar o código para aproveitar o cache da camada.
COPY src/Orbi.Api/Orbi.Api.csproj src/Orbi.Api/
RUN dotnet restore src/Orbi.Api/Orbi.Api.csproj

COPY src/Orbi.Api/ src/Orbi.Api/
RUN dotnet publish src/Orbi.Api/Orbi.Api.csproj \
    -c Release \
    -o /app/publish \
    --no-restore

# Etapa de execução
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final

WORKDIR /app

COPY --from=build /app/publish .
USER $APP_UID
EXPOSE 8080
HEALTHCHECK --interval=10s --timeout=5s --start-period=30s --retries=3 CMD ["dotnet", "Orbi.Api.dll", "--healthcheck"]

ENTRYPOINT ["dotnet", "Orbi.Api.dll"]
