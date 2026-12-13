export interface GalleryItem {
  id: string
  alt: string
  caption: string
  /** Proporción para el masonry (ancho / alto). */
  ratio: string
}

export const gallery: GalleryItem[] = [
  { id: 'gallery-1', alt: 'Pisco sour en primer plano, cóctel peruano', caption: 'Pisco sour', ratio: '4 / 5' },
  { id: 'gallery-3', alt: 'Ceviche de pescado con cebolla morada en una fuente blanca', caption: 'Ceviche del día', ratio: '1 / 1' },
  { id: 'gallery-6', alt: 'Salón de restaurante con pared de ladrillo y lámparas colgantes', caption: 'Nuestro salón', ratio: '3 / 4' },
  { id: 'gallery-4', alt: 'Carne asada con papas doradas, hierbas y cebolla', caption: 'De la parrilla', ratio: '4 / 3' },
  { id: 'gallery-5', alt: 'Bol con pescado marinado, flores comestibles y hojas verdes sobre una mesa de madera', caption: 'Tiradito de la casa', ratio: '1 / 1' },
  { id: 'gallery-2', alt: 'Pisco sour servido en copa con espuma', caption: 'Para brindar', ratio: '4 / 5' },
]
