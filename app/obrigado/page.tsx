import type { Metadata } from "next";
import { EsperaPagamento } from "@/components/Acoes";
import { Rodape, Topo } from "@/components/Pecas";
import { compraDoNavegador } from "@/lib/servidor";
export const metadata: Metadata = { title: "Compra recebida", robots: { index: false } };

export default async function Page() {
  const c = await compraDoNavegador();
  return <div className={c?.teste === "relacao" ? "rel" : ""}><Topo /><main className="estreito quiz pilha"><h1>Recebemos seu pedido</h1>
    {c ? <EsperaPagamento /> : <p>Assim que o pagamento for confirmado, o link de acesso chega no e-mail da compra.</p>}
  </main><Rodape /></div>;
}
