import { parcial } from "./motor";
import { PERGUNTAS, type Respostas } from "./quiz";
import { relacaoValida, revelacao } from "./relacao";

export type Teste = "ex" | "relacao";
export const ehTeste = (x: unknown): x is Teste => x === "ex" || x === "relacao";
export const NOMES: Record<Teste, string> = { ex: "Sua ex ainda sente saudade?", relacao: "O que mudou nele?" };
export const INICIO: Record<Teste, string> = { ex: "/ex", relacao: "/" };

export function respostasValidas(teste: Teste, x: unknown): x is Respostas {
  if (teste === "relacao") return relacaoValida(x);
  if (!x || typeof x !== "object") return false;
  const r = x as Record<string, unknown>;
  return Object.keys(r).length === PERGUNTAS.length && PERGUNTAS.every((q) => Number.isInteger(r[q.id]) && (r[q.id] as number) >= 0 && (r[q.id] as number) < q.opcoes.length);
}
export const resumoDe = (teste: Teste, r: Respostas) => (teste === "ex" ? parcial(r) : revelacao(r));
