# Smart Model Router Gateway

Um projeto de gateway inteligente para roteamento de modelos LLM via OpenRouter.
Ele expõe um endpoint `/chat` usando Fastify e escolhe o modelo com base em configuração de provedor.

## Descrição

- `src/index.ts`: inicializa o serviço `openRouterService` e o servidor Fastify.
- `src/server.ts`: define o endpoint `POST /chat` com validação do corpo.
- `src/openRouterService.ts`: implementa a chamada à API OpenRouter para geração de chat.
- `src/config.ts`: configurações do modelo, sorting provider e variáveis de ambiente.

## Requisitos

- Node.js 24+ (ESM)
- npm
- variável de ambiente `OPENROUTER_API_KEY`

## Instalação

```bash
npm install
```

## Configuração

Crie um arquivo `.env` na raiz do projeto com a chave:

```env
OPENROUTER_API_KEY=seu_api_key_aqui
```

## Scripts

- `npm run dev`
  - Executa `src/index.ts` em modo watch com `tsx`.
- `npm run test:dev`
  - Executa os testes em watch.
- `npm run test`
  - Executa os testes usando o runner de Node.

## Execução

```bash
npm run dev
```

O servidor ficará disponível em `http://localhost:3333`.

## Endpoint

`POST /chat`

Request JSON:

```json
{
  "question": "Qual é a capital da França?"
}
```

Resposta esperada:

```json
{
  "model": "<modelo-selecionado>",
  "content": "<texto gerado pelo modelo>"
}
```

## Testes

```bash
npm run test
```

> Observação: o teste e o servidor dependem da variável `OPENROUTER_API_KEY` estar definida.

## Observações

- O projeto usa importações com extensão `.ts` para compatibilidade ESM.
- O arquivo `src/config.ts` define um `provider.sort.by` que pode ser alterado para `price` ou `throughput`.
