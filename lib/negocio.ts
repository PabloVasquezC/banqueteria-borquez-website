/**
 * Todo lo que cambia del negocio vive en este archivo.
 *
 * Los datos salen de lo que Banquetería Borquez publica en su Instagram
 * (@banqueteriaborquez) y en su página de coneventos.cl, revisados entre el
 * 27-12-2026 y el 01-01-2027. El negocio todavía no los confirma: mientras
 * `esMuestra` sea true, la página lo avisa y pide a los buscadores que no
 * la indexen.
 */
export const esMuestra = true

export const negocio = {
  nombre: "Banquetería Borquez",
  /** Aquí llegan las cotizaciones. Solo números, con código de país. */
  whatsapp: "56934599170",
  telefono: "+56 9 3459 9170",
  /** Segunda vía para recibir cotizaciones. */
  correo: "gestion@borquezbanqueteria.cl",
  instagram: "banqueteriaborquez",
  direccion: "Ruta K-620 km 3, Camino Viejo a Maule, Unihue, Maule",
  mapa: "https://www.google.com/maps/search/?api=1&query=Parque%20Oh%2C%20Ruta%20K-620%2C%20Unihue%2C%20Maule",
}

export type Foto = { src: string; alt: string; width: number; height: number }

const foto = (nombre: string, width: number, height: number, alt: string): Foto => ({
  src: `/fotos/${nombre}.webp`,
  width,
  height,
  alt,
})

export const fotos = {
  portada: foto("salon-lamparas", 2200, 1467, "Salón montado para una cena, con decenas de lámparas encendidas sobre las mesas"),
  salonMesas: foto("salon-mesas", 1800, 1200, "Mesa de madera con flores y copas bajo un cielo de luces"),
  mesaLarga: foto("mesa-larga", 1800, 1200, "Mesa larga con flores rosadas y puestos servidos"),
  muroFlores: foto("muro-flores", 1800, 1200, "Muro de flores y follaje con lámparas de cuentas"),
  invitados: foto("invitados-noche", 1800, 1050, "Invitados conversando en el jardín al anochecer, frente al salón iluminado"),
  jardin: foto("jardin", 1800, 1200, "Jardín de Parque Oh con el salón al fondo"),
  ceremonia: foto("ceremonia-arco", 1800, 1200, "Arco de madera con luces y flores para una ceremonia en el bosque"),
  bienvenida: foto("bienvenida", 1200, 1800, "Espejo de bienvenida con flores entre los árboles"),
  sendero: foto("sendero", 1200, 1800, "Sendero entre árboles altos que lleva al lugar del evento"),
  mimbre: foto("rincon-mimbre", 1200, 1619, "Rincón para fotos con sillas de mimbre y plumas de pampa"),
  lampara: foto("lampara-cristal", 1200, 1800, "Lámpara de cristal vista desde abajo"),
  mesaCentro: foto("mesa-centro", 1200, 1800, "Mesa servida con un centro alto de flores y el jardín detrás"),
  mesaAlta: foto("mesa-alta", 1200, 1800, "Centro de mesa alto con hojas verdes y flores rojas"),
  torta: foto("torta", 1200, 1800, "Torta blanca decorada con flores"),
  cervezas: foto("cervezas", 1400, 1241, "Balde con hielo y cervezas en el jardín"),
  ramo: foto("ramo", 1400, 1400, "Arreglo de hortensias y crisantemos con luces detrás"),
  copas: foto("mesa-copas", 1200, 1800, "Copas rosadas y flores sobre una mesa junto al ventanal"),
  rosas: foto("rosas", 1200, 1759, "Rosas en botellas de vidrio color ámbar"),
  sillas: foto("salon-sillas", 1200, 1800, "Mesas de madera y sillas cruzadas frente al muro de flores"),
}

export type TipoEvento = {
  id: string
  nombre: string
  detalle: string
  boton: string
  foto: Foto
}

export const tiposEvento: TipoEvento[] = [
  {
    id: "matrimonio",
    nombre: "Matrimonios",
    detalle: "Ceremonia al aire libre, cóctel, cena y fiesta en un mismo lugar. El montaje y la decoración se preparan según lo que quieran los novios.",
    boton: "Cotizar un matrimonio",
    foto: fotos.ceremonia,
  },
  {
    id: "celebración familiar",
    nombre: "Cumpleaños y bautizos",
    detalle: "Una mesa larga para toda la familia, con áreas verdes alrededor y la decoración que elijas. También aniversarios y fiestas de quince.",
    boton: "Cotizar una celebración",
    foto: fotos.mesaLarga,
  },
  {
    id: "gala o licenciatura",
    nombre: "Galas y licenciaturas",
    detalle: "Cena, pista de baile y espacio para las fotos del curso y sus familias. Para octavo básico, cuarto medio y titulaciones.",
    boton: "Cotizar una gala",
    foto: fotos.salonMesas,
  },
  {
    id: "evento de empresa",
    nombre: "Empresas",
    detalle: "Almuerzos de gran formato, seminarios, capacitaciones, aniversarios y premiaciones, con coffee break, desayuno, almuerzo o cena.",
    boton: "Cotizar un evento de empresa",
    foto: fotos.invitados,
  },
]

export const servicios = [
  { nombre: "Banquetería", detalle: "Cóctel, cena y bar, servidos a la mesa" },
  { nombre: "Decoración", detalle: "Flores, centros de mesa y montaje" },
  { nombre: "Ambientación", detalle: "Rincones para fotos y espacios de estar" },
  { nombre: "Iluminación", detalle: "Lámparas, guirnaldas y cielo de luces" },
  { nombre: "Amplificación", detalle: "Sonido para la ceremonia y la fiesta" },
  { nombre: "Fotografía", detalle: "Registro de tu evento" },
]

export const testimonios = [
  {
    texto: "Hicieron que nuestra noche fuera más que perfecta, no dejaron ningún detalle al azar e incluso hicieron muchísimo más de lo que esperábamos.",
    autor: "Rosario C.",
    rol: "Novia, Parque Oh",
  },
  {
    texto: "El servicio era de primera calidad, 1000 de 10. Vale cien por ciento la pena, es espectacular, con una decoración maravillosa y comida exquisita, y muy preocupados y atentos.",
    autor: "Katherine H.",
    rol: "Novia, Parque Oh",
  },
]

export const galeria: Foto[] = [
  fotos.muroFlores,
  fotos.mesaCentro,
  fotos.copas,
  fotos.bienvenida,
  fotos.ramo,
  fotos.sillas,
  fotos.mimbre,
  fotos.cervezas,
  fotos.rosas,
  fotos.mesaAlta,
  fotos.lampara,
  fotos.torta,
]
