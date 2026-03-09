// import Services from "@/components/services";
import Image from "next/image";
import fotoNos from "../../public/sns_image.nosotros.jpg";
import imageLaw from "../../public/imagen-law.jpg";
import { ChevronRight, Users, Target, Award, Shield, Scale, BookOpen, Globe, Handshake } from "lucide-react";
import NavBar from "@/src/Components/navBar";
import Servicios from "@/src/Components/Servicios";
import { ThemeProvider } from "@/src/ThemeContext";

// /import Services from "@/components/services";
// import Image from "next/image";
// import fotoNos from "../../images/sns_image.nosotros.jpg";
// import imageLaw from "../../images/imagen-law.jpg";
// import { ChevronRight, Users, Target, Award, Shield, Scale, BookOpen, Globe, Handshake } from "lucide-react";

// const { default: Footer } = require("@/components/footer");
// const { default: Navbar } = require("@/components/NavBar");

const AboutUs = () => {
  return (

    <div className="min-h-screen bg-white dark:bg-[#434343] text-[#434343] dark:text-[#e0e0e0] transition-colors duration-300">
      {/* Hero Section Elegante */}
      <section className="relative min-h-[70vh] md:min-h-[80vh] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={imageLaw}
            alt="Imagen de fondo legal"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#434343]/90 via-[#434343]/80 to-transparent 
                        dark:from-[#1a1a1a]/95 dark:via-[#2a2a2a]/90 dark:to-transparent"></div>
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02] dark:opacity-[0.03]"></div>
        </div>
        
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-3xl py-16 md:py-24">
            <div className="mb-8">
              <span className="text-white/80 dark:text-[#e0e0e0]/80 text-sm font-medium tracking-[0.3em] 
                             uppercase letter-spacing-wider">
                Sobre Nosotros
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-white dark:text-[#f0f0f0] 
                         mb-6 leading-tight tracking-tight">
              Excelencia Jurídica con<br />
              <span className="font-semibold">Tradición y Visión</span>
            </h1>
            
            <div className="w-32 h-0.5 bg-gradient-to-r from-white/60 to-transparent 
                          dark:from-[#e0e0e0]/60 mb-8"></div>
            
            <p className="text-lg md:text-xl text-white/90 dark:text-[#e0e0e0]/90 mb-8 max-w-2xl 
                        leading-relaxed tracking-wide">
              Más de 25 años brindando asesoría jurídica especializada con los más altos estándares 
              profesionales y un enfoque personalizado para cada cliente.
            </p>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Sección Principal - Grid Sofisticado */}
        <div className="grid lg:grid-cols-2 gap-16 mb-24">
          <div className="space-y-8">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-12 h-0.5 bg-[#434343]/30 dark:bg-[#e0e0e0]/30 mr-4"></div>
                <span className="text-sm font-medium tracking-[0.3em] uppercase text-[#434343]/70 
                               dark:text-[#e0e0e0]/70">
                  Nuestra Historia
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-light text-[#434343] 
                           dark:text-[#f0f0f0] mb-6 leading-snug">
                SNS <span className="font-semibold">Abogados</span>
              </h2>
            </div>
            
            <div className="space-y-6 text-[#434343]/90 dark:text-[#e0e0e0]/90 leading-relaxed 
                          tracking-wide text-lg">
              <p className="text-justify">
                Somos una organización constituida por profesionales expertos en las distintas 
                áreas del derecho con una misma visión y ética del ejercicio profesional, 
                poniendo el foco en el asesoramiento jurídico personalizado.
              </p>
              
              <p className="text-justify">
                Nuestro equipo se especializa en litigios judiciales y extrajudiciales, 
                arbitrajes y mediaciones, y el Asesoramiento Jurídico Preventivo e Integral 
                de todas las áreas del Derecho.
              </p>
              
              {/* Tarjeta de Especialidades */}
              <div className="bg-[#f8f8f8] dark:bg-[#2a2a2a] p-8 rounded-xl border border-[#434343]/10 
                            dark:border-[#e0e0e0]/10 mt-8">
                <h3 className="font-serif text-xl font-semibold mb-6 text-[#434343] dark:text-[#f0f0f0] 
                             flex items-center">
                  <Scale className="w-6 h-6 mr-3 text-[#434343]/70 dark:text-[#e0e0e0]/70" />
                  Ramas del Derecho
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    "Cobranzas Extrajudiciales y Judiciales",
                    "Derecho Laboral", 
                    "Ejecuciones Prendarias e Hipotecarias",
                    "Derecho del Seguro, Responsabilidad Civil, Daños y Perjuicios",
                    "Derecho Penal",
                    "Derecho de Familia",
                    "Violencia Familiar",
                    "Derecho Comercial, Concursos y Quiebras"
                  ].map((area, index) => (
                    <div key={index} className="flex items-center text-[#434343]/80 dark:text-[#e0e0e0]/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#434343]/40 dark:bg-[#e0e0e0]/40 
                                    mr-3"></div>
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Imagen del Equipo */}
          <div className="relative">
            <div className="sticky top-32">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <div className="aspect-[4/5] relative">
                  <Image
                    src={fotoNos}
                    alt="Equipo SNS Abogados"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
                
                {/* Sello Elegante */}
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white dark:bg-[#1a1a1a] 
                              rounded-full shadow-2xl border border-[#434343]/10 
                              dark:border-[#e0e0e0]/10 flex flex-col items-center justify-center">
                  <span className="text-3xl font-serif font-bold text-[#434343] dark:text-[#f0f0f0]">
                    25+
                  </span>
                  <span className="text-xs tracking-widest uppercase text-[#434343]/70 
                                 dark:text-[#e0e0e0]/70 mt-1">
                    Años
                  </span>
                </div>
              </div>
                           
            </div>
          </div>
        </div>

        {/* Nuestra Propuesta - Diseño Sofisticado */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full 
                          bg-[#434343]/5 dark:bg-[#e0e0e0]/5 mb-6">
              <Target className="w-8 h-8 text-[#434343]/70 dark:text-[#e0e0e0]/70" />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-[#434343] 
                         dark:text-[#f0f0f0] mb-6">
              Nuestra <span className="font-semibold">Propuesta</span>
            </h2>
            <p className="text-lg text-[#434343]/80 dark:text-[#e0e0e0]/80 leading-relaxed">
              Respuestas ágiles, concretas y eficaces para el exigente mundo empresarial actual
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: Shield,
                title: "Asesoramiento Preventivo",
                desc: "Orientación anticipada para evitar conflictos legales futuros"
              },
              {
                icon: BookOpen,
                title: "Especialización Integral",
                desc: "Conocimiento profundo en todas las áreas del derecho"
              },
              {
                icon: Handshake,
                title: "Relaciones Duraderas",
                desc: "Vínculos basados en confianza y resultados consistentes"
              }
            ].map((item, index) => (
              <div key={index} className="group bg-white dark:bg-[#2a2a2a] p-8 rounded-xl 
                                        border border-[#434343]/10 dark:border-[#e0e0e0]/10
                                        hover:border-[#434343]/30 dark:hover:border-[#e0e0e0]/30
                                        transition-all duration-300 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-lg bg-[#434343]/5 dark:bg-[#e0e0e0]/5 
                              flex items-center justify-center mb-6 group-hover:scale-110 
                              transition-transform duration-300">
                  <item.icon className="w-6 h-6 text-[#434343]/70 dark:text-[#e0e0e0]/70" />
                </div>
                <h3 className="text-xl font-serif font-semibold mb-4 text-[#434343] 
                             dark:text-[#f0e0e0]">
                  {item.title}
                </h3>
                <p className="text-[#434343]/70 dark:text-[#e0e0e0]/70 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
          
          {/* Cita Destacada */}
          <div className="relative">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.01] dark:opacity-[0.02]"></div>
            <div className="relative bg-gradient-to-r from-[#434343]/5 to-transparent 
                          dark:from-[#e0e0e0]/5 p-10 rounded-2xl border border-[#434343]/10 
                          dark:border-[#e0e0e0]/10">
              <div className="text-6xl text-[#434343]/10 dark:text-[#e0e0e0]/10 absolute 
                            top-4 left-6">"</div>
              <p className="text-xl italic text-[#434343]/90 dark:text-[#e0e0e0]/90 
                          text-center leading-relaxed max-w-3xl mx-auto relative z-10">
                Ofrecemos un equipo jurídico altamente especializado, dispuesto a intervenir 
                y brindar una mejor orientación y ejecución de los trabajos.
              </p>
              <div className="text-6xl text-[#434343]/10 dark:text-[#e0e0e0]/10 absolute 
                            bottom-4 right-6">"</div>
            </div>
          </div>
        </div>

        {/* Fundación del Estudio - Timeline Elegante */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full 
                          bg-[#434343]/5 dark:bg-[#e0e0e0]/5 mb-6">
              <Award className="w-8 h-8 text-[#434343]/70 dark:text-[#e0e0e0]/70" />
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-[#434343] 
                         dark:text-[#f0f0f0] mb-6">
              Estudio Jurídico Integral <br />
              <span className="font-semibold">SNS Abogados</span>
            </h2>
          </div>
          
          {/* Timeline */}
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                { 
                  year: "2020", 
                  title: "Fundación", 
                  desc: "Dres. Suárez Nelson y Simó fundan el estudio"
                },
                { 
                  year: "4+", 
                  title: "Trayectoria", 
                  desc: "Años de trabajo conjunto y crecimiento"
                },
                { 
                  year: "15+", 
                  title: "Experiencia", 
                  desc: "Años promedio por integrante"
                }
              ].map((item, index) => (
                <div key={index} className="text-center p-8 bg-white dark:bg-[#2a2a2a] 
                                          rounded-xl border border-[#434343]/10 
                                          dark:border-[#e0e0e0]/10">
                  <div className="text-5xl font-serif font-light text-[#434343] 
                                dark:text-[#f0f0f0] mb-3">
                    {item.year}
                  </div>
                  <h4 className="font-serif text-lg font-semibold mb-3 text-[#434343] 
                               dark:text-[#e0e0e0]">
                    {item.title}
                  </h4>
                  <p className="text-sm text-[#434343]/70 dark:text-[#e0e0e0]/70">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="space-y-6 text-lg text-[#434343]/90 dark:text-[#e0e0e0]/90 
                          leading-relaxed tracking-wide">
              <p className="text-justify">
                En febrero del año 2020, los Dres. Jorge Pablo Suárez Nelson y Agustín Federico Simó 
                se asocian para fundar el Estudio Jurídico Integral SNS Abogados, incorporándose 
                posteriormente el Ab. Leonardo Martín González López.
              </p>
              
              <p className="text-justify">
                Nos caracterizamos por el asesoramiento y atención personalizada, con especial 
                énfasis en la actividad preventiva para anticipar y solucionar posibles conflictos.
              </p>
              
              {/* Red de Colaboración */}
              <div className="mt-12 p-8 bg-gradient-to-r from-[#434343]/5 to-transparent 
                            dark:from-[#e0e0e0]/5 rounded-xl border border-[#434343]/10 
                            dark:border-[#e0e0e0]/10">
                <div className="flex items-start mb-6">
                  <Globe className="w-8 h-8 text-[#434343]/70 dark:text-[#e0e0e0]/70 mr-4 mt-1" />
                  <div>
                    <h3 className="font-serif text-xl font-semibold mb-3 text-[#434343] 
                                 dark:text-[#f0f0f0]">
                      Red Nacional de Colaboración
                    </h3>
                    <p className="text-[#434343]/80 dark:text-[#e0e0e0]/80">
                      Contamos con una extensa red de colaboradores y corresponsales en el interior 
                      de la Provincia de Salta y a nivel nacional, permitiendo un tratamiento integral 
                      de situaciones que trascienden el ámbito local.
                    </p>
                  </div>
                </div>
                <button className="mt-6 px-8 py-3.5 bg-[#434343] dark:bg-[#e0e0e0] 
                                 text-white dark:text-[#434343] font-medium 
                                 hover:opacity-90 transition-opacity flex items-center 
                                 justify-center rounded-lg group">
                  <span>Contactar para Consultas</span>
                  <ChevronRight className="ml-3 w-5 h-5 transition-transform 
                                         group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>

      <Servicios/>

      </main>

      {/* CTA Section Elegante */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#434343] via-[#434343]/95 to-transparent 
                      dark:from-[#2a2a2a] dark:via-[#2a2a2a]/95"></div>
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5 dark:opacity-10"></div>
        
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-serif font-light text-white 
                         dark:text-[#f0f0f0] mb-6">
              ¿Necesita Asesoría Legal Especializada?
            </h2>
            
            <div className="w-24 h-0.5 bg-white/60 dark:bg-[#e0e0e0]/60 mb-8"></div>
            
            <p className="text-lg text-white/90 dark:text-[#e0e0e0]/90 mb-10 max-w-xl 
                        leading-relaxed">
              Estamos aquí para ayudarlo en la defensa de sus intereses con profesionalismo, 
              dedicación y absoluta confidencialidad.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-white dark:bg-[#e0e0e0] 
                               text-[#434343] dark:text-[#2a2a2a] font-medium 
                               hover:opacity-90 transition-all hover:scale-[1.02]
                               flex items-center justify-center rounded-lg 
                               shadow-lg hover:shadow-xl min-w-[220px]">
                Solicitar Consulta 
                <ChevronRight className="ml-3 w-5 h-5" />
              </button>
              <button className="px-8 py-4 border-2 border-white/40 dark:border-[#e0e0e0]/40 
                               text-white dark:text-[#e0e0e0] 
                               hover:bg-white/10 dark:hover:bg-[#e0e0e0]/10 
                               transition-all hover:scale-[1.02] rounded-lg 
                               shadow-lg hover:shadow-xl min-w-[220px]">
                Conocer el Equipo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* <Footer /> */}
    </div>

  );
};

export default AboutUs;