import { ArrowLeft, Minus, Plus, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { formatPrice } from "../data/products";
import type { CartItem } from "../types";

type CartPageProps = {
  cartItems: CartItem[];
  onChangeQuantity: (productId: number, amount: number) => void;
};

export default function CartPage({ cartItems, onChangeQuantity }: CartPageProps) {
  const subtotal = cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 30000 : 0;
  const total = subtotal + shipping;

  return (
    <section className="mx-auto min-h-[calc(100vh-76px)] max-w-[1240px] px-5 py-10 sm:px-8 sm:py-14">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#59665d] transition hover:-translate-x-1 hover:text-[#1f3a2c]"
      >
        <ArrowLeft size={17} />
        Tiếp tục mua sắm
      </Link>

      <div className="mb-9 flex items-end justify-between gap-6">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c35e3b]">
            Đơn hàng của bạn
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
            Giỏ hàng
          </h1>
        </div>
        <p className="hidden text-sm text-[#717971] sm:block">{cartItems.length} loại sản phẩm</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="grid min-h-[420px] place-items-center rounded-[34px] border border-[#233329]/10 bg-[#fbfaf6] p-8 text-center">
          <div>
            <span className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-[#e2e8df] text-[#36503f]">
              <ShoppingBag size={26} strokeWidth={1.6} />
            </span>
            <h2 className="font-display text-2xl font-semibold tracking-[-0.025em]">
              Giỏ hàng đang trống
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#6c756e]">
              Có rất nhiều món đồ xinh đang chờ. Hãy chọn một món bạn thích nhé.
            </p>
            <Link
              to="/"
              className="mt-6 inline-flex rounded-full bg-[#1f3a2c] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#294c39]"
            >
              Khám phá sản phẩm
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <div className="space-y-3">
            {cartItems.map(({ product, quantity }) => (
              <article
                key={product.id}
                className="flex items-center gap-4 rounded-[24px] border border-[#233329]/10 bg-[#fbfaf6] p-3.5 sm:gap-5"
              >
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-[17px] bg-[#e8dfd0] sm:h-28 sm:w-32">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#b65a3a]">
                    {product.category}
                  </p>
                  <h3 className="truncate font-display text-lg font-semibold sm:text-xl">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-[#405248]">
                    {formatPrice(product.price)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center rounded-full border border-[#26352c]/12 bg-white p-1">
                  <button
                    type="button"
                    onClick={() => onChangeQuantity(product.id, -1)}
                    aria-label={`Giảm số lượng ${product.name}`}
                    className="grid h-8 w-8 place-items-center rounded-full text-[#526058] transition hover:bg-[#e8ece6]"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-7 text-center text-sm font-bold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => onChangeQuantity(product.id, 1)}
                    aria-label={`Tăng số lượng ${product.name}`}
                    className="grid h-8 w-8 place-items-center rounded-full bg-[#1f3a2c] text-white transition hover:bg-[#2f513e]"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-[28px] bg-[#1f3a2c] p-6 text-white sm:p-7 lg:sticky lg:top-28">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.03em]">
              Tóm tắt đơn hàng
            </h2>
            <div className="my-6 space-y-3 border-y border-white/12 py-5 text-sm">
              <div className="flex justify-between text-[#c8d3cc]">
                <span>Tạm tính</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#c8d3cc]">
                <span>Phí giao hàng</span>
                <span>{formatPrice(shipping)}</span>
              </div>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-sm text-[#d6ded8]">Tổng cộng</span>
              <span className="font-display text-2xl font-semibold text-[#efae86]">
                {formatPrice(total)}
              </span>
            </div>
            <button
              type="button"
              className="mt-6 w-full rounded-full bg-[#e37047] py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#d2643e]"
            >
              Tiến hành thanh toán
            </button>
            <p className="mt-3 text-center text-[11px] text-[#9fafa5]">
              Thanh toán an toàn · Đổi trả trong 7 ngày
            </p>
          </aside>
        </div>
      )}
    </section>
  );
}
