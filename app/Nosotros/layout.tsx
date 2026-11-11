import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Historia, propuesta y trayectoria del Estudio Jurídico Integral SNS Abogados.",
};

export default function NosotrosLayout({ children }: { children: React.ReactNode }) {
  return children;
}
