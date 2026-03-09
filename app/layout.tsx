import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/src/Components/navBar";
import { ThemeProvider } from "@/src/ThemeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SNS Abogados",
  description: "Estudio Juridico Integral",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      > 
      <ThemeProvider>
        <NavBar/>
        {children}
        <footer className="bg-[#2a2a2a] dark:bg-[#1a1a1a] text-white dark:text-[#e0e0e0] py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-white dark:bg-[#e0e0e0] rounded-sm"></div>
                <span className="text-lg font-serif font-semibold">ESTUDIO JURÍDICO</span>
              </div>
              <p className="text-sm text-white/70 dark:text-[#e0e0e0]/70">
                © {new Date().getFullYear()} Todos los derechos reservados.
              </p>
            </div>
            
            <div className="text-sm text-white/70 dark:text-[#e0e0e0]/70">
              <p>Ética • Profesionalismo • Excelencia</p>
            </div>
          </div>
        </div>
      </footer>
        </ThemeProvider>
      </body>
      
    </html>
  );
}
