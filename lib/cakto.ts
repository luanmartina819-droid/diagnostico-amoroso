import { createHmac, timingSafeEqual } from "node:crypto";

/** Confere a assinatura da Cakto: HMAC-SHA256 de "{timestamp}.{corpo bruto}". */
export function assinaturaValida(corpo: string, ts: string | null, assinatura: string | null, segredo: string, agora = Date.now()) {
  if (!ts || !assinatura || !/^\d+$/.test(ts) || Math.abs(agora / 1000 - Number(ts)) > 300) return false;
  const a = Buffer.from(`v1=${createHmac("sha256", segredo).update(`${ts}.${corpo}`).digest("hex")}`), b = Buffer.from(assinatura);
  return a.length === b.length && timingSafeEqual(a, b);
}
