import Image from "next/image";
import Link from "next/link";
import Servicios from "@/src/Components/Servicios";
import { estudio, telefonosLista } from "@/src/data/estudio";

const principios = [
  {
    title: "Ética",
    text: "Una misma visión del ejercicio profesional, con reserva y responsabilidad sobre cada asunto.",
  },
  {
    title: "Profesionalismo",
    text: "Litigios judiciales y extrajudiciales, arbitrajes, mediaciones y asesoramiento preventivo.",
  },
  {
    title: "Excelencia",
    text: "Atención personalizada y un enfoque concreto para cada cliente.",
  },
];

export default function EstudioJuridicoLanding() {
  return (
    <div>
      <section className="border-b border-[var(--line)]">
        <div className="shell grid items-center gap-10 py-12 md:py-16 lg:grid-cols-12 lg:gap-14 lg:py-20">
          <div className="lg:col-span-5">
            <p className="kicker">{estudio.descripcion}</p>
            <h1 className="display mt-4 text-[2.7rem] sm:text-5xl lg:text-[3.5rem]">
              {estudio.nombre}
            </h1>
            <p className="lede mt-6">
              Ponemos el foco en el asesoramiento jurídico personalizado. Litigios,
              mediaciones y prevención, con un equipo especializado en las distintas
              áreas del derecho.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/Consulta" className="btn btn-primary">
                Solicitar Consulta
              </Link>
              <Link href="/Asociados" className="btn btn-secondary">
                Conocer el Equipo
              </Link>
            </div>
          </div>

          <div className="border border-[var(--line)] bg-[var(--surface-2)] lg:col-span-7">
            <Image
              src="/hero.jpg"
              alt="Socios de SNS Abogados en el estudio"
              width={1600}
              height={1000}
              priority
              className="h-auto w-full"
              sizes="(min-width: 1024px) 55vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section aria-label="Principios">
        <ul className="shell grid md:grid-cols-3">
          {principios.map((principio, index) => (
            <li
              key={principio.title}
              className={`py-8 md:px-8 md:py-10 ${
                index > 0 ? "border-t border-[var(--line)] md:border-t-0 md:border-l" : "md:pl-0"
              } ${index === principios.length - 1 ? "md:pr-0" : ""}`}
            >
              <h2 className="font-serif text-2xl text-[var(--ink)]">{principio.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">{principio.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <Servicios />

      <section className="border-b border-[var(--line)]">
        <div className="shell grid gap-8 py-16 md:grid-cols-12 md:py-24">
          <h2 className="display text-3xl md:col-span-5 md:text-4xl">
            Una misma visión del ejercicio profesional
          </h2>
          <div className="md:col-span-6 md:col-start-7">
            <p className="text-[1.02rem] leading-relaxed text-[var(--ink)]">
              Somos una organización constituida por profesionales expertos en las distintas
              áreas del derecho con una misma visión y ética del ejercicio profesional,
              poniendo el foco en el asesoramiento jurídico personalizado.
            </p>
            <p className="mt-4 leading-relaxed text-[var(--ink-soft)]">
              Nuestro equipo se especializa en litigios judiciales y extrajudiciales,
              arbitrajes y mediaciones, y el Asesoramiento Jurídico Preventivo e Integral
              de todas las áreas del Derecho.
            </p>
            <Link
              href="/Nosotros"
              className="mt-8 inline-block border-b border-[var(--ink)] pb-0.5 text-[0.75rem] font-semibold tracking-[0.14em] uppercase"
            >
              El estudio
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="contacto-titulo">
        <div className="shell grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="kicker">Estudio</p>
            <h2 id="contacto-titulo" className="display mt-3 text-3xl md:text-4xl">
              Contacto
            </h2>
            <p className="lede mt-4 text-base">
              Estamos aquí para ayudarle en sus necesidades legales.
            </p>
            <p className="mt-6 text-sm leading-relaxed text-[var(--ink)]">{estudio.horario}</p>
            <Link href="/Consulta" className="btn btn-primary mt-8">
              Solicitar Consulta
            </Link>
          </div>

          <dl className="divide-y divide-[var(--line)] border-y border-[var(--line)] lg:col-span-8">
            <div className="grid gap-2 py-5 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-8">
              <dt className="kicker">Oficina</dt>
              <dd>{estudio.direccion}</dd>
            </div>
            <div className="grid gap-2 py-5 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-8">
              <dt className="kicker">Email</dt>
              <dd>
                <a className="hover:underline underline-offset-4" href={`mailto:${estudio.email}`}>
                  {estudio.email}
                </a>
              </dd>
            </div>
            <div className="grid gap-2 py-5 sm:grid-cols-[9rem_1fr] sm:gap-8">
              <dt className="kicker pt-1">Teléfonos</dt>
              <dd className="space-y-3">
                {telefonosLista.map((telefono) => (
                  <p key={telefono.tel}>
                    <span className="block text-sm text-[var(--ink-soft)]">{telefono.nombre}</span>
                    <a className="hover:underline underline-offset-4" href={`tel:${telefono.tel}`}>
                      {telefono.display}
                    </a>
                  </p>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
}
