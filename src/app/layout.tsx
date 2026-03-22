import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { SoundProvider } from "@/components/providers/sound-provider";
import { Navbar } from "@/components/layout/navbar";
import { GamificationBar } from "@/components/layout/gamification-bar";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Glossario Interativo",
  description:
    "Domine os termos academicos das ciencias humanas com repeticao espacada e o metodo Feynman",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-bg-primary text-text-primary antialiased" suppressHydrationWarning>
        <LenisProvider>
          <SoundProvider>
            <Navbar />
            <GamificationBar />
            <main className="pt-24 pb-12 min-h-screen">
              <div className="mx-auto max-w-6xl px-4">{children}</div>
            </main>
            <Toaster
              theme="dark"
              position="bottom-right"
              toastOptions={{
                style: {
                  background: "#231b3a",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#ede8f5",
                },
              }}
            />
          </SoundProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
