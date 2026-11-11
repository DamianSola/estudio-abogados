const servicios = [
  "Cobranzas Extrajudiciales y Judiciales",
  "Derecho Laboral",
  "Ejecuciones Prendarias e Hipotecarias",
  "Derecho del Seguro, Responsabilidad Civil, Daños y Perjuicios",
  "Derecho Penal",
  "Derecho de Familia",
  "Violencia Familiar",
  "Derecho Comercial, Concursos y Quiebras",
];

export default function Servicios() {
  return (
    <section className="border-y border-[var(--line)] bg-[var(--surface)]" aria-labelledby="areas-titulo">
      <div className="shell py-16 md:py-24">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="kicker">Ejercicio profesional</p>
            <h2 id="areas-titulo" className="display mt-3 text-3xl md:text-4xl">
              Áreas de Especialización
            </h2>
          </div>
          <p className="lede text-base md:col-span-5">
            Ofrecemos una amplia gama de servicios jurídicos con un equipo multidisciplinario de expertos
          </p>
        </div>

        <ol className="mt-12 grid border-t border-[var(--line)] sm:grid-cols-2">
          {servicios.map((titulo, index) => (
            <li
              key={titulo}
              className="flex gap-5 border-b border-[var(--line)] py-6 sm:px-8 sm:odd:border-r sm:odd:pl-0 sm:even:pr-0"
            >
              <span className="w-8 shrink-0 pt-1 font-serif text-sm tabular-nums text-[var(--ink-soft)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-serif text-xl leading-snug text-[var(--ink)]">{titulo}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
