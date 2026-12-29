import type { Metadata } from "next";
import { SairRapido } from "@/components/Dossie";
import { DuasVersoes } from "@/components/Ferramentas2";
import { Topo } from "@/components/Pecas";
import { exigirPlano } from "@/lib/porta";
export const metadata: Metadata = { title: "Duas versões", robots: { index: false } };
export default async function Page() { await exigirPlano("premium"); return <div className="rel"><Topo inicio="/painel"><SairRapido /></Topo><DuasVersoes /></div>; }
