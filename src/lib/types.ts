export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  imageId: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  imageId: string;
  publishedDate: string;
};

export type CartItem = {
  id: string;
  name: string;
  price: number;
  imageId: string;
  quantity: number;
};
