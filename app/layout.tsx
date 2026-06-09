import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZPL → PDF | Conversor de Etiquetas",
  description: "Converta código ZPL em PDF, PNG ou imprima diretamente",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
