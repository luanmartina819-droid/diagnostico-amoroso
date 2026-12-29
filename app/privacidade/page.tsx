import type { Metadata } from "next";
import { Rodape, Topo } from "@/components/Pecas";
export const metadata: Metadata = { title: "Privacidade" };
export default function Page() {
  return <div className="rel"><Topo /><main className="estreito texto pilha"><h1>Privacidade</h1>
    {(process.env.RESPONSAVEL_NOME || process.env.CONTATO_EMAIL) && <p>{process.env.RESPONSAVEL_NOME && `Responsável: ${process.env.RESPONSAVEL_NOME}. `}{process.env.CONTATO_EMAIL && `Contato: ${process.env.CONTATO_EMAIL}.`}</p>}
    <h2>O que guardamos</h2><p>As opções que você marcou no teste e, se usar o dossiê ou o diário, o que você escrever. Também o e-mail, o plano e o número do pedido. A conversa do WhatsApp usada no “Raio-X da conversa” é lida só no seu aparelho e não é enviada nem salva. O que você digita em “Duas versões”, “Antes de mandar” e “Intuição ou medo?” não sai do seu aparelho. Não pedimos o nome da outra pessoa nem recebemos os dados do seu cartão.</p>
    <h2>Para que serve</h2><p>Para gerar a análise, liberar o acesso e enviar o link por e-mail. Não vendemos seus dados.</p>
    <h2>Quem processa</h2><p>Cakto (pagamento), Supabase (banco de dados), Vercel (hospedagem) e Brevo ou Resend (e-mail). Alguns podem guardar dados fora do Brasil.</p>
    <h2>Por quanto tempo</h2><p>As análises ficam até você apagar. O registro do pedido é mantido para reembolso e obrigações legais.</p>
    <h2>Seus direitos</h2><p>Você pode apagar as análises na área do cliente. Para ver, corrigir ou excluir outros dados, escreva para o contato acima.</p>
    <h2>Cookies</h2><p>Usamos só os necessários para ligar a compra ao seu navegador e manter você conectado.</p>
  </main><Rodape /></div>;
}
