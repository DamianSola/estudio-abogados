import Image, { type StaticImageData } from "next/image";
import { Mail, Phone } from "lucide-react";
import Leo from "../../public/sns_image.leo.jpg";
import Simo from "../../public/sns_image.simo.jpg";
import bollito from "../../public/sns_image.bollito.jpg";
import Masthead from "@/src/Components/Masthead";
import { estudio, telefonos, whatsappHref } from "@/src/data/estudio";

type Asociado = {
  name: string;
  field: string;
  image: StaticImageData;
  phone: string;
  phoneDisplay: string;
  email: string[];
  instagram?: string;
  formation: string;
  experience: string;
};

const asociados: Asociado[] = [
  {
    name: "Dr. Agustín Federico Simó",
    field: "Socio Fundador",
    image: Simo,
    phone: telefonos.simo.tel,
    phoneDisplay: telefonos.simo.display,
    email: ["agustin.simo@snsabogados.com"],
    instagram: estudio.instagram,
    formation:
      "Abogado egresado de la Universidad Nacional de Salta. Especialista en Derecho Laboral y Comercial. Mediador certificado por el Ministerio de Justicia.",
    experience:
      "Más de 15 años de experiencia en litigios laborales y asesoramiento empresarial. Ha participado en más de 500 juicios laborales y es consultor habitual de importantes empresas de la región.",
  },
  {
    name: "Dr. Jorge Pablo Suárez Nelson",
    field: "Socio Fundador",
    image: bollito,
    phone: telefonos.suarez.tel,
    phoneDisplay: telefonos.suarez.display,
    email: ["jorge.suarez@snsabogados.com"],
    instagram: estudio.instagram,
    formation:
      "Abogado por la Universidad Católica de Salta. Especialista en Derecho Civil y de Familia. Posgrado en Derecho Procesal.",
    experience:
      "15 años de trayectoria en derecho de familia y sucesiones. Amplia experiencia en mediaciones familiares y resolución alternativa de conflictos.",
  },
  {
    name: "Ab. Leonardo Martín González López",
    field: "Socio",
    image: Leo,
    phone: telefonos.gonzalez.tel,
    phoneDisplay: telefonos.gonzalez.display,
    email: ["leonardo.gonzalez@snsabogados.com"],
    instagram: estudio.instagram,
    formation:
      "Abogado por la Universidad Nacional de Salta. Especialista en Derecho Penal y Violencia Familiar.",
    experience:
      "10 años de experiencia en derecho penal, con enfoque en defensa técnica y representación de víctimas. Ha actuado en importantes causas judiciales de la provincia.",
  },
];

const AsociadosSection = () => {
  return (
    <div>
      <Masthead
        kicker="El estudio"
        title="Nuestros Asociados"
        lead="Los socios que conducen el asesoramiento del estudio, con trayectoria en las distintas ramas del derecho."
      />

      <section className="shell py-14 md:py-20">
        <ul className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          {asociados.map((asociado) => (
            <li key={asociado.name}>
              <article className="flex h-full flex-col border border-[var(--line)] bg-[var(--surface)]">
                <div className="relative aspect-[4/5] overflow-hidden bg-[var(--surface-2)]">
                  <Image
                    src={asociado.image}
                    alt={asociado.name}
                    fill
                    className="object-cover object-top"
                    sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
                  />
                </div>

                <div className="flex flex-1 flex-col px-6 py-7 md:px-7">
                  <p className="kicker">{asociado.field}</p>
                  <h2 className="mt-2 font-serif text-[1.65rem] leading-tight text-[var(--ink)]">
                    {asociado.name}
                  </h2>

                  <div className="mt-6">
                    <p className="kicker">Formación</p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]">{asociado.formation}</p>
                  </div>

                  <div className="mt-5 flex-1">
                    <p className="kicker">Experiencia</p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]">{asociado.experience}</p>
                  </div>

                  <div className="mt-6 space-y-3 border-t border-[var(--line)] pt-5 text-sm">
                    {asociado.email.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="flex items-start gap-3 hover:underline underline-offset-4"
                      >
                        <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink-soft)]" strokeWidth={1.5} aria-hidden />
                        <span className="break-all">{email}</span>
                      </a>
                    ))}
                    <a
                      href={`tel:${asociado.phone}`}
                      className="flex items-start gap-3 hover:underline underline-offset-4"
                    >
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink-soft)]" strokeWidth={1.5} aria-hidden />
                      <span>{asociado.phoneDisplay}</span>
                    </a>
                    {asociado.instagram ? (
                      <a
                        href={`https://www.instagram.com/${asociado.instagram}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block pl-7 text-[var(--ink-soft)] hover:text-[var(--ink)] hover:underline underline-offset-4"
                      >
                        @{asociado.instagram}
                      </a>
                    ) : null}
                  </div>

                  <a
                    href={whatsappHref(asociado.phone)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary mt-7 w-full"
                  >
                    Contactar
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default AsociadosSection;
