import type { ReactNode } from "react";
import { GARANTIA_DIAS, NOME, PLANOS, type Plano } from "@/lib/config";

export const Seta = () => <i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 12h17M14 6l6 6-6 6" /></svg></i>;
export const Marca = () => <><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C5 15.500 2 12 2 8a5.200 5.200 0 0 1 10-2 5.200 5.200 0 0 1 10 2c0 4-3 7.500-10 13z" /></svg>{NOME}</>;
export const Barra = ({ v, max }: { v: number; max: number }) => <div className="barra" aria-hidden="true"><i style={{ width: `${(100 * v) / max}%` }} /></div>;
export const Topo = ({ children, inicio = "/" }: { children?: ReactNode; inicio?: string }) => (
  <header className="topo larg"><a className="marca" href={inicio}><Marca /></a><nav>{children}</nav></header>
);
export const Rodape = () => (
  <footer className="rodape"><div className="larg pilha">
    <p className="mini">O resultado é uma interpretação das suas respostas, não uma certeza sobre o que a outra pessoa sente. Não substitui apoio psicológico.</p>
    <nav className="mini" aria-label="Rodapé"><a href="/entrar">Já comprei</a><a href="/ajuda">Tenho medo dele</a><a href="/termos">Termos</a><a href="/privacidade">Privacidade</a></nav>
  </div></footer>
);

/** Planos na página de venda. O sistema só abre depois do pagamento. */
export function Planos({ basico, premium, botao }: { basico: string[]; premium: string[]; botao: (p: Plano, rotulo: string) => ReactNode }) {
  const cartao = (p: Plano, itens: string[]) => <article className={`plano${p === "premium" ? " dest" : ""}`}><h3>{PLANOS[p].nome}</h3><p className="preco"><small>R$ </small>{PLANOS[p].preco}</p>
    <ul>{itens.map((i) => <li key={i}>{i}</li>)}</ul>{botao(p, `Liberar o ${PLANOS[p].nome}`)}</article>;
  return <><div className="planos">{cartao("premium", ["Tudo do Básico", ...premium])}{cartao("basico", basico)}</div>
    <p className="mini">Pagamento único pela Cakto. O sistema abre assim que o pagamento é confirmado. {GARANTIA_DIAS} dias para pedir o dinheiro de volta.</p></>;
}
