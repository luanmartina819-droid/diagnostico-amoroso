import type { Plano } from "@/lib/config";
import type { Teste } from "@/lib/testes";
/** Tela inicial do sistema depois do pagamento. */
export function Central({ plano, livres, foco, missao }: { plano: Plano; livres: number; foco: Teste; missao?: { href: string; feitas: number } }) {
  const p = plano === "premium", pode = livres > 0;
  const mapa = <a key="m" className={`ferr${foco === "relacao" && !missao ? " principal" : ""}`} href={pode ? "/relacao/teste" : "#mapas"}><h2>Ponto de virada</h2><p>{pode ? "Dê um palpite, passe pelas cenas e descubra o que mudou primeiro." : "Seu mapa já foi feito. Veja abaixo."}</p></a>;
  const ex = <a key="e" className={`ferr${foco === "ex" && !missao ? " principal" : ""}`} href={pode ? "/quiz" : "#mapas"}><h2>Minha ex</h2><p>{pode ? "15 perguntas sobre os sinais que ela ainda dá." : "Sua análise já foi feita. Veja abaixo."}</p></a>;
  const extra = (href: string, t: string, d: string, livre: boolean) => livre
    ? <a key={t} className="ferr" href={href}><h2>{t}</h2><p>{d}</p></a>
    : <div key={t} className="ferr trancada"><h2>{t}</h2><p>{d}</p><small>Faz parte do Premium</small></div>;
  const carta = missao && <a key="q" className="ferr principal" href={missao.href}><h2>Quem está tentando?</h2><p>{missao.feitas >= 7 ? "As 7 missões foram feitas. Veja o resultado da semana." : missao.feitas ? `${missao.feitas} de 7 missões feitas. Veja a sua próxima carta.` : "Sua primeira carta está esperando."}</p></a>;
  const raio = p ? <a key="r" className="ferr destaque" href="/painel/raio-x"><h2>Raio-X da conversa</h2><p>Suba a conversa do WhatsApp e veja o mês em que ela mudou.</p></a>
    : <div key="r" className="ferr destaque trancada"><h2>Raio-X da conversa</h2><p>Suba a conversa do WhatsApp e veja o mês em que ela mudou.</p><small>Faz parte do Premium</small></div>;
  const itens = [raio, extra("/painel/intuicao", "Intuição ou medo?", "Oito toques para separar fato de sensação.", true), extra("/painel/decifrar", "Decifrar mensagem", "Toque no que ele escreveu e veja o que pode ser.", true),
    extra("/painel/versoes", "Duas versões", "Compare o que ele contou da primeira e da segunda vez.", p), extra("/painel/mandar", "Antes de mandar", "Confira como a sua mensagem vai soar.", p),
    extra("/painel/ensaio", "Ensaiar a conversa", "Treine com alguém que foge, se irrita ou nega.", p), extra("/painel/diario", "Diário", "Dez segundos por dia para enxergar a tendência.", p)];
  return <div className="central">{carta}{foco === "ex" ? [ex, mapa, ...itens] : [mapa, ...itens, ex]}</div>;
}
