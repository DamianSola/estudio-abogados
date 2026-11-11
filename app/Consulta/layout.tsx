import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Consulta",
  description: "Solicite asesoramiento al Estudio Jurídico Integral SNS Abogados.",
};

export default function ConsultaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
