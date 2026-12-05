import { ShoppingBag, Store } from "lucide-react";
import { NavLink } from "react-router-dom";

type NavbarProps = {
  cartCount: number;
  cartPulse: number;
};

export default function Navbar({ cartCount, cartPulse }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#24372c]/10 bg-[#f6f2e9]/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <NavLink
          to="/"
          className="group flex items-center gap-2.5"
          aria-label="Mini Shop - Trang chủ"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#1f3a2c] text-[#f6f2e9] transition-transform group-hover:-rotate-6">
            <Store size={18} strokeWidth={1.8} />
          </span>
          <span className="font-display text-xl font-semibold tracking-[-0.03em]">
            mini<span className="text-[#c65f3b]">shop</span>
          </span>
        </NavLink>

        <div className="flex items-center gap-1 rounded-full bg-white/65 p-1.5 shadow-[0_1px_0_rgba(31,42,36,0.08)]">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-full px-4 py-2 text-sm font-medium transition-all ${
                isActive
                  ? "bg-[#1f3a2c] text-white shadow-sm"
                  : "text-[#566158] hover:text-[#1f3a2c]"
              }`
            }
          >
            Cửa hàng
          </NavLink>
          <NavLink
            to="/cart"
            aria-label={`Giỏ hàng có ${cartCount} sản phẩm`}
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium transition-all ${
                isActive
                  ? "bg-[#1f3a2c] text-white shadow-sm"
                  : "text-[#566158] hover:text-[#1f3a2c]"
              }`
            }
          >
            <ShoppingBag size={17} strokeWidth={1.8} />
            <span className="hidden sm:inline">Giỏ hàng</span>
            <span
              key={cartPulse}
              className={`grid min-w-5 place-items-center rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                cartCount > 0 ? "count-pop bg-[#e37047] text-white" : "bg-[#dfe3da] text-[#536056]"
              }`}
            >
              {cartCount}
            </span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
