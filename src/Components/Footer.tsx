import Image from "next/image";
import Link from "next/link";
import logoviejoDark from "../../public/logoViejoDark.png";
import logoviejoLigth from "../../public/logoViejoLigth.png";
import { estudio, navegacion, telefonosLista } from "@/src/data/estudio";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface)]">
      <div className="shell grid gap-12 py-14 md:grid-cols-12 md:py-16">
        <div className="md:col-span-5">
          <Image
            src={logoviejoLigth}
            alt="SNS Abogados"
            width={120}
            height={160}
            className="h-auto w-16 dark:hidden"
          />
          <Image
            src={logoviejoDark}
            alt="SNS Abogados"
            width={120}
            height={160}
            className="hidden h-auto w-16 dark:block"
          />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-[var(--ink-soft)]">
            {estudio.descripcion}. Ética, profesionalismo y excelencia en el
            asesoramiento jurídico.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="kicker">Estudio</p>
          <ul className="mt-4 space-y-2.5">
            {navegacion.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-[var(--ink)] hover:underline underline-offset-4"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/Consulta"
                className="text-sm text-[var(--ink)] hover:underline underline-offset-4"
              >
                Consulta
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="kicker">Contacto</p>
          <address className="mt-4 space-y-3 text-sm not-italic leading-relaxed">
            <p>{estudio.direccion}</p>
            <p>
              <a className="hover:underline underline-offset-4" href={`mailto:${estudio.email}`}>
                {estudio.email}
              </a>
            </p>
            <ul className="space-y-1.5">
              {telefonosLista.map((telefono) => (
                <li key={telefono.tel}>
                  <a className="hover:underline underline-offset-4" href={`tel:${telefono.tel}`}>
                    {telefono.display}
                  </a>
                </li>
              ))}
            </ul>
          </address>
        </div>
      </div>

      <div className="border-t border-[var(--line)]">
        <div className="shell flex flex-col gap-2 py-4 text-xs tracking-wide text-[var(--ink-soft)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {estudio.nombre}. Todos los derechos reservados.</p>
          <p>Ética · Profesionalismo · Excelencia</p>
        </div>
      </div>
    </footer>
  );
}
