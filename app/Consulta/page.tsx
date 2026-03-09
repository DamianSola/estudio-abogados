'use client';

import emailjs from 'emailjs-com';
import { useState } from 'react';
import Image from 'next/image';
import { Send, User, Mail, MessageSquare,LocateIcon, CheckCircle, AlertCircle, MapPin, Phone } from 'lucide-react';
import NavBar from '@/src/Components/navBar';
import imageLaw from '../../public/imagen-law.jpg';


const ContactForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Reset status when user starts typing again
    if (submitStatus !== 'idle') setSubmitStatus('idle');
  };

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      console.log(formData);
      const result = await emailjs.send(
        "service_ydywbmc",
        "template_tn3k20u",
        {
          name: formData.fullName,
          email: formData.email,
          message: formData.message,
        },
        "gGFBmOsDaiyCxpD0g"
      );
      
      setSubmitStatus('success');
      setFormData({
        fullName: '',
        email: '',
        message: '',
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000);
      
    } catch (error) {
      console.error('Error enviando el correo:', error);
      setSubmitStatus('error');
      
      // Reset error message after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000);
      
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] md:min-h-[55vh] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={imageLaw}
            alt="Consulta legal - Asesoramiento profesional"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#434343]/85 via-[#434343]/70 to-[#434343]/50
                        dark:from-[#1a1a1a]/90 dark:via-[#2a2a2a]/80 dark:to-transparent"></div>
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03]"></div>
        </div>
        
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-3xl py-16 md:py-24">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full 
                          bg-white/10 dark:bg-[#e0e0e0]/10 mb-6 backdrop-blur-sm">
              <MessageSquare className="w-8 h-8 text-white dark:text-[#e0e0e0]" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-white 
                         dark:text-[#f0f0f0] mb-6 leading-tight">
              Consulta <span className="font-semibold">Legal</span>
            </h1>
            <div className="w-24 h-0.5 bg-gradient-to-r from-white/60 to-transparent 
                          dark:from-[#e0e0e0]/60 mb-6"></div>
            <p className="text-lg md:text-xl text-white/90 dark:text-[#e0e0e0]/90 max-w-2xl leading-relaxed">
              Complete el formulario y nos comunicaremos a la brevedad para brindarle 
              el asesoramiento que necesita.
            </p>
          </div>
        </div>
      </section>

      {/* Formulario */}
    <section className="relative bg-white dark:bg-[#0a0a0a] py-16 md:py-24 overflow-hidden -mt-8">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02] dark:opacity-[0.03]"></div>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#434343]/20 to-transparent 
                    dark:via-[#e0e0e0]/20"></div>
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 bg-white dark:bg-[#1a1a1a] 
                        rounded-2xl border border-[#434343]/10 dark:border-[#e0e0e0]/10 
                        p-8 md:p-10 lg:p-12 shadow-xl">
            
            {/* Columna izquierda - Información de contacto */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-serif font-semibold text-[#434343] 
                             dark:text-[#f0f0f0] mb-4">
                  Asesoramiento Personalizado
                </h3>
                <div className="w-16 h-0.5 bg-gradient-to-r from-[#434343]/40 to-transparent 
                              dark:from-[#e0e0e0]/40 mb-6"></div>
                <p className="text-[#434343]/80 dark:text-[#e0e0e0]/80 leading-relaxed">
                  Nuestro equipo de especialistas está listo para atender su consulta 
                  con la confidencialidad y profesionalismo que nos caracteriza.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-[#434343]/5 dark:bg-[#e0e0e0]/5 
                                flex items-center justify-center">
                    <User className="w-5 h-5 text-[#434343]/70 dark:text-[#e0e0e0]/70" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-[#434343]/60 dark:text-[#e0e0e0]/60">
                        Horario de atención
                    </p>
                    <p className="text-[#434343] dark:text-[#e0e0e0] font-medium">
                     Lunes a Viernes de 08:00 a 12:00 y de 16:00 a 19:00
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-[#434343]/5 dark:bg-[#e0e0e0]/5 
                                flex items-center justify-center">
                    <LocateIcon className="w-5 h-5 text-[#434343]/70 dark:text-[#e0e0e0]/70" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-[#434343]/60 dark:text-[#e0e0e0]/60">
                      Dirección
                    </p>
                    <p className="text-[#434343] dark:text-[#e0e0e0] font-medium">
                      Avenida Bicentenario de la Batalla de Salta nº 492 1er piso
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-[#434343]/5 dark:bg-[#e0e0e0]/5 
                                flex items-center justify-center">
                    <Phone className="w-5 h-5 text-[#434343]/70 dark:text-[#e0e0e0]/70" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-[#434343]/60 dark:text-[#e0e0e0]/60">
                      Teléfonos
                    </p>
                    <div className="text-[#434343] dark:text-[#e0e0e0] font-medium space-y-1">
                      <p><a href="tel:+5493874679815" className="hover:underline">Jorge Pablo Suárez Nelson</a> +54 9 3874679815</p>
                      <p><a href="tel:+5493875017140" className="hover:underline">Leonardo Martin González López</a> +54 9 3875-017-140</p>
                      <p><a href="tel:+5493875545757" className="hover:underline">Agustín Federico Simó</a> +54 9 3875-545-757</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-[#434343]/5 dark:bg-[#e0e0e0]/5 
                                flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#434343]/70 dark:text-[#e0e0e0]/70" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-[#434343]/60 dark:text-[#e0e0e0]/60">
                      Email
                    </p>
                    <p className="text-[#434343] dark:text-[#e0e0e0] font-medium">
                      <a href="mailto:estudiojuridico@snsabogados.com.ar" className="hover:underline">estudiojuridico@snsabogados.com.ar</a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Elemento decorativo */}
              <div className="hidden md:block">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#434343]/5 to-transparent 
                                dark:from-[#e0e0e0]/5 rounded-2xl"></div>
                  <div className="relative p-6 border border-[#434343]/10 dark:border-[#e0e0e0]/10 
                                rounded-2xl">
                    <p className="italic text-sm text-[#434343]/70 dark:text-[#e0e0e0]/70">
                      "La primera consulta es una oportunidad para conocernos y 
                      evaluar cómo podemos ayudarlo en su caso particular."
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Columna derecha - Formulario */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Campo Nombre */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-[#434343] 
                                  dark:text-[#e0e0e0] tracking-wide">
                    Nombre Completo
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-[#434343]/40 dark:text-[#e0e0e0]/40" />
                    </div>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-[#f8f8f8] dark:bg-[#0f0f0f]
                               border border-[#434343]/20 dark:border-[#e0e0e0]/20
                               text-[#434343] dark:text-[#e0e0e0]
                               placeholder:text-[#434343]/40 dark:placeholder:text-[#e0e0e0]/40
                               rounded-xl focus:outline-none focus:border-[#434343]/50 
                               dark:focus:border-[#e0e0e0]/50 focus:ring-1 
                               focus:ring-[#434343]/30 dark:focus:ring-[#e0e0e0]/30
                               transition-all duration-200"
                      placeholder="Ej. Juan Pérez"
                      required
                    />
                  </div>
                </div>

                {/* Campo Email */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-[#434343] 
                                  dark:text-[#e0e0e0] tracking-wide">
                    Correo Electrónico
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-[#434343]/40 dark:text-[#e0e0e0]/40" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-[#f8f8f8] dark:bg-[#0f0f0f]
                               border border-[#434343]/20 dark:border-[#e0e0e0]/20
                               text-[#434343] dark:text-[#e0e0e0]
                               placeholder:text-[#434343]/40 dark:placeholder:text-[#e0e0e0]/40
                               rounded-xl focus:outline-none focus:border-[#434343]/50 
                               dark:focus:border-[#e0e0e0]/50 focus:ring-1 
                               focus:ring-[#434343]/30 dark:focus:ring-[#e0e0e0]/30
                               transition-all duration-200"
                      placeholder="ejemplo@correo.com"
                      required
                    />
                  </div>
                </div>

                {/* Campo Mensaje */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-[#434343] 
                                  dark:text-[#e0e0e0] tracking-wide">
                    Consulta
                  </label>
                  <div className="relative">
                    <div className="absolute top-3 left-3 pointer-events-none">
                      <MessageSquare className="h-5 w-5 text-[#434343]/40 dark:text-[#e0e0e0]/40" />
                    </div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full pl-10 pr-4 py-3 bg-[#f8f8f8] dark:bg-[#0f0f0f]
                               border border-[#434343]/20 dark:border-[#e0e0e0]/20
                               text-[#434343] dark:text-[#e0e0e0]
                               placeholder:text-[#434343]/40 dark:placeholder:text-[#e0e0e0]/40
                               rounded-xl focus:outline-none focus:border-[#434343]/50 
                               dark:focus:border-[#e0e0e0]/50 focus:ring-1 
                               focus:ring-[#434343]/30 dark:focus:ring-[#e0e0e0]/30
                               transition-all duration-200 resize-none"
                      placeholder="Describa brevemente su consulta legal..."
                      required
                    />
                  </div>
                </div>

                {/* Mensajes de estado */}
                {submitStatus === 'success' && (
                  <div className="flex items-center p-4 bg-green-50 dark:bg-green-900/20 
                                border border-green-200 dark:border-green-800 rounded-xl">
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 mr-3" />
                    <p className="text-sm text-green-700 dark:text-green-300">
                      ¡Consulta enviada con éxito! Nos comunicaremos a la brevedad.
                    </p>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="flex items-center p-4 bg-red-50 dark:bg-red-900/20 
                                border border-red-200 dark:border-red-800 rounded-xl">
                    <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mr-3" />
                    <p className="text-sm text-red-700 dark:text-red-300">
                      Hubo un problema al enviar su consulta. Por favor, intente nuevamente.
                    </p>
                  </div>
                )}

                {/* Botón de envío */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-[#434343] dark:bg-[#e0e0e0]
                           text-white dark:text-[#434343] font-medium
                           hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed
                           transition-all duration-300 rounded-xl
                           flex items-center justify-center group
                           shadow-lg hover:shadow-xl"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white dark:border-[#434343] 
                                    border-t-transparent rounded-full animate-spin mr-3"></div>
                      Enviando...
                    </>
                  ) : (
                    <>
                      <span>Enviar Consulta</span>
                      <Send className="ml-3 w-5 h-5 transition-transform 
                                     group-hover:translate-x-1" />
                    </>
                  )}
                </button>

                <p className="text-xs text-center text-[#434343]/60 dark:text-[#e0e0e0]/60 mt-4">
                  Sus datos serán tratados con absoluta confidencialidad.
                  Al enviar este formulario acepta nuestra política de privacidad.
                </p>
              </form>
            </div>
          </div>

          {/* Badge de confidencialidad */}
          {/* <div className="mt-12 text-center">
            <div className="inline-flex items-center px-6 py-3 bg-[#434343]/5 dark:bg-[#e0e0e0]/5 
                          rounded-full border border-[#434343]/10 dark:border-[#e0e0e0]/10">
              <span className="text-sm text-[#434343]/70 dark:text-[#e0e0e0]/70">
                ⚖️ Consulta legal asegurada por secreto profesional
              </span>
            </div>
          </div> */}
        </div>
      </div>
    </section>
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
                  <MapPin className="w-6 h-6 text-white dark:text-[#434343]" />
                </div>
                <h3 className="font-serif font-semibold mb-2">Oficina</h3>
                <p className="text-[#666] dark:text-[#a0a0a0]">Avenida Bicentenario de la Batalla de Salta nº 492 1er piso</p>
              </div>

              <div className="text-center p-6">
                <div className="w-12 h-12 bg-[#434343] dark:bg-[#e0e0e0] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-white dark:text-[#434343]" />
                </div>
                <h3 className="font-serif font-semibold mb-2">Email</h3>
                <p className="text-[#666] dark:text-[#a0a0a0]">
                  <a href="mailto:estudiojuridico@snsabogados.com.ar" className="hover:underline">estudiojuridico@snsabogados.com.ar</a>
                </p>
              </div>

              <div className="text-center p-6">
                <div className="w-12 h-12 bg-[#434343] dark:bg-[#e0e0e0] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-white dark:text-[#434343]" />
                </div>
                <h3 className="font-serif font-semibold mb-2">Teléfonos</h3>
                <div className="text-[#666] dark:text-[#a0a0a0] space-y-2 text-sm">
                  <p>Jorge Pablo Suárez Nelson<br /><a href="tel:+5493874679815" className="hover:underline">+54 9 387 467-9815</a></p>
                  <p>Leonardo Martin González López<br /><a href="tel:+5493875017140" className="hover:underline">+54 9 3875-017-140</a></p>
                  <p>Agustín Federico Simó<br /><a href="tel:+5493875545757" className="hover:underline">+54 9 3875-545-757</a></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactForm;