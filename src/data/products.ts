import type { Product } from "../types";

export const products: Product[] = [
  {
    id: 1,
    name: "Tai nghe Aura",
    description: "Âm thanh ấm, đệm tai mềm cho ngày dài thư thái.",
    price: 1290000,
    category: "Công nghệ",
    image: "/products/aura-headphones.png",
    accent: "#d8724d",
  },
  {
    id: 2,
    name: "Bình giữ nhiệt Moss",
    description: "Giữ trọn nhiệt độ và nhịp sống xanh mỗi ngày.",
    price: 420000,
    category: "Phong cách",
    image: "/products/moss-bottle.png",
    accent: "#738f6b",
  },
  {
    id: 3,
    name: "Đèn bàn Noma",
    description: "Ánh sáng dịu nhẹ trong một dáng hình tối giản.",
    price: 890000,
    category: "Trang trí",
    image: "/products/noma-lamp.png",
    accent: "#d8b890",
  },
  {
    id: 4,
    name: "Máy ảnh Mino",
    description: "Lưu lại những khoảnh khắc đẹp theo cách rất riêng.",
    price: 2190000,
    category: "Công nghệ",
    image: "/products/mino-camera.png",
    accent: "#7c8985",
  },
  {
    id: 5,
    name: "Túi vải Sunday",
    description: "Nhẹ nhàng, rộng rãi và sẵn sàng cho mọi hành trình.",
    price: 350000,
    category: "Phong cách",
    image: "/products/sunday-tote.png",
    accent: "#c5a77e",
  },
  {
    id: 6,
    name: "Đồng hồ Terra",
    description: "Một điểm nhấn nhỏ, ấm áp cho góc làm việc.",
    price: 560000,
    category: "Trang trí",
    image: "/products/terra-clock.png",
    accent: "#b85e3e",
  },
];

export const categories = ["Tất cả", "Công nghệ", "Phong cách", "Trang trí"];

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(price);
