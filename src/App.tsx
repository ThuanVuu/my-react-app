import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";
import type { CartItem, Product } from "./types";

function MiniShop() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartPulse, setCartPulse] = useState(0);
  const location = useLocation();

  const addToCart = (product: Product) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.product.id === product.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...currentItems, { product, quantity: 1 }];
    });
    setCartPulse((value) => value + 1);
  };

  const changeQuantity = (productId: number, amount: number) => {
    setCartItems((currentItems) =>
      currentItems
        .map((item) =>
          item.product.id === productId ? { ...item, quantity: item.quantity + amount } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#f6f2e9] text-[#1f2a24]">
      <Navbar cartCount={cartCount} cartPulse={cartPulse} />
      <main key={location.pathname} className="page-enter">
        <Routes location={location}>
          <Route path="/" element={<HomePage onAddToCart={addToCart} />} />
          <Route
            path="/cart"
            element={<CartPage cartItems={cartItems} onChangeQuantity={changeQuantity} />}
          />
          <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MiniShop />
    </BrowserRouter>
  );
}
