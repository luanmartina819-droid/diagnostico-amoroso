# Diagnóstico Amoroso

Sistema pago sobre relacionamento. Nada do sistema aparece antes da confirmação do pagamento.

- **Página de venda principal:** `/` ("O que mudou nele?")
- **Segunda página de venda:** `/ex` ("Sua ex ainda sente saudade?")
- **Central, depois de pagar:** `/painel`

| Ferramenta | Básico | Premium |
| --- | --- | --- |
| Ponto de virada (mapa) ou Minha ex | 1 análise | Ilimitado |
| Intuição ou medo? | Sim | Sim |
| Decifrar mensagem | Sim | Sim |
| Quem está tentando? (missões) | 1 missão | 7 missões |
| Raio-X da conversa (WhatsApp) | Não | Sim |
| Duas versões | Não | Sim |
| Antes de mandar | Não | Sim |
| Ensaiar a conversa | Não | Sim |
| Diário | Não | Sim |
| Dossiê e roteiro da conversa | Não | Sim |

As duas páginas usam as mesmas ofertas da Cakto.

Feito em Next.js, com Supabase (banco), Resend (e-mail) e Vercel (hospedagem).

## Colocar no ar

1. **Banco (Supabase):** no SQL Editor, rode `supabase/schema.sql` inteiro. As tabelas começam com `da_`.
2. **Vercel:** importe o projeto. Em Storage, ligue o banco ao projeto: as chaves entram sozinhas.
3. **E-mail (Brevo ou Resend):** crie a chave da API e preencha `BREVO_API_KEY` ou `RESEND_API_KEY`, e o `EMAIL_REMETENTE`. O Brevo aceita confirmar só um endereço de e-mail; o Resend pede um domínio seu.
4. **Cakto:** crie o produto com duas ofertas, Básico (R$ 14,90) e Premium (R$ 24,90). Preencha os links de checkout e os IDs das ofertas. Sem os links, os botões abrem a página "As vendas abrem em breve".
5. **Cakto, webhook:** crie um webhook para `https://SEU-SITE/api/webhook/cakto` com os eventos `purchase_approved`, `refund` e `chargeback`. Copie o segredo para `CAKTO_WEBHOOK_SECRET` e publique de novo.
6. **Cakto, redirecionamento:** em Produto > Configurações > Checkout, use `https://SEU-SITE/obrigado?c={{callback}}`.
7. **Teste:** faça uma compra real de cada plano e um reembolso antes de divulgar.

## Rodar no computador

    cp .env.example .env.local
    npm install
    npm run dev

`npm run teste` confere a pontuação e o PDF. `npm run previa` gera a prévia em `preview/index.html`.

## Onde mudar

| O quê | Arquivo |
| --- | --- |
| Preços e nome | `lib/config.ts` (o valor cobrado é o da Cakto) |
| Perguntas, pontos e leitura dos sinais | `lib/quiz.ts` |
| Cenas, mapa e as 17 frases de entrada | `lib/relacao.ts` |
| Raio-X da conversa | `lib/conversa.ts` (roda só no aparelho da cliente) |
| As 7 missões | `lib/missoes.ts` |
| Mensagens, simulador e diário | `lib/ferramentas.ts` |
| Faixas, regras, plano de 7 dias e mensagens | `lib/motor.ts` |
| Página inicial e dúvidas | `components/Inicio.tsx` |
| Cores e fontes | `app/estilo.css` |

Mudar a ordem ou a quantidade de opções altera a leitura de análises já salvas. Mudar só o texto não.

## Links das iscas

Cada frase abre uma página com o mesmo título do post:

| Isca | Link |
| --- | --- |
| O que mudou nele? | `/g/o-que-mudou` |
| As mensagens que você não entende | `/g/mensagens` |
| Seu relacionamento mudou? | `/g/mudou` |
| Scanner de relacionamento | `/g/scanner` |
| O comportamento dele mudou? | `/g/comportamento` |
| Radar da confiança | `/g/radar` |
| Dossiê do relacionamento | `/g/dossie` |
| Análise da verdade | `/g/verdade` |
| Existe transparência? | `/g/transparencia` |
| Seu relatório secreto | `/g/relatorio` |
| Ele apagou a conversa. Por quê? | `/g/apagou` |
| Online às 01:12. Com quem? | `/g/online` |
| Por que o celular virou para baixo? | `/g/celular` |
| A história mudou. Você percebeu. | `/g/historia` |
| É intuição ou medo? | `/g/intuicao` |
| Duas versões da mesma noite | `/g/versoes` |
| Por que ele ficou nervoso? | `/g/nervoso` |

## Como o acesso funciona

- O botão de compra passa por `/comprar`, que cria um código, guarda no navegador e envia para a Cakto no parâmetro `callback`. Use sempre os botões do site: um link direto da Cakto também funciona, mas o acesso chega só por e-mail.
- Quem acabou de pagar entra direto. Para usar o diário ou ver tudo em outro aparelho, precisa abrir o link do e-mail.
- A liberação só acontece pelo webhook assinado. A página de obrigado sozinha não libera nada.
- O Básico dá direito a 1 análise por compra. O Premium é ilimitado.
- Reembolso e chargeback cortam o acesso.
- Se ela bloqueou, pediu distância ou está com alguém, o sistema não sugere contato nem entrega mensagens.
- Em "O que mudou nele?", quem responde que tem medo dele recebe orientação (180 e 190) e nada é salvo. A página `/ajuda` é aberta e grátis. Não remova essas regras.

## Se um cliente pagou e não recebeu

1. Peça para ele entrar em `/entrar` com o e-mail da compra.
2. Se não funcionar, veja os logs na Vercel. A Cakto não repete sozinha um envio que recebeu erro: use "Reenviar Evento" no histórico do webhook.
