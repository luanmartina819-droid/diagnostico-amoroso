"use client";
import { useState, type FormEvent } from "react";
import { TIPOS_NOTA, type Nota } from "@/lib/relacao";

const AJUDA = { sei: "Ex.: na terça ele chegou às 23h", percebo: "Ex.: ele parece distante", esclarecer: "Ex.: por que o horário mudou?" };
export function Dossie({ inicial, salvar }: { inicial: Nota[]; salvar: (n: Nota[]) => Promise<void> }) {
  const [notas, setNotas] = useState(inicial);
  const [tipo, setTipo] = useState<Nota["tipo"]>("sei");
  const [texto, setTexto] = useState("");
  const [estado, setEstado] = useState<"" | "salvando" | "erro">("");
  async function gravar(novas: Nota[]) { // só mostra como salvo depois que o servidor confirma
    setEstado("salvando");
    try { await salvar(novas); setNotas(novas); setEstado(""); return true; } catch { setEstado("erro"); return false; }
  }
  async function incluir(e: FormEvent) {
    e.preventDefault();
    if (texto.trim() && await gravar([...notas, { tipo, texto: texto.trim() }])) setTexto("");
  }
  return <section className="pilha" id="dossie"><h2>Seu dossiê</h2>
    <p>Separar fato de sensação muda a conversa. Anote uma coisa por vez.</p>
    <form className="caixa" onSubmit={incluir} style={{ gap: 14 }}>
      <div className="abas" role="group" aria-label="Tipo de anotação">{(Object.keys(TIPOS_NOTA) as Nota["tipo"][]).map((t) => <button type="button" key={t} aria-pressed={t === tipo} onClick={() => setTipo(t)}>{TIPOS_NOTA[t]}</button>)}</div>
      <label htmlFor="nota">{TIPOS_NOTA[tipo]}</label>
      <textarea id="nota" rows={3} maxLength={300} placeholder={AJUDA[tipo]} value={texto} onChange={(e) => setTexto(e.target.value)} />
      <div><button className="bt" disabled={estado === "salvando" || !texto.trim() || notas.length >= 60}>{estado === "salvando" ? "Salvando…" : "Adicionar"}</button></div>
      {estado === "erro" && <p className="erro" role="alert">Não salvou. Confira a internet e tente de novo.</p>}
    </form>
    {(Object.keys(TIPOS_NOTA) as Nota["tipo"][]).map((t) => {
      const l = notas.map((n, i) => ({ ...n, i })).filter((n) => n.tipo === t);
      return l.length > 0 && <div key={t}><h3>{TIPOS_NOTA[t]}</h3><ul className="notas">{l.map((n) => <li key={n.i}><span>{n.texto}</span><button className="bt liso" disabled={estado === "salvando"} aria-label={`Apagar: ${n.texto}`} onClick={() => gravar(notas.filter((_, k) => k !== n.i))}>Apagar</button></li>)}</ul></div>;
    })}
  </section>;
}
export function DossieConectado({ id, inicial }: { id: string; inicial: Nota[] }) {
  return <Dossie inicial={inicial} salvar={async (notas) => {
    const r = await fetch("/api/anotacoes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, notas }) });
    if (!r.ok) throw new Error();
  }} />;
}
/** Troca a página por um site neutro. Fica visível em todo o teste de relacionamento. */
export function SairRapido() { return <button className="bt sair" onClick={() => location.replace("https://www.google.com")}>Sair rápido</button>; }
