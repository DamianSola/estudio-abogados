"use client";

import emailjs from "emailjs-com";
import { useState } from "react";
import { AlertCircle, CheckCircle } from "lucide-react";
import { estudio, telefonosLista } from "@/src/data/estudio";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (submitStatus !== "idle") setSubmitStatus("idle");
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await emailjs.send(
        "service_ydywbmc",
        "template_tn3k20u",
        {
          name: formData.fullName,
          email: formData.email,
          message: formData.message,
        },
        "gGFBmOsDaiyCxpD0g"
      );

      setSubmitStatus("success");
      setFormData({
        fullName: "",
        email: "",
        message: "",
      });

      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch (error) {
      console.error("Error enviando el correo:", error);
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <header className="border-b border-[var(--line)]">
        <div className="shell py-14 md:py-20 lg:py-24">
          <p className="kicker">Consulta legal</p>
          <h1 className="display mt-4 max-w-3xl text-[2.4rem] sm:text-5xl lg:text-[3.4rem]">
            Consulta Legal
          </h1>
          <p className="lede mt-6 max-w-2xl">
            Complete el formulario y nos comunicaremos a la brevedad para brindarle
            el asesoramiento que necesita.
          </p>
        </div>
      </header>

      <section className="shell grid lg:grid-cols-12">
        <aside className="border-b border-[var(--line)] py-12 lg:col-span-5 lg:border-r lg:border-b-0 lg:py-16 lg:pr-12">
          <h2 className="font-serif text-2xl text-[var(--ink)] md:text-3xl">
            Asesoramiento Personalizado
          </h2>
          <p className="mt-4 leading-relaxed text-[var(--ink-soft)]">
            Nuestro equipo de especialistas está listo para atender su consulta
            con la confidencialidad y profesionalismo que nos caracteriza.
          </p>

          <dl className="mt-10 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            <div className="py-4">
              <dt className="kicker">Horario de atención</dt>
              <dd className="mt-2 text-sm leading-relaxed">{estudio.horario}</dd>
            </div>
            <div className="py-4">
              <dt className="kicker">Dirección</dt>
              <dd className="mt-2 text-sm leading-relaxed">{estudio.direccion}</dd>
            </div>
            <div className="py-4">
              <dt className="kicker">Teléfonos</dt>
              <dd className="mt-2 space-y-2 text-sm">
                {telefonosLista.map((telefono) => (
                  <p key={telefono.tel}>
                    <a className="hover:underline underline-offset-4" href={`tel:${telefono.tel}`}>
                      {telefono.nombre}
                    </a>
                    <span className="mt-0.5 block text-[var(--ink-soft)]">{telefono.display}</span>
                  </p>
                ))}
              </dd>
            </div>
            <div className="py-4">
              <dt className="kicker">Email</dt>
              <dd className="mt-2 text-sm">
                <a className="break-all hover:underline underline-offset-4" href={`mailto:${estudio.email}`}>
                  {estudio.email}
                </a>
              </dd>
            </div>
          </dl>

          <blockquote className="mt-8 border-l border-[var(--ink)] pl-4 text-sm leading-relaxed text-[var(--ink-soft)] italic">
            La primera consulta es una oportunidad para conocernos y evaluar cómo podemos
            ayudarlo en su caso particular.
          </blockquote>
        </aside>

        <div className="py-12 lg:col-span-7 lg:py-16 lg:pl-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="field-label" htmlFor="fullName">
                Nombre Completo
              </label>
              <input
                id="fullName"
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="field"
                placeholder="Nombre y apellido"
                autoComplete="name"
                required
              />
            </div>

            <div>
              <label className="field-label" htmlFor="email">
                Correo Electrónico
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="field"
                placeholder="ejemplo@correo.com"
                autoComplete="email"
                required
              />
            </div>

            <div>
              <label className="field-label" htmlFor="message">
                Consulta
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={7}
                className="field resize-y"
                placeholder="Describa brevemente su consulta legal..."
                required
              />
            </div>

            {submitStatus === "success" && (
              <div
                role="status"
                className="flex items-start gap-3 border border-[var(--line)] border-l-2 border-l-[#2f6b4f] bg-[var(--surface)] px-4 py-3"
              >
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#2f6b4f]" aria-hidden />
                <p className="text-sm">
                  ¡Consulta enviada con éxito! Nos comunicaremos a la brevedad.
                </p>
              </div>
            )}

            {submitStatus === "error" && (
              <div
                role="alert"
                className="flex items-start gap-3 border border-[var(--line)] border-l-2 border-l-[#8a3a3a] bg-[var(--surface)] px-4 py-3"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8a3a3a]" aria-hidden />
                <p className="text-sm">
                  Hubo un problema al enviar su consulta. Por favor, intente nuevamente.
                </p>
              </div>
            )}

            <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full sm:w-auto">
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Enviando...
                </>
              ) : (
                "Enviar Consulta"
              )}
            </button>

            <p className="max-w-md text-xs leading-relaxed text-[var(--ink-soft)]">
              Sus datos serán tratados con absoluta confidencialidad. Al enviar este formulario
              acepta nuestra política de privacidad.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
};

export default ContactForm;
