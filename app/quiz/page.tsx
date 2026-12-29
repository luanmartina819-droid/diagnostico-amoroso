import type { Metadata } from "next";
import { QuizConectado } from "@/components/Acoes";
import { Topo } from "@/components/Pecas";
import { exigirAcesso } from "@/lib/porta";
export const metadata: Metadata = { title: "Análise", robots: { index: false } };
export default async function Page() { await exigirAcesso("ex"); return <><Topo /><QuizConectado /></>; }
