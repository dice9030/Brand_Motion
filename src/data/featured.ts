/** Platos destacados (bloques alternos) y platos de la bandeja "Para la mesa". */
export interface FeaturedDish {
  id: string
  name: string
  label: string
  description: string
  price: number
  image: string
  alt: string
  /** Franja superior e inferior. Ambas oscuras para texto blanco con contraste AA. */
  bands: [string, string]
}

export const featured: FeaturedDish[] = [
  {
    id: 'ceviche',
    name: 'CEVICHE',
    label: 'El favorito de la casa',
    description:
      'Corvina del día cortada al momento, leche de tigre con limón de Chulucanas, ají limo, choclo y camote glaseado.',
    price: 42,
    image: 'dish-ceviche',
    alt: 'Ceviche peruano de pescado con calamares fritos y choclo en un plato azul',
    bands: ['#14122B', '#C2410C'],
  },
  {
    id: 'lomo',
    name: 'LOMO SALTADO',
    label: 'Fuego alto',
    description:
      'Lomo fino al wok con cebolla, tomate, ají amarillo y un golpe de sillao y pisco. Con papas fritas y arroz graneado.',
    price: 48,
    image: 'dish-lomo',
    alt: 'Lomo saltado con papas fritas y arroz sobre un plato blanco',
    bands: ['#7F1D1D', '#14122B'],
  },
  {
    id: 'aji',
    name: 'AJÍ DE GALLINA',
    label: 'Receta de la abuela',
    description: 'Crema de ají amarillo, pan y pecanas con gallina deshilachada, papa amarilla, huevo y aceituna de botija.',
    price: 38,
    image: 'dish-aji',
    alt: 'Ají de gallina',
    bands: ['#3B2416', '#A16207'],
  },
  {
    id: 'pollo',
    name: 'POLLO A LA BRASA',
    label: 'De la leña',
    description: 'Pollo macerado en especias y chicha de jora, dorado a la leña, con papas fritas, ensalada fresca y cremas de la casa.',
    price: 39,
    image: 'dish-pollo',
    alt: 'Cuarto de pollo a la brasa dorado con papas fritas y ensalada',
    bands: ['#14532D', '#3B2416'],
  },
]

/** Seis platos alrededor de la bandeja en la sección "Para la mesa". */
export const tableDishes = [
  { image: 'dish-ceviche', name: 'Ceviche' },
  { image: 'dish-lomo', name: 'Lomo saltado' },
  { image: 'dish-causa', name: 'Causa limeña' },
  { image: 'dish-pollo', name: 'Pollo a la brasa' },
  { image: 'dish-aji', name: 'Ají de gallina' },
  { image: 'dish-chicha', name: 'Chicha morada' },
]
