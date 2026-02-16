"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const CART_URL = "https://ecommerce.routemisr.com/api/v1/cart";

// تعريف نوع المنتج بدقة أكثر بدل any
type Product = {
  id: string;
  title: string;
  imageCover?: string;
  price: number;
  brand?: { name: string };
  category?: { name: string };
  ratingsAverage?: number;
  ratingsQuantity?: number;
};

type CartItem = {
  product: Product;
  price: number;
  quantity: number;
};

type CartContextValue = {
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  cartId: string | null;
  isCartReady: boolean;
  addToCart: (productId: string) => Promise<boolean>;
  removeFromCart: (productId: string) => Promise<boolean>;
  updateQuantity: (productId: string, quantity: number) => Promise<boolean>;
  clearCart: () => Promise<boolean>;
  fetchCart: () => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CreateContextProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartId, setCartId] = useState<string | null>(null);
  const [isCartReady, setIsCartReady] = useState(false);

  const getToken = () => {
    if (typeof window === "undefined") return null;
    const stored = localStorage.getItem("shopmart_token");
    if (!stored) return null;
    try {
      const parsed = JSON.parse(stored);
      return parsed.token;
    } catch {
      return null;
    }
  };

  const fetchCart = useCallback(async () => {
    const token = getToken();
    if (!token) {
      setIsCartReady(true);
      return;
    }

    try {
      const res = await fetch(CART_URL, {
        headers: { token },
      });
      const json = await res.json();
      if (res.ok && json.data?.products) {
        setCartItems(json.data.products);
        setCartId(json.data._id || null);
      } else {
        setCartItems([]);
        setCartId(null);
      }
    } catch (error) {
      console.error("Failed to fetch cart:", error);
      setCartItems([]);
      setCartId(null);
    } finally {
      setIsCartReady(true);
    }
  }, []);

  const addToCart = useCallback(
    async (productId: string): Promise<boolean> => {
      const token = getToken();
      if (!token) return false;

      try {
        const res = await fetch(CART_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            token,
          },
          body: JSON.stringify({ productId }),
        });
        const json = await res.json();
        if (res.ok) {
          await fetchCart();
          return true;
        }
        console.error(json.message || "Failed to add to cart");
        return false;
      } catch (error) {
        console.error("Failed to add to cart:", error);
        return false;
      }
    },
    [fetchCart],
  );

  const removeFromCart = useCallback(
    async (productId: string): Promise<boolean> => {
      const token = getToken();
      if (!token) return false;

      try {
        const res = await fetch(`${CART_URL}/${productId}`, {
          method: "DELETE",
          headers: { token },
        });
        const json = await res.json();
        if (res.ok) {
          await fetchCart();
          return true;
        }
        console.error(json.message || "Failed to remove from cart");
        return false;
      } catch (error) {
        console.error("Failed to remove from cart:", error);
        return false;
      }
    },
    [fetchCart],
  );

  const updateQuantity = useCallback(
    async (productId: string, quantity: number): Promise<boolean> => {
      const token = getToken();
      if (!token) return false;

      try {
        const res = await fetch(`${CART_URL}/${productId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            token,
          },
          body: JSON.stringify({ quantity }),
        });
        const json = await res.json();
        if (res.ok) {
          await fetchCart();
          return true;
        }
        console.error(json.message || "Failed to update quantity");
        return false;
      } catch (error) {
        console.error("Failed to update quantity:", error);
        return false;
      }
    },
    [fetchCart],
  );

  const clearCart = useCallback(async (): Promise<boolean> => {
    const token = getToken();
    if (!token) return false;

    try {
      const res = await fetch(CART_URL, {
        method: "DELETE",
        headers: { token },
      });
      const json = await res.json();
      if (res.ok) {
        setCartItems([]);
        setCartId(null);
        return true;
      }
      console.error(json.message || "Failed to clear cart");
      return false;
    } catch (error) {
      console.error("Failed to clear cart:", error);
      return false;
    }
  }, []);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        cartId,
        isCartReady,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
