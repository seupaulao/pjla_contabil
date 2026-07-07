# PJLA Contábil Frontend

Aplicação frontend construída com Ionic + React (mobile-first) para consumo do backend `pjla_contabil_backend`.

## Requisitos
- Node.js 18+ (ou versão compatível com dependências do projeto)
- npm

## Variáveis de ambiente
- `VITE_API_BASE` — URL base do backend (ex.: `http://localhost:3000`).

Crie um arquivo `.env` na raiz do projeto ou exporte a variável antes de executar:

Powershell:
```powershell
$env:VITE_API_BASE = "http://localhost:3000"
```

Unix / macOS:
```bash
export VITE_API_BASE="http://localhost:3000"
```

Ou crie um arquivo `.env` com o conteúdo:
```
VITE_API_BASE=http://localhost:3000
```

## Instalação e execução (desenvolvimento)

```bash
npm install
npm run dev
```

Abra `http://localhost:5173` (ou a porta indicada pelo Vite) e navegue até as rotas:
- `/empresa` — CRUD de Empresas
- `/tomador` — CRUD de Tomadores

## Próximos passos

1. crud nota fiscal
2. crud plano de contas referencial
3. crud plano de contas
   - copiar plano de contas
4. lançamentos [livro diário]
5. crud mapeamento demonstrativos
6. SEGURANÇA
   -  usuários
   -  sessão
   -  perfil
   -  audit_logs
7. assinatura eletrônica
8. gerar / assinar XML nota fiscal
   - padrão NF-e
   - padrão NFS-e Fortaleza
9. gerar SPED
10. assinar SPED

## Notas
- A suíte de testes E2E com Cypress foi suprimida conforme solicitado.
- Formulários iniciais incluem campos mínimos (ex.: `cnpj`, `nome` para Empresa; `cpfCnpj`, `nome` para Tomador). Ajuste os campos conforme `prisma/schema.prisma` do backend.
- Se o backend estiver em outra porta, atualize `VITE_API_BASE` para apontar corretamente.
