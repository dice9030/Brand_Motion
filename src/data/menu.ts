export interface MenuItem {
  name: string
  description: string
  price: number
  tags?: string[]
}

export interface MenuCategory {
  id: string
  label: string
  items: MenuItem[]
}

/** Carta completa. Precios en soles (S/). */
export const menu: MenuCategory[] = [
  {
    id: 'entradas',
    label: 'Entradas',
    items: [
      { name: 'Causa limeña', description: 'Papa amarilla, pollo, palta, huevo y culantro.', price: 32 },
      { name: 'Papa a la huancaína', description: 'Crema de ají amarillo y queso fresco, aceituna y huevo.', price: 26, tags: ['Vegetariano'] },
      { name: 'Anticuchos de corazón', description: 'Dos palitos a la brasa con papa dorada y choclo.', price: 36 },
      { name: 'Tiradito al ají amarillo', description: 'Láminas de pescado del día en crema de ají amarillo.', price: 38 },
      { name: 'Choclo con queso', description: 'Choclo del valle sagrado, queso andino y uchucuta.', price: 22, tags: ['Vegetariano'] },
    ],
  },
  {
    id: 'fondos',
    label: 'Fondos',
    items: [
      { name: 'Ceviche clásico', description: 'Pesca del día, leche de tigre, ají limo, camote y choclo.', price: 42, tags: ['De la casa'] },
      { name: 'Lomo saltado', description: 'Lomo fino al wok, papas fritas y arroz graneado.', price: 48, tags: ['De la casa'] },
      { name: 'Ají de gallina', description: 'Crema de ají amarillo y pecanas, papa amarilla y arroz.', price: 38 },
      { name: 'Arroz con mariscos', description: 'Arroz al ají panca con mariscos frescos y salsa criolla.', price: 52 },
      { name: 'Seco de cordero', description: 'Cordero al culantro y chicha de jora con frejoles.', price: 56 },
      { name: 'Tacu tacu con lomo', description: 'Frejol y arroz dorados, lomo al jugo y huevo frito.', price: 50 },
    ],
  },
  {
    id: 'bebidas',
    label: 'Bebidas',
    items: [
      { name: 'Chicha morada', description: 'Maíz morado, piña y canela. Jarra 1 L.', price: 18 },
      { name: 'Pisco sour', description: 'Pisco quebranta, limón, jarabe y amargo de angostura.', price: 28 },
      { name: 'Maracuyá sour', description: 'Pisco acholado y maracuyá fresco.', price: 28 },
      { name: 'Limonada frozen', description: 'Limón y hierbabuena, granizada.', price: 14, tags: ['Sin alcohol'] },
      { name: 'Cerveza artesanal', description: 'Selección de cervecerías peruanas.', price: 20 },
    ],
  },
  {
    id: 'postres',
    label: 'Postres',
    items: [
      { name: 'Suspiro a la limeña', description: 'Manjar blanco y merengue al oporto.', price: 18 },
      { name: 'Picarones', description: 'Masa de zapallo y camote, miel de chancaca.', price: 20 },
      { name: 'Mazamorra morada con arroz con leche', description: 'El clásico combinado.', price: 16 },
      { name: 'Helado de lúcuma', description: 'Artesanal, con crocante de pecanas.', price: 16 },
    ],
  },
]
