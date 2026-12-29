import type { Metadata } from "next";
import { FormEntrar } from "@/components/Acoes";
import { Rodape, Topo } from "@/components/Pecas";
export const metadata: Metadata = { title: "Entrar", robots: { index: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ expirou?: string }> }) {
  return <div className="rel"><Topo /><main className="estreito quiz pilha"><h1>Entre no sistema</h1>
    <p>Enviamos um link para o seu e-mail. Você não precisa de senha.</p>
    {(await searchParams).expirou && <p className="erro" role="alert">Esse link venceu ou já foi usado. Peça outro abaixo.</p>}
    <FormEntrar /></main><Rodape /></div>;
}
