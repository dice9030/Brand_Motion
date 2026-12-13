import type { FloaterKind } from '../components/art/Floaters'

export interface Flavor {
  id: string
  /** Palabra gigante del hero. */
  word: string
  /** Nombre completo del plato. */
  dish: string
  color: string
  /** Color del texto sobre el fondo (garantiza contraste AA). */
  ink: 'light' | 'dark'
  /** Lema de 3 líneas: cada elemento es una línea. */
  motto: [string, string, string]
  text: string
  price: number
  image: string
  /** Foto del plato sin fondo (PNG/WebP transparente) para el hero. */
  cutout: string
  floaters: FloaterKind[]
}

export const flavors: Flavor[] = [
  {
    id: 'ceviche',
    word: 'CEVICHE',
    dish: 'Ceviche clásico',
    color: '#F2C230',
    ink: 'dark',
    motto: ['Fresco,', 'cítrico', 'y del día.'],
    text: 'Pesca del día en leche de tigre, limón recién exprimido, ají limo y camote glaseado.',
    price: 42,
    image: 'dish-ceviche',
    cutout: 'plate-ceviche',
    floaters: ['limeSlice', 'onion', 'chiliRed', 'lime', 'onion', 'limeSlice'],
  },
  {
    id: 'lomo',
    word: 'LOMO',
    dish: 'Lomo saltado',
    color: '#C8261E',
    ink: 'light',
    motto: ['Al wok,', 'con fuego', 'y sazón.'],
    text: 'Lomo fino salteado a fuego alto con cebolla, tomate y sillao, con papas fritas y arroz.',
    price: 48,
    image: 'dish-lomo',
    cutout: 'plate-lomo',
    floaters: ['tomato', 'chiliRed', 'fries', 'tomato', 'fries', 'chiliRed'],
  },
  {
    id: 'aji',
    word: 'AJÍ',
    dish: 'Ají de gallina',
    color: '#F59E0B',
    ink: 'dark',
    motto: ['Cremoso,', 'picante', 'y de casa.'],
    text: 'Gallina deshilachada en crema de ají amarillo y pecanas, con papa amarilla y aceituna de botija.',
    price: 38,
    image: 'dish-aji',
    cutout: 'plate-aji',
    floaters: ['chiliYellow', 'pecan', 'olive', 'chiliYellow', 'olive', 'pecan'],
  },
  {
    id: 'causa',
    word: 'CAUSA',
    dish: 'Causa limeña',
    color: '#2E7D32',
    ink: 'light',
    motto: ['Suave,', 'fresca', 'y limeña.'],
    text: 'Papa amarilla prensada con limón y ají, rellena de pollo y palta, coronada con huevo y culantro.',
    price: 32,
    image: 'dish-causa',
    cutout: 'plate-causa',
    floaters: ['avocado', 'leaf', 'lime', 'leaf', 'avocado', 'limeSlice'],
  },
  {
    id: 'pollo',
    word: 'POLLO',
    dish: 'Pollo a la brasa',
    color: '#7C2D12',
    ink: 'light',
    motto: ['Brasa,', 'leña', 'y tradición.'],
    text: 'Pollo macerado en especias y chicha de jora, dorado a la leña, con papas fritas, ensalada fresca y cremas de la casa.',
    price: 39,
    image: 'dish-pollo',
    cutout: 'plate-pollo',
    floaters: ['fries', 'tomato', 'leaf', 'fries', 'chiliRed', 'tomato'],
  },
  {
    id: 'chicha',
    word: 'CHICHA',
    dish: 'Chicha morada',
    color: '#4C1D95',
    ink: 'light',
    motto: ['Maíz morado,', 'dulce', 'y nuestro.'],
    text: 'Maíz morado hervido con piña, canela y clavo, endulzada al punto y servida bien helada.',
    price: 14,
    image: 'dish-chicha',
    cutout: 'plate-chicha',
    floaters: ['purpleCorn', 'pineapple', 'cinnamon', 'pineapple', 'purpleCorn', 'cinnamon'],
  },
]
