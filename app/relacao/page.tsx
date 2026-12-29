import type { Metadata } from "next";
import { PaginaRelacao } from "@/components/PaginaRelacao";
import { GANCHOS } from "@/lib/relacao";
export const metadata: Metadata = { alternates: { canonical: "/" }, title: GANCHOS[0].titulo, description: GANCHOS[0].texto, openGraph: { images: ["/relacao.jpg"] } };
export default function Page() { return <PaginaRelacao {...GANCHOS[0]} />; }
