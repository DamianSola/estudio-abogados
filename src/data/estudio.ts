export const estudio = {
  nombre: "SNS Abogados",
  descripcion: "Estudio Jurídico Integral",
  direccion: "Avenida Bicentenario de la Batalla de Salta nº 492 1er piso",
  email: "estudiojuridico@snsabogados.com.ar",
  horario: "Lunes a Viernes de 08:00 a 12:00 y de 16:00 a 19:00",
  instagram: "snsabogados",
} as const;

export const telefonos = {
  suarez: {
    nombre: "Jorge Pablo Suárez Nelson",
    display: "+54 9 387 467-9815",
    tel: "+5493874679815",
  },
  gonzalez: {
    nombre: "Leonardo Martin González López",
    display: "+54 9 387 501-7140",
    tel: "+5493875017140",
  },
  simo: {
    nombre: "Agustín Federico Simó",
    display: "+54 9 387 554-5757",
    tel: "+5493875545757",
  },
} as const;

export const telefonosLista = [telefonos.suarez, telefonos.gonzalez, telefonos.simo];

export const navegacion = [
  { href: "/", label: "Inicio" },
  { href: "/Nosotros", label: "Nosotros" },
  { href: "/Asociados", label: "Asociados" },
] as const;

export function whatsappHref(tel: string) {
  const digits = tel.replace(/\D/g, "");
  const text = encodeURIComponent("Hola me comunico desde la web de SNS Abogados");
  return `https://wa.me/${digits}?text=${text}`;
}
