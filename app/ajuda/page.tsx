import type { Metadata } from "next";
import { SairRapido } from "@/components/Dossie";
import { Topo } from "@/components/Pecas";
import { Seguranca } from "@/components/Seguranca";
export const metadata: Metadata = { title: "Ajuda", robots: { index: false } };
export default function Page() { return <div className="rel"><Topo inicio="/"><SairRapido /></Topo><main className="estreito quiz"><Seguranca /></main></div>; }
