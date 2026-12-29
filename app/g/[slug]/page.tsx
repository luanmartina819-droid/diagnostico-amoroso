import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaginaRelacao } from "@/components/PaginaRelacao";
import { GANCHOS } from "@/lib/relacao";

type P = { params: Promise<{ slug: string }> };
const achar = async (p: P["params"]) => { const { slug } = await p; return GANCHOS.find((g) => g.slug === slug); };
export const dynamicParams = false;
export const generateStaticParams = () => GANCHOS.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const g = await achar(params);
  return { title: g?.titulo, description: g?.texto, openGraph: { images: ["/relacao.jpg"] }, alternates: { canonical: "/" } };
}
export default async function Page({ params }: P) { const g = await achar(params); return g ? <PaginaRelacao {...g} /> : notFound(); }
