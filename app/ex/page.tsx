import type { Metadata } from "next";
import { Inicio } from "@/components/Inicio";
import { Rodape, Seta, Topo } from "@/components/Pecas";

export const metadata: Metadata = { title: "Sua ex ainda sente saudade?", description: "Responda 15 perguntas e veja o que os sinais dela indicam.", openGraph: { images: ["/heroi.jpg"] } };

export default function Page() {
  return <><Topo inicio="/ex"><a href="/entrar">Já comprei</a></Topo>
    <Inicio foto="/heroi.jpg" cta={<a className="cta" href="#planos"><span>Liberar minha análise</span><Seta /></a>}
      botao={(p, t) => <a className="bt" rel="nofollow" href={`/comprar?teste=ex&plano=${p}`}>{t}</a>} /><Rodape /></>;
}
