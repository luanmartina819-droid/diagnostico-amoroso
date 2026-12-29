import type { Metadata } from "next";
import { Seta, Topo } from "@/components/Pecas";
export const metadata: Metadata = { title: "Abrir análise", robots: { index: false }, referrer: "no-referrer" };

// O botão evita que leitores automáticos de e-mail gastem o link antes da pessoa.
export default async function Page({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t } = await searchParams;
  return <div className="rel"><Topo /><main className="estreito quiz pilha"><h1>Tudo pronto</h1><p>Toque no botão para abrir sua área.</p>
    <form method="post" action="/api/acesso"><input type="hidden" name="t" value={typeof t === "string" ? t : ""} /><button className="cta"><span>Abrir minha análise</span><Seta /></button></form></main></div>;
}
