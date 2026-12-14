import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "APEXIA — Inteligência aplicada à sua evolução física",
    template: "%s | APEXIA",
  },
  description:
    "Plataforma SaaS de saúde, treino, nutrição e performance física orientada por dados. Periodização adaptativa, controle metabólico e leitura de recuperação em um só lugar.",
  keywords: [
    "APEXIA",
    "treino",
    "nutrição",
    "performance física",
    "saúde",
    "periodização",
    "macronutrientes",
    "recuperação muscular",
  ],
};

export const viewport: Viewport = {
  themeColor: "#0B0D10",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${spaceGrotesk.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#0B0D10] text-[#F3F4F6] selection:bg-[#10B981]/25 selection:text-[#F3F4F6]">
        {children}
      </body>
    </html>
  );
}
