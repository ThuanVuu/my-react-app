export type Category = "Công nghệ" | "Phong cách" | "Trang trí";

export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  accent: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
