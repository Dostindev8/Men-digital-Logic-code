/**
 * Menú demo Buen Sabor.
 * Los 4 primeros platos fuertes (pechuga, pasta, hamburguesa, pizza) y precios
 * vienen del mockup del cliente. El resto de precios son DEMOSTRATIVOS.
 */

export type Category =
  | "especiales-navidenos"
  | "platos-fuertes"
  | "picaderas"
  | "desayunos-cafe"
  | "postres"
  | "bebidas";

export type Tag = "popular" | "navideno" | "nuevo" | "picante" | "compartir";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  tags: Tag[];
  image?: string;
  focus?: string;
}

export const CATEGORY_ORDER: readonly Category[] = [
  "especiales-navidenos",
  "platos-fuertes",
  "picaderas",
  "desayunos-cafe",
  "postres",
  "bebidas",
] as const;

export const CATEGORY_LABELS: Record<Category, string> = {
  "especiales-navidenos": "Especiales Navideños",
  "platos-fuertes": "Platos Fuertes",
  picaderas: "Picaderas",
  "desayunos-cafe": "Desayunos y Café",
  postres: "Postres",
  bebidas: "Bebidas",
};

export const MENU_ITEMS: readonly MenuItem[] = [
  {
    id: "pechuga-plancha",
    name: "Pechuga a la Plancha",
    description:
      "Pechuga jugosa a la plancha con vegetales frescos y guarnición del día.",
    price: 350,
    category: "platos-fuertes",
    tags: ["popular"],
    image: "/assets/dishes/pechuga-plancha.webp",
  },
  {
    id: "pasta-alfredo",
    name: "Pasta Alfredo",
    description:
      "Pasta cremosa en salsa Alfredo con queso parmesano y cebollín.",
    price: 320,
    category: "platos-fuertes",
    tags: ["popular"],
    image: "/assets/dishes/pasta-alfredo.webp",
  },
  {
    id: "hamburguesa-clasica",
    name: "Hamburguesa Clásica",
    description:
      "Carne jugosa, queso, vegetales frescos y papas fritas crujientes.",
    price: 300,
    category: "platos-fuertes",
    tags: ["popular"],
    image: "/assets/dishes/hamburguesa-clasica.webp",
  },
  {
    id: "pizza-especial",
    name: "Pizza Especial",
    description:
      "Pizza al horno con queso derretido, pepperoni y toppings de la casa.",
    price: 450,
    category: "platos-fuertes",
    tags: ["compartir"],
    image: "/assets/dishes/pizza-especial.webp",
  },
  {
    id: "pernil-horno",
    name: "Pernil al Horno",
    description:
      "Pernil marinado al estilo criollo, horneado lento hasta quedar dorado y tierno.",
    price: 480,
    category: "especiales-navidenos",
    tags: ["navideno", "popular"],
    image: "/assets/food/tamales.webp",
    focus: "50% 40%",
  },
  {
    id: "pastel-hoja",
    name: "Pastel en Hoja",
    description:
      "Masa criolla rellena, envuelta en hoja de plátano y cocida al vapor.",
    price: 180,
    category: "especiales-navidenos",
    tags: ["navideno"],
    image: "/assets/food/tamales.webp",
    focus: "45% 60%",
  },
  {
    id: "moro-guandules",
    name: "Moro de Guandules",
    description:
      "Arroz con guandules y sazón criolla, el acompañante de la Navidad.",
    price: 150,
    category: "especiales-navidenos",
    tags: ["navideno"],
    image: "/assets/food/tamales.webp",
    focus: "60% 30%",
  },
  {
    id: "ensalada-rusa",
    name: "Ensalada Rusa",
    description:
      "Cremosa, fresca y con remolacha; clásica de la mesa navideña.",
    price: 140,
    category: "especiales-navidenos",
    tags: ["navideno"],
  },
  {
    id: "arroz-dulce",
    name: "Arroz con Dulce",
    description:
      "Cremoso, con canela y pasas; postre tradicional de temporada.",
    price: 120,
    category: "especiales-navidenos",
    tags: ["navideno", "nuevo"],
    image: "/assets/food/postres-bebidas.webp",
    focus: "70% 65%",
  },
  {
    id: "ponche-navideno",
    name: "Ponche Navideño",
    description: "Bebida festiva de frutas y especias, servida bien fría.",
    price: 130,
    category: "especiales-navidenos",
    tags: ["navideno", "nuevo"],
    image: "/assets/food/postres-bebidas.webp",
    focus: "25% 40%",
  },
  {
    id: "picadera-criolla",
    name: "Picadera Criolla",
    description:
      "Tostones, empanadillas, croquetas, longaniza, salami y queso con salsa de la casa.",
    price: 650,
    category: "picaderas",
    tags: ["compartir", "popular"],
    image: "/assets/food/picadera.webp",
    focus: "50% 50%",
  },
  {
    id: "empanadillas",
    name: "Empanadillas (6 uds.)",
    description: "Crujientes y rellenas, con salsa rosada.",
    price: 240,
    category: "picaderas",
    tags: ["compartir"],
    image: "/assets/food/picadera.webp",
    focus: "30% 40%",
  },
  {
    id: "cafe-croissant",
    name: "Café y Croissant",
    description: "Café recién colado con croissant de mantequilla dorado.",
    price: 220,
    category: "desayunos-cafe",
    tags: ["popular"],
    image: "/assets/food/cafe-croissant.webp",
    focus: "50% 45%",
  },
  {
    id: "cafe-colado",
    name: "Café Colado",
    description: "Café dominicano, aromático y de sabor intenso.",
    price: 70,
    category: "desayunos-cafe",
    tags: [],
    image: "/assets/food/cafe-croissant.webp",
    focus: "25% 35%",
  },
  {
    id: "croissant",
    name: "Croissant de Mantequilla",
    description: "Hojaldrado, dorado y recién horneado.",
    price: 130,
    category: "desayunos-cafe",
    tags: [],
    image: "/assets/food/cafe-croissant.webp",
    focus: "75% 55%",
  },
  {
    id: "flan",
    name: "Flan de la Casa",
    description: "Suave y cremoso, con caramelo líquido.",
    price: 160,
    category: "postres",
    tags: ["popular"],
    image: "/assets/food/postres-bebidas.webp",
    focus: "55% 70%",
  },
  {
    id: "tres-leches",
    name: "Tres Leches",
    description: "Bizcocho húmedo con crema batida y cereza.",
    price: 180,
    category: "postres",
    tags: ["popular"],
    image: "/assets/food/postres-bebidas.webp",
    focus: "65% 55%",
  },
  {
    id: "galletas",
    name: "Galletas Artesanales",
    description: "Con chispas de chocolate, recién horneadas.",
    price: 90,
    category: "postres",
    tags: [],
    image: "/assets/food/postres-bebidas.webp",
    focus: "80% 80%",
  },
  {
    id: "jugo-naranja",
    name: "Jugo de Naranja Natural",
    description: "Exprimido al momento.",
    price: 110,
    category: "bebidas",
    tags: [],
    image: "/assets/food/postres-bebidas.webp",
    focus: "20% 30%",
  },
  {
    id: "batida-fresa",
    name: "Batida de Fresa",
    description: "Cremosa, con fresas frescas.",
    price: 150,
    category: "bebidas",
    tags: ["nuevo"],
    image: "/assets/food/postres-bebidas.webp",
    focus: "35% 25%",
  },
  {
    id: "agua",
    name: "Agua Mineral",
    description: "Botella de 500 ml.",
    price: 50,
    category: "bebidas",
    tags: [],
    image: "/assets/food/postres-bebidas.webp",
    focus: "15% 50%",
  },
];

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function filterMenuItems(query: string): MenuItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...MENU_ITEMS];
  return MENU_ITEMS.filter(
    (item) =>
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      CATEGORY_LABELS[item.category].toLowerCase().includes(q),
  );
}
