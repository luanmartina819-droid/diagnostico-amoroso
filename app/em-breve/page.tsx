import type { Metadata } from "next";
import { Rodape, Topo } from "@/components/Pecas";
export const metadata: Metadata = { title: "Abre em breve", robots: { index: false } };
export default function Page() {
  return <div className="rel"><Topo /><main className="estreito quiz pilha"><h1>As vendas abrem em breve</h1><p className="lide">O sistema está pronto e o pagamento está sendo ligado. Volte daqui a pouco.</p><div><a className="bt" href="/">Voltar</a></div></main><Rodape /></div>;
}
