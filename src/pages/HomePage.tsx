import { Search, Sparkles, X } from "lucide-react";
import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { categories, products } from "../data/products";
import type { Product } from "../types";

type HomePageProps = {
  onAddToCart: (product: Product) => void;
};

export default function HomePage({ onAddToCart }: HomePageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("Tất cả");

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase("vi");

    return products.filter((product) => {
      const matchesCategory = activeCategory === "Tất cả" || product.category === activeCategory;
      const matchesSearch =
        !normalizedSearch ||
        `${product.name} ${product.description}`.toLocaleLowerCase("vi").includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  return (
    <>
      <section className="mx-auto max-w-[1240px] px-5 pb-12 pt-10 sm:px-8 sm:pt-14">
        <div className="grid items-stretch gap-6 lg:grid-cols-[1.04fr_.96fr]">
          <div className="flex min-h-[360px] flex-col justify-between rounded-[34px] bg-[#1f3a2c] p-7 text-white sm:p-10 lg:p-12">
            <div className="flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-[#e8efe8]">
              <Sparkles size={13} />
              Bộ sưu tập mới — 2026
            </div>
            <div>
              <h1 className="font-display max-w-[620px] text-[44px] font-semibold leading-[.98] tracking-[-0.055em] sm:text-[64px]">
                Những món đồ nhỏ,{" "}
                <span className="font-normal italic text-[#efae86]">niềm vui lớn.</span>
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-6 text-[#cbd7cf] sm:text-base">
                Sản phẩm được chọn lọc cho một ngày sống chậm, đẹp và nhiều cảm hứng hơn.
              </p>
            </div>
          </div>
          <div className="hero-image min-h-[300px] overflow-hidden rounded-[34px] border border-[#233329]/10">
            <img
              src="/shop-collection.png"
              alt="Bộ sưu tập sản phẩm phong cách sống của Mini Shop"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.025]"
            />
          </div>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-[1240px] px-5 pb-24 sm:px-8">
        <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c35e3b]">
              Chọn món bạn thích
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
              Góc đồ xinh
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative block min-w-0 sm:w-[270px]">
              <Search
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#6b756e]"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Tìm sản phẩm..."
                className="h-11 w-full rounded-full border border-[#26352c]/12 bg-white/70 pl-11 pr-10 text-sm outline-none transition focus:border-[#53705e] focus:bg-white focus:ring-4 focus:ring-[#53705e]/10"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Xóa tìm kiếm"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#6b756e] hover:bg-[#e6e8e1]"
                >
                  <X size={15} />
                </button>
              )}
            </label>
            <div className="flex gap-1.5 overflow-x-auto rounded-full border border-[#26352c]/10 bg-white/65 p-1.5">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 rounded-full px-3 py-2 text-xs font-semibold transition ${
                    activeCategory === category
                      ? "bg-[#d9e0d5] text-[#1f3a2c]"
                      : "text-[#687168] hover:bg-[#eef0ea]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="mb-4 text-xs text-[#727a73]">
          Hiển thị {filteredProducts.length} / {products.length} sản phẩm
        </p>

        {filteredProducts.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        ) : (
          <div className="grid min-h-[300px] place-items-center rounded-[30px] border border-dashed border-[#25362c]/20 bg-white/35 text-center">
            <div>
              <Search size={28} className="mx-auto mb-3 text-[#879087]" />
              <h3 className="font-display text-xl font-semibold">Chưa tìm thấy sản phẩm</h3>
              <p className="mt-1 text-sm text-[#707870]">Thử một từ khóa hoặc danh mục khác nhé.</p>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
