# pjla_contabil_backend

## objetivo

backend de escritorio contabil

## ler os arquivos
- passo-a-passo-compose.md
  objetivo eh subir a aplicacao com docker compose

- passo-a-passo-docker.md
  objetivo eh subir a aplicacao apenas com docker

para saber como lidar com a arquitetura
- docker
- docker compose
- prisma orm

## tecnologias
- nodejs
- prisma orm
- fastfy
- dotenv

## comandos
curl -XPOST localhost:3000/api/tomador -H "Content-type: application/json"-d '{"nome":"SOCIEDADE DE ASSISTENCIA E PROTECAO A INFANCIA DE FORTALEZA", "cnpj":"07253784000109"}'

## cors

- aplicado cors para testes no localhost

### Regras de CORS (alterações aplicadas)

1. Origem: aceitas apenas origens locais em desenvolvimento — padrões para `localhost` e `127.0.0.1` com qualquer porta (ex.: `http://localhost:5173`).
2. Credenciais: `credentials: true` habilitado para permitir cookies/credenciais em requisições cross-origin.
3. Métodos permitidos: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `OPTIONS`.
4. Cabeçalhos permitidos: `Content-Type`, `Authorization`.
5. Cache de pré-voo: `maxAge` configurado como `86400` segundos (1 dia).
6. Comportamento seguro: origens não reconhecidas recebem resposta de erro (`Not allowed`) — destinado a bloquear acessos não autorizados fora do ambiente local.
7. Fallback: requisições sem cabeçalho `Origin` (por exemplo `curl` ou alguns requests de backend) também são aceitas para facilitar testes.

> Observação: reinicie o servidor após alterações para que as novas regras entrem em vigor.

## próximos passos

[X] criar servico GET /api/trava_contabil/is_novo_exercicio para 
verificar se com base no mes e ano atual um novo exercicio 
deve ou nao ser criado automaticamente
[X] criar servico POST /api/trava_contabil/novo_exercicio_automatico
eh o servico que realiza o POST em trava_contabil colocando
o mes e o ano corrente abertos no sistema
[X] criar campo referencia - texto - em nota fiscal
[X] criar serviços relacionados a nota fiscal