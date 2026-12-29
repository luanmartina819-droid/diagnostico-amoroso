import type { Metadata } from "next";
import { ExperienciaConectada } from "@/components/Acoes";
import { SairRapido } from "@/components/Dossie";
import { Topo } from "@/components/Pecas";
import { exigirAcesso } from "@/lib/porta";
export const metadata: Metadata = { title: "Seu mapa", robots: { index: false } };
export default async function Page() { await exigirAcesso("relacao"); return <div className="rel"><Topo inicio="/"><SairRapido /></Topo><ExperienciaConectada /></div>; }
