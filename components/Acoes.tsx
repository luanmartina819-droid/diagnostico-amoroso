"use client";
import { useEffect, useState, type FormEvent } from "react";
import type { Teste } from "@/lib/testes";
import type { Respostas } from "@/lib/quiz";
import { Experiencia } from "./Experiencia";
import { Quiz } from "./Quiz";

const post = (url: string, corpo: unknown = {}) => fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo) });

const enviar = (teste: Teste) => async (respostas: Respostas) => {
  const res = await post("/api/analises", { teste, respostas });
  if (!res.ok) throw new Error();
  location.assign((await res.json()).destino);
};
export const QuizConectado = () => <Quiz enviar={enviar("ex")} />;
export const ExperienciaConectada = () => <Experiencia enviar={enviar("relacao")} />;

export function FormEntrar() {
  const [e, setE] = useState<"" | "indo" | "ok" | "erro">("");
  async function enviar(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const email = new FormData(ev.currentTarget).get("email");
    setE("indo");
    try { setE((await post("/api/entrar", { email })).ok ? "ok" : "erro"); } catch { setE("erro"); }
  }
  if (e === "ok") return <p className="caixa" role="status">Se existe uma compra com esse e-mail, o link chega em instantes. Olhe também o spam.</p>;
  return <form className="pilha" onSubmit={enviar}>
    <label htmlFor="email">E-mail usado na compra</label>
    <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} />
    {e === "erro" && <p className="erro" role="alert">Não deu para enviar agora. Tente de novo.</p>}
    <button className="cta" disabled={e === "indo"}><span>{e === "indo" ? "Enviando…" : "Receber meu link"}</span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 12h17M14 6l6 6-6 6" /></svg></i></button>
  </form>;
}

export function EsperaPagamento() {
  const [demorou, setDemorou] = useState(false);
  useEffect(() => {
    let n = 0;
    const t = setInterval(async () => {
      if (++n > 40) { clearInterval(t); setDemorou(true); return; }
      try { const { destino } = await (await fetch("/api/status", { cache: "no-store" })).json(); if (destino) location.replace(destino); } catch {}
    }, 3000);
    return () => clearInterval(t);
  }, []);
  return demorou
    ? <p className="caixa">A confirmação está demorando mais que o normal. Assim que ela sair, você recebe o link no e-mail da compra. Você também pode <a href="/entrar">pedir o link aqui</a>.</p>
    : <p role="status">Confirmando seu pagamento. O sistema abre sozinho nesta página.</p>;
}

export function Conta() {
  const [c, setC] = useState(false), [erro, setErro] = useState(false);
  const agir = async (url: string) => { setErro(false); try { if (!(await post(url)).ok) throw 0; location.assign("/"); } catch { setErro(true); } };
  return <div className="pilha"><div className="acoes">
    <button className="bt liso" onClick={() => agir("/api/sair")}>Sair</button>
    {!c && <button className="bt liso" onClick={() => setC(true)}>Apagar meus dados</button>}
  </div>
    {c && <div className="caixa"><p>Suas análises, o dossiê e o diário serão apagados. Não dá para desfazer.</p><div className="acoes"><button className="bt" onClick={() => agir("/api/apagar")}>Apagar tudo</button><button className="bt liso" onClick={() => setC(false)}>Cancelar</button></div></div>}
    {erro && <p className="erro" role="alert">Não deu certo. Tente de novo.</p>}
  </div>;
}
