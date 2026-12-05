import { ArrowUpRight, Plus } from "lucide-react";
import { formatPrice } from "../data/products";
import type { Product } from "../types";

type ProductCardProps = {
  product: Product;
  onAddToCart: (product: Product) => void;
};

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <article className="product-card group flex flex-col overflow-hidden rounded-[26px] border border-[#233329]/10 bg-[#fbfaf6] p-2.5">
      <div className="relative aspect-[1.16] overflow-hidden rounded-[20px] bg-[#e8dfd0]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[#fbfaf6]/90 px-3 py-1.5 text-[11px] font-semibold text-[#354339] backdrop-blur-sm">
          {product.category}
        </span>
        <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-[#fbfaf6]/90 text-[#28372e] opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100">
          <ArrowUpRight size={15} />
        </span>
      </div>

      <div className="flex flex-1 flex-col px-2.5 pb-2 pt-4">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="font-display text-[22px] font-semibold leading-tight tracking-[-0.025em] text-[#1e2b23]">
            {product.name}
          </h3>
          <span
            className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
            style={{ backgroundColor: product.accent }}
          />
        </div>
        <p className="mb-5 text-sm leading-6 text-[#667068]">{product.description}</p>
        <div className="mt-auto flex items-center justify-between gap-3">
          <p className="text-[15px] font-bold text-[#1f3a2c]">{formatPrice(product.price)}</p>
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="flex items-center gap-1.5 rounded-full bg-[#e37047] px-3.5 py-2.5 text-xs font-bold text-white shadow-[0_6px_16px_rgba(210,94,56,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#cf5c36] active:translate-y-0"
          >
            <Plus size={15} strokeWidth={2.5} />
            Thêm
          </button>
        </div>
      </div>
    </article>
  );
}
