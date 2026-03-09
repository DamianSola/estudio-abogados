import { 
  DollarSign, 
  Briefcase, 
  Home, 
  ShieldAlert, 
  Gavel, 
  Users, 
  HeartHandshake,
  TrendingDown , ChevronRight
} from 'lucide-react';

const servicios = [
  { 
    icon: <DollarSign />, 
    title: 'Cobranzas Extrajudiciales y Judiciales'
  },
  { 
    icon: <Briefcase />, 
    title: 'Derecho Laboral'
  },
  { 
    icon: <Home />, 
    title: 'Ejecuciones Prendarias e Hipotecarias'
  },
  { 
    icon: <ShieldAlert />, 
    title: 'Derecho del Seguro, Responsabilidad Civil, Daños y Perjuicios'
  },
  { 
    icon: <Gavel />, 
    title: 'Derecho Penal'
  },
  { 
    icon: <Users />, 
    title: 'Derecho de Familia'
  },
  { 
    icon: <HeartHandshake />, 
    title: 'Violencia Familiar'
  },
  { 
    icon: <TrendingDown />, 
    title: 'Derecho Comercial, Concursos y Quiebras'
  }
];
export default function Servicios() {
    return (
        <section className="py-20 bg-white dark:bg-[#2a2a2a]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-light mb-4">Áreas de Especialización</h2>
            <div className="w-20 h-0.5 bg-[#434343] dark:bg-[#e0e0e0] mx-auto"></div>
            <p className="mt-6 text-[#666] dark:text-[#a0a0a0] max-w-2xl mx-auto">
              Ofrecemos una amplia gama de servicios jurídicos con un equipo multidisciplinario de expertos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicios.map((servicio, index) => (
              <div 
                key={index} 
                className="group p-8 border border-[#e8e8e8] dark:border-[#404040] hover:border-[#434343] dark:hover:border-[#e0e0e0] transition-all duration-300 hover:shadow-lg"
              >
                <div className="w-12 h-12 bg-[#f5f5f5] dark:bg-[#404040] rounded-sm flex items-center justify-center mb-6 group-hover:bg-[#434343] dark:group-hover:bg-[#e0e0e0] transition-colors">
                  <div className="text-[#434343] dark:text-[#e0e0e0] group-hover:text-white dark:group-hover:text-[#2a2a2a]">
                    {servicio.icon}
                  </div>
                </div>
                <h3 className="text-xl font-serif font-semibold mb-3">{servicio.title}</h3>
                {/* <p className="text-[#666] dark:text-[#a0a0a0] mb-4">{servicio.desc}</p> */}
                <a href="#" className="inline-flex items-center text-sm font-medium group-hover:text-[#434343] dark:group-hover:text-[#e0e0e0]">
                  Más información <ChevronRight className="ml-1 w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>)
}