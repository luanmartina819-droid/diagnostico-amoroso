import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SairRapido } from "@/components/Dossie";
import { DiarioConectado } from "@/components/Ferramentas";
import { Topo } from "@/components/Pecas";
import type { Dia } from "@/lib/ferramentas";
import { exigirPlano } from "@/lib/porta";
import { db, ok, sessao } from "@/lib/servidor";
export const metadata: Metadata = { title: "Diário", robots: { index: false } };
export default async function Page() {
  await exigirPlano("premium");
  const email = await sessao();
  if (!email) redirect("/entrar");
  const dias = (await ok(db().from("da_diario").select("dia,nota,fato").eq("email", email).order("dia", { ascending: false }).limit(60)) ?? []) as Dia[];
  return <div className="rel"><Topo inicio="/painel"><SairRapido /></Topo><DiarioConectado inicial={dias} /></div>;
}
