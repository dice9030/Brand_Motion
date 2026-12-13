export interface Testimonial {
  quote: string
  author: string
  detail: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    quote: 'El ceviche más fresco que he probado en Lima. La leche de tigre tiene ese punto exacto de picante y el servicio es de primera.',
    author: 'Mariana T.',
    detail: 'Reseña en Google',
    rating: 5,
  },
  {
    quote: 'Fuimos ocho por un cumpleaños y pedimos la bandeja para la mesa. No sobró nada. El pollo a la brasa es de otro nivel.',
    author: 'Jorge R.',
    detail: 'Cliente frecuente',
    rating: 5,
  },
  {
    quote: 'El ají de gallina me recordó al de mi abuela. Ambiente cálido, buena música y la chicha morada bien helada.',
    author: 'Lucía P.',
    detail: 'Reseña en TripAdvisor',
    rating: 5,
  },
  {
    quote: 'Lomo saltado con ese sabor ahumado del wok que pocas veces encuentras. Volveremos por los picarones.',
    author: 'Daniel y Sofía',
    detail: 'Reseña en Google',
    rating: 4,
  },
]
