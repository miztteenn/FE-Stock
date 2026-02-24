"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import { Istock } from "../model/stock";
import { ICart } from "../model/cart";
import { api } from "../libs/useAxios";
import { useRouter } from "next/navigation";

type CartItem = Istock & { qty: number };

const CartContext = createContext<ICart | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const router = useRouter();

  const addToCart = (item: Istock) => {
    setCart((prev) => {
      const exist = prev.find((c) => c.productId === item.productId);

      if (exist) {
        if (exist.qty >= exist.quantity) {
          alert("สินค้าใน stock ไม่เพียงพอ");
          return prev;
        }

        return prev.map((c) =>
          c.productId === item.productId
            ? { ...c, qty: c.qty + 1 }
            : c
        );
      }

      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((c) => c.productId !== productId));
  };

  const decreaseQty = (productId: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const checkoutCart = async () => {
    try {
      const res = await api.post("/order", cart);

      alert("สั่งซื้อสำเร็จ");
      setCart([]);
      router.refresh();

    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.Message ||
        "เกิดข้อผิดพลาด";

      alert(message);
    }
  };

  return (
    <CartContext.Provider value={{ cart, removeFromCart, addToCart, decreaseQty, clearCart, checkoutCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be inside CartProvider");
  return context;
}