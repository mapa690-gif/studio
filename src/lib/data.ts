import type { Product, BlogPost } from '@/lib/types';

export const products: Product[] = [
  {
    id: 'pata-negra-100-bellota',
    name: 'Pata Negra 100% Bellota',
    price: 450.0,
    description: 'The finest grade of jamón ibérico, from free-range, acorn-fed pigs. Cured for 48 months.',
    imageId: 'product-pata-negra',
  },
  {
    id: 'paleta-cebo-campo',
    name: 'Paleta de Cebo de Campo',
    price: 180.0,
    description: 'A flavorful ham shoulder from pigs that have roamed freely. Cured for 24 months.',
    imageId: 'product-paleta',
  },
  {
    id: 'kit-degustacion-gourmet',
    name: 'Kit de Degustación Gourmet',
    price: 95.0,
    description: 'Experience a variety of our best cuts, hand-sliced and ready to enjoy. Perfect for special occasions.',
    imageId: 'product-tasting-kit',
  },
  {
    id: 'loncheado-iberico',
    name: 'Loncheado Ibérico',
    price: 25.0,
    description: 'Convenient, machine-sliced jamón ibérico, perfect for everyday indulgence. 100g pack.',
    imageId: 'product-loncheado',
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: 'el-maridaje-perfecto',
    title: 'El Maridaje Perfecto: ¿Qué Vino Elegir?',
    excerpt: 'Descubre los secretos para maridar tu jamón ibérico con el vino adecuado. Desde un Fino de Jerez hasta un tinto robusto, te guiamos en la elección perfecta.',
    content: 'Elegir el vino adecuado para acompañar el jamón ibérico puede elevar la experiencia a otro nivel. La clave está en el equilibrio. Un Fino o Manzanilla de Jerez, con sus notas salinas y de levadura, limpia el paladar y realza la untuosidad de la grasa del jamón. Para los que prefieren tintos, un vino joven de Rioja o Ribera del Duero con buena acidez y taninos suaves complementará la complejidad del jamón sin abrumarlo. Evita vinos demasiado potentes o con mucha madera, ya que pueden competir con el delicado sabor del producto.',
    imageId: 'blog-pairing',
    publishedDate: '2023-10-26',
  },
  {
    slug: 'el-arte-del-corte',
    title: 'El Arte del Corte: Cómo Sacar el Máximo Partido a tu Pata',
    excerpt: 'Aprende las técnicas básicas para cortar jamón en casa como un profesional. Herramientas, ángulos y consejos para obtener la loncha perfecta.',
    content: 'Cortar jamón es un ritual. Necesitarás un buen jamonero que sujete la pieza firmemente, un cuchillo jamonero largo y flexible, y una puntilla para limpiar la corteza. Comienza por la maza, la parte más ancha y jugosa. Las lonchas deben ser finas, casi translúcidas, y abarcar todo el ancho del jamón. El corte debe ser siempre en dirección opuesta a la pezuña. La práctica hace al maestro, así que no te desesperes si las primeras lonchas no son perfectas. ¡El sabor será igual de increíble!',
    imageId: 'blog-carving',
    publishedDate: '2023-10-18',
  },
  {
    slug: 'historia-y-tradicion',
    title: 'Historia y Tradición: El Legado de la Dehesa',
    excerpt: 'Viaja a los orígenes del jamón ibérico. Conoce la importancia de la dehesa, un ecosistema único en el mundo, y el proceso de curación artesanal.',
    content: 'La dehesa es más que un simple campo; es un ecosistema ancestral de encinas y alcornoques donde el cerdo ibérico se cría en libertad. Durante la montanera, de octubre a marzo, los cerdos se alimentan principalmente de bellotas, lo que confiere al jamón su sabor y aroma inconfundibles. Tras el sacrificio, las patas se curan en sal y luego pasan a secaderos y bodegas naturales, donde el aire de la sierra y el paso del tiempo, a veces más de 4 años, obran su magia para crear una joya gastronómica.',
    imageId: 'blog-history',
    publishedDate: '2023-10-05',
  },
];
