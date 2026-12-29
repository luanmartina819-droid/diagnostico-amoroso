import type { Metadata } from "next";
import { SairRapido } from "@/components/Dossie";
import { Ensaio } from "@/components/Ferramentas";
import { Topo } from "@/components/Pecas";
import { exigirPlano } from "@/lib/porta";
export const metadata: Metadata = { title: "Ensaiar a conversa", robots: { index: false } };
export default async function Page() { await exigirPlano("premium"); return <div className="rel"><Topo inicio="/painel"><SairRapido /></Topo><Ensaio /></div>; }
