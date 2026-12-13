/**
 * Datos generales del restaurante.
 * Todo lo que está aquí es de ejemplo: el cliente puede editarlo sin tocar componentes.
 */
export const site = {
  name: 'Sazón',
  claim: 'Cocina peruana de casa',
  description:
    'Recetas de la abuela, pescado del día y fuego de verdad. Una mesa peruana para compartir en el corazón de Miraflores.',
  /** Número en formato internacional sin "+" ni espacios (wa.me/51XXXXXXXXX). */
  whatsapp: '51999999999',
  phoneDisplay: '+51 999 999 999',
  email: 'reservas@sazon.pe',
  address: 'Av. José Larco 123, Miraflores, Lima',
  mapEmbed: 'https://www.google.com/maps?q=Av.%20Jos%C3%A9%20Larco%20123%2C%20Miraflores%2C%20Lima&output=embed',
  hours: [
    { days: 'Martes a jueves', time: '12:00 – 22:30' },
    { days: 'Viernes y sábado', time: '12:00 – 23:30' },
    { days: 'Domingo', time: '12:00 – 18:00' },
    { days: 'Lunes', time: 'Cerrado' },
  ],
  /** Horario de reservas aceptado por el formulario (HH:MM, 24 h). */
  reservations: { open: '12:00', close: '22:30', maxPeople: 20 },
  socials: [
    { id: 'instagram', label: 'Instagram', href: 'https://instagram.com/' },
    { id: 'facebook', label: 'Facebook', href: 'https://facebook.com/' },
    { id: 'tiktok', label: 'TikTok', href: 'https://tiktok.com/' },
  ] as const,
  nav: [
    { label: 'Carta', href: '#carta' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Reservas', href: '#reservas' },
    { label: 'Contacto', href: '#contacto' },
  ],
}

export const about = {
  kicker: 'Nosotros',
  title: 'Una cocina que huele a domingo en familia.',
  paragraphs: [
    'Sazón nació en 2013 en una cocina pequeña de Surquillo, con una olla de ají de gallina y la receta de la abuela Rosa. Hoy seguimos cocinando igual: pescado que llega cada mañana del terminal de Chorrillos, ajíes que molemos nosotros y una parrilla que no se apaga.',
    'Somos un equipo de 24 personas que cree que la comida peruana se disfruta mejor al centro de la mesa, compartiendo y conversando.',
  ],
  image: { id: 'local-1', alt: 'Interior cálido de restaurante con mesas y sillas de madera y lámparas colgantes' },
  stats: [
    { value: 12, suffix: '', label: 'años cocinando', decimals: 0 },
    { value: 85, suffix: ' mil+', label: 'platos servidos', decimals: 0 },
    { value: 4.8, suffix: '/5', label: 'valoración en Google', decimals: 1 },
  ],
}

/** Combo de la sección sticky "Para la mesa". */
export const tableCombo = {
  kicker: 'Pedido para la mesa',
  title: 'Para compartir',
  description: 'Seis platos de la casa al centro, servidos en nuestra bandeja de madera. Ideal para 4 a 6 personas.',
  price: 189,
  bigWord: 'LA MESA',
}
