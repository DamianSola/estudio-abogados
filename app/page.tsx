'use client'

import { Menu, X, Phone, Mail, MapPin, ChevronRight } from 'lucide-react';
import Servicios from "@/src/Components/Servicios";
import { useRouter } from 'next/navigation';
import NavBar from '@/src/Components/navBar';


export default function EstudioJuridicoLanding() {

    const router = useRouter();


  return (

    <div className=" min-h-screen bg-[#fafafa] dark:bg-[#1a1a1a] text-[#434343] dark:text-[#e0e0e0] transition-colors duration-300">
      
      {/* Hero Section */}
    <section className="relative min-h-[90vh] overflow-hidden">
  <div className="absolute inset-0">
    <div className="absolute inset-0 bg-[url('/hero.jpg')] 
                   bg-cover bg-center bg-no-repeat"></div>
    
    <div className="absolute inset-0 
                   bg-gradient-to-r from-[#434343]/60 via-[#434343]/40 to-transparent
                   dark:from-[#2a2a2a]/70 dark:via-[#2a2a2a]/50 dark:to-transparent"></div>
    
    <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5"></div>
  </div>
  
  {/* Contenedor principal con flex para alinear al fondo */}
  <div className="relative h-full min-h-[90vh] flex flex-col">
    {/* Espacio que empuja los botones hacia abajo */}
    <div className="flex-grow"></div>
    
    {/* Botones en la esquina inferior izquierda */}
    <div className="px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 md:pb-16">
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
        <button className="px-8 py-4 bg-white dark:bg-[#e0e0e0] 
                         text-[#434343] dark:text-[#2a2a2a] font-medium 
                         hover:opacity-90 transition-all hover:scale-[1.02]
                         flex items-center justify-center rounded-lg
                         shadow-lg hover:shadow-xl
                         min-w-[200px] sm:min-w-[220px]
                         backdrop-blur-sm"
                         onClick={() => router.push('/Consulta')}>
          Solicitar Consulta 
          <ChevronRight className="ml-2 w-5 h-5" />
        </button>
        <button className="px-8 py-4 border-2 border-white/40 dark:border-[#e0e0e0]/40 
                         text-white dark:text-[#e0e0e0] 
                         hover:bg-white/10 dark:hover:bg-[#e0e0e0]/10 
                         transition-all hover:scale-[1.02] rounded-lg
                         shadow-lg hover:shadow-xl
                         min-w-[200px] sm:min-w-[220px]
                         backdrop-blur-sm">
          Conocer el Equipo
        </button>
      </div>
    </div>
  </div>
</section>
  
  <Servicios />

      {/* Contacto */}
      <section className="py-20 bg-[#f5f5f5] dark:bg-[#1f1f1f]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-light mb-4">Contacto</h2>
              <p className="text-[#666] dark:text-[#a0a0a0]">
                Estamos aquí para ayudarle en sus necesidades legales
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="w-12 h-12 bg-[#434343] dark:bg-[#e0e0e0] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-white dark:text-[#434343]" />
                </div>
                <h3 className="font-serif font-semibold mb-2">Teléfono</h3>
                <p className="text-[#666] dark:text-[#a0a0a0]">+1 (555) 123-4567</p>
              </div>

              <div className="text-center p-6">
                <div className="w-12 h-12 bg-[#434343] dark:bg-[#e0e0e0] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-white dark:text-[#434343]" />
                </div>
                <h3 className="font-serif font-semibold mb-2">Email</h3>
                <p className="text-[#666] dark:text-[#a0a0a0]">contacto@estudiojuridico.com</p>
              </div>

              <div className="text-center p-6">
                <div className="w-12 h-12 bg-[#434343] dark:bg-[#e0e0e0] rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-white dark:text-[#434343]" />
                </div>
                <h3 className="font-serif font-semibold mb-2">Oficina</h3>
                <p className="text-[#666] dark:text-[#a0a0a0]">Av. Principal 123, Ciudad</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>   
  );
}