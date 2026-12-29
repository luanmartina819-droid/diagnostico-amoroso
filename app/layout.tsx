import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/barlow-condensed/800.css";
import "@fontsource-variable/figtree";
import "@fontsource-variable/archivo/wdth.css";
import "./estilo.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")),
  title: { default: "O que mudou nele?", template: "%s | Diagnóstico Amoroso" },
  description: "Você percebeu uma mudança, mas não consegue entender o motivo?",
  openGraph: { images: ["/relacao.jpg"], locale: "pt_BR", type: "website" },
};
export const viewport: Viewport = { themeColor: "#0b0612" };
export default function Layout({ children }: { children: ReactNode }) { return <html lang="pt-BR"><body>{children}</body></html>; }
