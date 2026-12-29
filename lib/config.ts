// Textos e preços da oferta. Mude aqui e o site inteiro acompanha.
// O preço cobrado de verdade é o da Cakto: mantenha os dois iguais.
export const NOME = "Diagnóstico Amoroso";
export const GARANTIA_DIAS = 7;
export const PLANOS = {
  basico: { nome: "Básico", preco: "14,90" },
  premium: { nome: "Premium", preco: "24,90" },
} as const;
export type Plano = keyof typeof PLANOS;
