"use client";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { PLANOS } from "@/lib/config";
import { MENSAGENS } from "@/lib/ferramentas";

export const Cadeado = () => <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>;
const FRASES = [1, 0, 2, 4, 6, 7].map((i) => MENSAGENS[i].dele);

/** A visitante toca na frase que já recebeu. As leituras ficam trancadas até a compra. */
export function Toque({ acao }: { acao: ReactNode }) {
  const [f, setF] = useState<string | null>(null);
  return <><div className="toque">{FRASES.map((x) => <button key={x} aria-pressed={x === f} onClick={() => setF(x)}>{x}</button>)}</div>
    <div aria-live="polite">{f && <div className="resposta surge" key={f}><h3>“{f}” pode querer dizer 3 coisas</h3>
      {["Primeira leitura", "Segunda leitura", "Terceira leitura"].map((l) => <p className="tranca" key={l}><Cadeado />{l}<i /></p>)}
      <p>As três, e uma resposta pronta para mandar, estão no sistema.</p>{acao}</div>}</div></>;
}

/** Botão fixo no celular: aparece depois da capa e some quando os planos estão na tela. */
export function BarraFixa({ acao }: { acao: ReactNode }) {
  const [some, setSome] = useState(true);
  useEffect(() => {
    const capa = document.querySelector(".capa"), planos = document.getElementById("planos");
    if (!capa || !planos) return;
    const na = new Map<Element, boolean>([[capa, true], [planos, false]]);
    const o = new IntersectionObserver((es) => { es.forEach((e) => na.set(e.target, e.isIntersecting)); setSome([...na.values()].some(Boolean)); });
    o.observe(capa); o.observe(planos);
    return () => o.disconnect();
  }, []);
  return <div className={some ? "fixa some" : "fixa"}><p><b>R$ {PLANOS.premium.preco}</b>Pagamento único</p>{acao}</div>;
}

const PARES = [
  ["Dormi cedo ontem.", "Online às 01:12"], ["Não era ninguém.", "Mensagem apagada"], ["Fiquei no trabalho até tarde.", "Na quinta, a história já era outra"],
  ["Acabou a bateria.", "As mensagens chegaram. Os dois tracinhos apareceram"], ["Tá tudo normal.", "Faz semanas que ele não te pergunta como foi seu dia"],
];
/** O que ele disse, e o que ela viu. Um toque por vez. */
export function Versoes({ acao }: { acao: ReactNode }) {
  const [i, setI] = useState(0), [viu, setViu] = useState(false), fim = i === PARES.length - 1 && viu;
  return <div className="versoes"><div className="pilha" key={i}><p className="mini">Ele disse</p><p className="fala-ele grande surge">{PARES[i][0]}</p>
    <div className="viu" aria-live="polite">{viu && <div className="surge"><p className="mini">Você viu</p><p className="flagra">{PARES[i][1]}</p></div>}</div></div>
    {fim ? <div className="pilha surge"><p className="lide">Sozinha, cada uma tem explicação. <b>E todas juntas, na mesma época?</b></p>{acao}</div>
      : <button className="bt forte" onClick={() => { if (viu) { setI(i + 1); setViu(false); } else setViu(true); }}>{viu ? "Próxima" : "E o que você viu?"}</button>}
    <div className="tracos" role="img" aria-label={`${i + 1} de ${PARES.length}`}>{PARES.map((p, n) => <i key={p[0]} className={n < i ? "ok" : n === i ? "agora" : ""} />)}</div></div>;
}

const POSSIVEIS = ["o carinho", "o celular", "a conversa", "os planos", "o horário"];
/** Frase com o fim escondido. O sistema completa com as respostas dela. */
export function Lacuna() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % POSSIVEIS.length), 900);
    return () => clearInterval(t);
  }, []);
  return <p className="lacuna">A primeira coisa que mudou nele foi <span aria-hidden="true"><b key={i}>{POSSIVEIS[i]}</b><Cadeado /></span></p>;
}

/** Raspadinha: ela passa o dedo e descobre a pergunta escondida. */
export function Raspadinha({ acao }: { acao: ReactNode }) {
  const tela = useRef<HTMLCanvasElement>(null), antes = useRef<[number, number] | null>(null), passos = useRef(0);
  const [aberta, setAberta] = useState(false);
  useEffect(() => {
    const c = tela.current, x = c?.getContext("2d");
    if (!c || !x) return;
    const w = (c.width = c.clientWidth * 2), h = (c.height = c.clientHeight * 2);
    const g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#ff3d94"); g.addColorStop(0.5, "#ff86bb"); g.addColorStop(1, "#d81d72");
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = "#21000f"; x.textAlign = "center"; x.font = `800 ${Math.min(64, w / 11)}px "Archivo Variable", Archivo, sans-serif`;
    x.fillText("Raspe com o dedo", w / 2, h / 2 + 18);
    x.globalCompositeOperation = "destination-out"; x.lineWidth = 92; x.lineCap = "round"; x.lineJoin = "round";
  }, []);
  function raspar(e: PointerEvent<HTMLCanvasElement>) {
    const c = tela.current, x = c?.getContext("2d");
    if (!c || !x || (e.pointerType === "mouse" && !e.buttons)) { antes.current = null; return; }
    const b = c.getBoundingClientRect(), p: [number, number] = [((e.clientX - b.left) * c.width) / b.width, ((e.clientY - b.top) * c.height) / b.height];
    x.beginPath(); x.moveTo(...(antes.current ?? p)); x.lineTo(...p); x.stroke(); antes.current = p;
    if (++passos.current % 12 === 0) { // abre quando boa parte já foi raspada
      const d = x.getImageData(0, 0, c.width, c.height).data; let n = 0, t = 0;
      for (let i = 3; i < d.length; i += 4 * 97) { t++; if (d[i] < 40) n++; }
      if (n / t > 0.42) setAberta(true);
    }
  }
  const solta = () => { antes.current = null; };
  return <div className="pilha"><div className={`raspa${aberta ? " aberta" : ""}`}>
    <div className="raspa-dentro" aria-hidden={!aberta}><p>E se não foi o celular</p><p className="flagra">que mudou primeiro?</p></div>
    <canvas ref={tela} aria-hidden="true" onPointerDown={raspar} onPointerMove={raspar} onPointerUp={solta} onPointerLeave={solta} /></div>
    <div aria-live="polite">{aberta ? <div className="pilha surge"><p className="lide">O que mais incomoda hoje pode não ser por onde tudo começou. O seu mapa mostra a ordem.</p><div>{acao}</div></div>
      : <button className="bt liso" onClick={() => setAberta(true)}>Revelar sem raspar</button>}</div></div>;
}

/** Vídeo curto sem som: carrega e toca só quando aparece na tela. */
export function Cena({ nome, descricao }: { nome: string; descricao: string }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const e = v.current;
    if (!e || matchMedia("(prefers-reduced-motion:reduce)").matches) { if (e) e.controls = true; return; }
    const o = new IntersectionObserver(([x]) => { if (x.isIntersecting) void e.play().catch(() => { e.controls = true; }); else e.pause(); }, { threshold: 0.45 });
    o.observe(e);
    return () => o.disconnect();
  }, []);
  return <video ref={v} className="cena-video" src={VIDEOS[nome] ?? `/videos/${nome}.mp4`} poster={VIDEOS[`${nome}.jpg`] ?? `/videos/${nome}.jpg`} muted loop playsInline preload="none" width={540} height={960} aria-label={descricao} />;
}
/** Vazio no site. A prévia preenche com os vídeos embutidos. */
export const VIDEOS: Record<string, string> = {};
