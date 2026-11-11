import Image from "next/image";
import Link from "next/link";
import { BookOpen, Handshake, Shield } from "lucide-react";
import fotoNos from "../../public/sns_image.nosotros.jpg";
import Masthead from "@/src/Components/Masthead";
import Servicios from "@/src/Components/Servicios";

const propuesta = [
  {
    icon: Shield,
    title: "Asesoramiento Preventivo",
    desc: "Orientación anticipada para evitar conflictos legales futuros",
  },
  {
    icon: BookOpen,
    title: "Especialización Integral",
    desc: "Conocimiento profundo en todas las áreas del derecho",
  },
  {
    icon: Handshake,
    title: "Relaciones Duraderas",
    desc: "Vínculos basados en confianza y resultados consistentes",
  },
];

const trayectoria = [
  {
    year: "2020",
    title: "Fundación",
    desc: "Dres. Suárez Nelson y Simó fundan el estudio",
  },
  {
    year: "4+",
    title: "Trayectoria",
    desc: "Años de trabajo conjunto y crecimiento",
  },
  {
    year: "15+",
    title: "Experiencia",
    desc: "Años promedio por integrante",
  },
];

const AboutUs = () => {
  return (
    <div>
      <Masthead
        kicker="Sobre Nosotros"
        title="Excelencia Jurídica con Tradición y Visión"
        lead="Más de 25 años brindando asesoría jurídica especializada con los más altos estándares profesionales y un enfoque personalizado para cada cliente."
      />

      <div className="shell py-16 md:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="kicker">Nuestra Historia</p>
            <h2 className="display mt-3 text-3xl md:text-4xl">
              SNS <span className="font-semibold">Abogados</span>
            </h2>
            <div className="mt-6 space-y-5 text-[1.05rem] leading-relaxed text-[var(--ink)]">
              <p>
                Somos una organización constituida por profesionales expertos en las distintas
                áreas del derecho con una misma visión y ética del ejercicio profesional,
                poniendo el foco en el asesoramiento jurídico personalizado.
              </p>
              <p>
                Nuestro equipo se especializa en litigios judiciales y extrajudiciales,
                arbitrajes y mediaciones, y el Asesoramiento Jurídico Preventivo e Integral
                de todas las áreas del Derecho.
              </p>
            </div>
          </div>

          <figure className="lg:col-span-5 lg:col-start-8 lg:sticky lg:top-28">
            <div className="relative aspect-[5/4] overflow-hidden border border-[var(--line)] bg-[var(--surface-2)] lg:aspect-[4/5]">
              <Image
                src={fotoNos}
                alt="Equipo SNS Abogados"
                fill
                className="object-cover object-top"
                sizes="(min-width: 1024px) 36vw, 100vw"
              />
            </div>
            <figcaption className="flex items-baseline justify-between border border-t-0 border-[var(--line)] px-4 py-3">
              <span className="kicker">El estudio</span>
              <span className="font-serif text-lg text-[var(--ink)]">25+ años</span>
            </figcaption>
          </figure>
        </div>

        <section className="mt-20 md:mt-28" aria-labelledby="propuesta-titulo">
          <div className="max-w-2xl">
            <p className="kicker">Nuestra Propuesta</p>
            <h2 id="propuesta-titulo" className="display mt-3 text-3xl md:text-4xl">
              Nuestra <span className="font-semibold">Propuesta</span>
            </h2>
            <p className="lede mt-4 text-base">
              Respuestas ágiles, concretas y eficaces para el exigente mundo empresarial actual
            </p>
          </div>

          <ul className="mt-12 grid border-t border-[var(--line)] md:grid-cols-3">
            {propuesta.map((item, index) => (
              <li
                key={item.title}
                className={`py-8 md:px-8 ${
                  index > 0 ? "border-t border-[var(--line)] md:border-t-0 md:border-l" : "md:pl-0"
                } ${index === propuesta.length - 1 ? "md:pr-0" : ""}`}
              >
                <item.icon className="h-5 w-5 text-[var(--ink)]" strokeWidth={1.4} aria-hidden />
                <h3 className="mt-4 font-serif text-xl text-[var(--ink)]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)]">{item.desc}</p>
              </li>
            ))}
          </ul>

          <blockquote className="mt-14 max-w-3xl border-l-2 border-[var(--ink)] py-1 pl-6">
            <p className="font-serif text-xl leading-relaxed text-[var(--ink)] italic md:text-2xl">
              Ofrecemos un equipo jurídico altamente especializado, dispuesto a intervenir
              y brindar una mejor orientación y ejecución de los trabajos.
            </p>
          </blockquote>
        </section>

        <section className="mt-20 md:mt-28" aria-labelledby="fundacion-titulo">
          <p className="kicker">El estudio</p>
          <h2 id="fundacion-titulo" className="display mt-3 max-w-xl text-3xl md:text-4xl">
            Estudio Jurídico Integral SNS Abogados
          </h2>

          <ol className="mt-12 grid border-y border-[var(--line)] md:grid-cols-3">
            {trayectoria.map((item, index) => (
              <li
                key={item.title}
                className={`py-8 md:px-8 ${
                  index > 0 ? "border-t border-[var(--line)] md:border-t-0 md:border-l" : "md:pl-0"
                }`}
              >
                <p className="font-serif text-4xl text-[var(--ink)]">{item.year}</p>
                <h3 className="mt-3 font-serif text-lg text-[var(--ink)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">{item.desc}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 max-w-3xl space-y-5 text-[1.05rem] leading-relaxed">
            <p>
              En febrero del año 2020, los Dres. Jorge Pablo Suárez Nelson y Agustín Federico Simó
              se asocian para fundar el Estudio Jurídico Integral SNS Abogados, incorporándose
              posteriormente el Ab. Leonardo Martín González López.
            </p>
            <p>
              Nos caracterizamos por el asesoramiento y atención personalizada, con especial
              énfasis en la actividad preventiva para anticipar y solucionar posibles conflictos.
            </p>
          </div>

          <div className="mt-12 border border-[var(--line)] bg-[var(--surface)] p-6 md:p-10">
            <p className="kicker">Alcance</p>
            <h3 className="display mt-3 text-2xl md:text-3xl">Red Nacional de Colaboración</h3>
            <p className="mt-4 max-w-3xl leading-relaxed text-[var(--ink-soft)]">
              Contamos con una extensa red de colaboradores y corresponsales en el interior
              de la Provincia de Salta y a nivel nacional, permitiendo un tratamiento integral
              de situaciones que trascienden el ámbito local.
            </p>
            <Link href="/Consulta" className="btn btn-primary mt-8">
              Contactar para Consultas
            </Link>
          </div>
        </section>
      </div>

      <Servicios />

      <section className="bg-[#434343] text-[#fafafa] dark:bg-[#2a2a2a]">
        <div className="shell py-16 md:py-24">
          <h2 className="display max-w-xl text-3xl md:text-4xl">
            ¿Necesita Asesoría Legal Especializada?
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#fafafa]/80 dark:text-[#e0e0e0]/80">
            Estamos aquí para ayudarlo en la defensa de sus intereses con profesionalismo,
            dedicación y absoluta confidencialidad.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/Consulta" className="btn btn-on-dark">
              Solicitar Consulta
            </Link>
            <Link href="/Asociados" className="btn btn-on-dark-ghost">
              Conocer el Equipo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
