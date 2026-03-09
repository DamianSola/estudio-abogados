import { FaPhone, FaEnvelope, FaInstagram, FaLinkedin, FaBriefcase, FaGraduationCap } from 'react-icons/fa';
import { ChevronRight } from 'lucide-react';
import Leo from "../../public/sns_image.leo.jpg";
import Simo from "../../public/sns_image.simo.jpg";
import bollito from "../../public/sns_image.bollito.jpg";
import Image from 'next/image';
import NavBar from '@/src/Components/navBar';

interface CardAsociadoProps {
  data: {
    name: string;
    field: string;
    image: string;
    phone: string;
    email: string[];
    instagram?: string;
    formation: string;
    experience: string;
  };
}

const AsociadosSection = () => {
  const asociados = [
    {
      name: "Dr. Agustín Federico Simó",
      field: "Socio Fundador",
      image: 'simo',
      phone: "+5493871234567",
      email: ["agustin.simo@snsabogados.com"],
      instagram: "snsabogados",
      formation: "Abogado egresado de la Universidad Nacional de Salta. Especialista en Derecho Laboral y Comercial. Mediador certificado por el Ministerio de Justicia.",
      experience: "Más de 15 años de experiencia en litigios laborales y asesoramiento empresarial. Ha participado en más de 500 juicios laborales y es consultor habitual de importantes empresas de la región."
    },
    {
      name: "Dr. Jorge Pablo Suárez Nelson",
      field: "Socio Fundador",
      image: 'bollito',
      phone: "+5493877654321",
      email: ["jorge.suarez@snsabogados.com"],
      instagram: "snsabogados",
      formation: "Abogado por la Universidad Católica de Salta. Especialista en Derecho Civil y de Familia. Posgrado en Derecho Procesal.",
      experience: "15 años de trayectoria en derecho de familia y sucesiones. Amplia experiencia en mediaciones familiares y resolución alternativa de conflictos."
    },
    {
      name: "Ab. Leonardo Martín González López",
      field: "Socio",
      image: 'leo',
      phone: "+5493879876543",
      email: ["leonardo.gonzalez@snsabogados.com"],
      instagram: "snsabogados",
      formation: "Abogado por la Universidad Nacional de Salta. Especialista en Derecho Penal y Violencia Familiar.",
      experience: "10 años de experiencia en derecho penal, con enfoque en defensa técnica y representación de víctimas. Ha actuado en importantes causas judiciales de la provincia."
    }
  ];

  return (
       
    <section className="py-24 md:py-32 bg-white dark:bg-[#0a0a0a] relative overflow-hidden">
      {/* Elementos decorativos sutiles */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02] dark:opacity-[0.03]"></div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#434343]/20 to-transparent 
                    dark:via-[#e0e0e0]/20"></div>
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado de sección */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full 
                        bg-[#434343]/5 dark:bg-[#e0e0e0]/5 mb-6">
            <FaBriefcase className="w-8 h-8 text-[#434343]/70 dark:text-[#e0e0e0]/70" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light text-[#434343] 
                       dark:text-[#f0f0f0] mb-6">
            Nuestros <span className="font-semibold">Asociados</span>
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-[#434343]/30 to-transparent 
                        dark:from-[#e0e0e0]/30 mx-auto mb-6"></div>
        </div>

        {/* Grid de Cards - Asociados */}
        <div className="grid lg:grid-cols-3 gap-8 md:gap-10">
          {asociados.map((asociado, index) => (
            <CardAsociado key={index} data={asociado} />
          ))}
        </div>

      </div>
    </section>
  );
};

// Componente CardAsociado individual
const CardAsociado = ({ data }: CardAsociadoProps) => {
  const { name, field, image, phone, email, formation, instagram, experience } = data;
  
  const imagePath = image === 'simo' ? Simo : image === 'bollito' ? bollito : Leo;

  return (
    <div className="group bg-white dark:bg-[#1a1a1a] rounded-2xl 
                  border border-[#434343]/10 dark:border-[#e0e0e0]/10
                  hover:border-[#434343]/30 dark:hover:border-[#e0e0e0]/30
                  transition-all duration-500 hover:-translate-y-2
                  hover:shadow-2xl dark:hover:shadow-2xl dark:hover:shadow-black/30
                  overflow-hidden flex flex-col h-full">
      
      {/* Cabecera con imagen */}
      <div className="relative h-[300px] overflow-hidden bg-[#f8f8f8] dark:bg-[#0f0f0f]">
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent 
                      opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
        <Image 
          src={imagePath} 
          alt={name}
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
      </div>

      {/* Contenido de la card */}
      <div className="p-8 flex flex-col flex-grow">
        {/* Nombre y cargo */}
        <div className="mb-6">
          <h3 className="text-2xl font-serif font-semibold text-[#434343] dark:text-[#f0f0f0] 
                       mb-3 leading-tight">
            {name}
          </h3>
          <div className="w-12 h-0.5 bg-gradient-to-r from-[#434343]/40 to-transparent 
                        dark:from-[#e0e0e0]/40"></div>
        </div>

        {/* Formación */}
        {formation && (
          <div className="mb-5">
            <div className="flex items-center mb-3">
              <FaGraduationCap className="w-4 h-4 text-[#434343]/50 dark:text-[#e0e0e0]/50 mr-2" />
              <span className="text-xs font-medium tracking-wider uppercase text-[#434343]/60 
                             dark:text-[#e0e0e0]/60">
                Formación
              </span>
            </div>
            <p className="text-sm text-[#434343]/80 dark:text-[#e0e0e0]/80 leading-relaxed">
              {formation}
            </p>
          </div>
        )}

        {/* Experiencia */}
        <div className="mb-8 flex-grow">
          <div className="flex items-center mb-3">
            <FaBriefcase className="w-4 h-4 text-[#434343]/50 dark:text-[#e0e0e0]/50 mr-2" />
            <span className="text-xs font-medium tracking-wider uppercase text-[#434343]/60 
                           dark:text-[#e0e0e0]/60">
              Experiencia
            </span>
          </div>
          <p className="text-sm text-[#434343]/80 dark:text-[#e0e0e0]/80 leading-relaxed line-clamp-3">
            {experience}
          </p>
        </div>

        {/* Separador */}
        <div className="border-t border-[#434343]/10 dark:border-[#e0e0e0]/10 my-6"></div>

        {/* Contacto */}
        <div className="space-y-3">
          {/* Email */}
          {email && email.map((e, i) => (
            <div key={i} className="flex items-center text-sm group/contact">
              <div className="w-8 h-8 rounded-full bg-[#434343]/5 dark:bg-[#e0e0e0]/5 
                            flex items-center justify-center mr-3 group-hover/contact:bg-[#434343]/10 
                            dark:group-hover/contact:bg-[#e0e0e0]/10 transition-colors">
                <FaEnvelope className="w-3.5 h-3.5 text-[#434343]/70 dark:text-[#e0e0e0]/70" />
              </div>
              <a 
                href={`mailto:${e}`} 
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#434343]/80 dark:text-[#e0e0e0]/80 hover:text-[#434343] 
                         dark:hover:text-[#e0e0e0] transition-colors border-b border-transparent 
                         hover:border-[#434343]/30 dark:hover:border-[#e0e0e0]/30 pb-0.5">
                {e}
              </a>
            </div>
          ))}

          {/* Teléfono */}
          <div className="flex items-center text-sm group/contact">
            <div className="w-8 h-8 rounded-full bg-[#434343]/5 dark:bg-[#e0e0e0]/5 
                          flex items-center justify-center mr-3 group-hover/contact:bg-[#434343]/10 
                          dark:group-hover/contact:bg-[#e0e0e0]/10 transition-colors">
              <FaPhone className="w-3.5 h-3.5 text-[#434343]/70 dark:text-[#e0e0e0]/70" />
            </div>
            <a 
              href={`https://wa.me/${phone}?text=Hola%20me%20comunico%20desde%20la%20web%20de%20SNS%20Abogados`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#434343]/80 dark:text-[#e0e0e0]/80 hover:text-[#434343] 
                       dark:hover:text-[#e0e0e0] transition-colors border-b border-transparent 
                       hover:border-[#434343]/30 dark:hover:border-[#e0e0e0]/30 pb-0.5">
              {phone}
            </a>
          </div>

          {/* Instagram */}
          {instagram && (
            <div className="flex items-center text-sm group/contact">
              <div className="w-8 h-8 rounded-full bg-[#434343]/5 dark:bg-[#e0e0e0]/5 
                            flex items-center justify-center mr-3 group-hover/contact:bg-[#434343]/10 
                            dark:group-hover/contact:bg-[#e0e0e0]/10 transition-colors">
                <FaInstagram className="w-3.5 h-3.5 text-[#434343]/70 dark:text-[#e0e0e0]/70" />
              </div>
              <a 
                href={`https://www.instagram.com/${instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#434343]/80 dark:text-[#e0e0e0]/80 hover:text-[#434343] 
                       dark:hover:text-[#e0e0e0] transition-colors border-b border-transparent 
                       hover:border-[#434343]/30 dark:hover:border-[#e0e0e0]/30 pb-0.5">
                @{instagram}
              </a>
            </div>
          )}
        </div>

        {/* Botón de contacto directo */}
        <button className="mt-8 w-full px-6 py-3 bg-[#434343] dark:bg-[#e0e0e0] 
                         text-white dark:text-[#434343] font-medium 
                         hover:opacity-90 transition-all duration-300 
                         rounded-lg flex items-center justify-center group/btn
                         text-sm tracking-wide">
          <span>Contactar</span>
          <ChevronRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
        </button>
      </div>
    </div>
  );
};

export default AsociadosSection;