import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ModalProvider } from "@/components/providers/ModalProvider";
import { Modal } from "@/components/ui/Modal";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ONELIFE GYM | Coronel",
  description: "No es solo entrenar, es transformarte. Gimnasio en Coronel con más de 30 máquinas, staff experto y sin contratos de permanencia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.className} overflow-x-hidden`}>
        <ModalProvider>
          <Navbar />
          {children}
          <Footer />
          <Modal />
        </ModalProvider>
      </body>
    </html>
  );
}
