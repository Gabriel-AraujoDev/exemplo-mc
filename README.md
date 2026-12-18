# Rede MC

## Estrutura

- `src/`: frontend React/Vite.
- `backend/src/routes/`: definição das rotas da API.
- `backend/src/controllers/`: tratamento das requisições e respostas.
- `backend/src/services/`: lógica de negócio.
- `backend/src/middleware/`: respostas para rotas inexistentes e erros.
- `backend/src/config/`: configuração e validação de variáveis de ambiente.

## Desenvolvimento

Requer Node.js e npm. Em terminais separados, instale as dependências e inicie cada aplicação:

```sh
npm install
npm run dev
```

```sh
npm --prefix backend install
npm run dev:api
```

O frontend fica em `http://localhost:5173` e encaminha `/api` para `http://localhost:3000`.
Copie `.env.example` para `.env` se precisar configurar `VITE_API_URL`. Copie
`backend/.env.example` para `backend/.env` para configurar `PORT` e `CLIENT_ORIGIN`.

O endpoint `GET /api/health` responde com `{ "data": { "status": "ok", "timestamp": "..." } }`.
Erros da API seguem `{ "error": { "message": "..." } }`; detalhes de erros internos
são registrados no servidor e não enviados ao cliente.
