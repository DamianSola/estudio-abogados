import type { Metadata } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import NavBar from "@/src/Components/navBar";
import Footer from "@/src/Components/Footer";
import { ThemeProvider } from "@/src/ThemeContext";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SNS Abogados — Estudio Jurídico Integral",
    template: "%s — SNS Abogados",
  },
  description:
    "Estudio jurídico integral. Asesoramiento personalizado en litigios, mediaciones y prevención.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`dark ${sourceSans.variable} ${sourceSerif.variable}`}
    >
      <body className="antialiased">
        <ThemeProvider>
          <a href="#contenido" className="skip-link">
            Saltar al contenido
          </a>
          <NavBar />
          <main id="contenido">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
