"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  PILOT_RESERVED,
  PILOT_TOTAL,
  products,
  type Product,
  type ProductId,
} from "@/lib/catalog";

export interface CartLine {
  product: Product;
  quantity: number;
  totalCents: number;
  units: number;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  totalCents: number;
  isOpen: boolean;
  reserved: number;
  addItem: (id: ProductId, quantity?: number) => void;
  setQuantity: (id: ProductId, quantity: number) => void;
  removeItem: (id: ProductId) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  completeReservation: (units: number) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const emptyItems: Record<ProductId, number> = {
  vita: 0,
  pack3: 0,
  pack5: 0,
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<ProductId, number>>(emptyItems);
  const [isOpen, setIsOpen] = useState(false);
  const [extraReserved, setExtraReserved] = useState(0);

  const lines = useMemo<CartLine[]>(
    () =>
      products.flatMap((product) => {
        const quantity = items[product.id];
        if (quantity <= 0) return [];
        return [
          {
            product,
            quantity,
            totalCents: product.priceCents * quantity,
            units: product.units * quantity,
          },
        ];
      }),
    [items],
  );

  const count = lines.reduce((total, line) => total + line.quantity, 0);
  const totalCents = lines.reduce((total, line) => total + line.totalCents, 0);
  const reserved = Math.min(PILOT_TOTAL, PILOT_RESERVED + extraReserved);

  const addItem = useCallback((id: ProductId, quantity = 1) => {
    setItems((current) => ({
      ...current,
      [id]: Math.min(current[id] + quantity, 20),
    }));
    setIsOpen(true);
  }, []);

  const setQuantity = useCallback((id: ProductId, quantity: number) => {
    setItems((current) => ({
      ...current,
      [id]: Math.max(0, Math.min(quantity, 20)),
    }));
  }, []);

  const removeItem = useCallback((id: ProductId) => {
    setItems((current) => ({ ...current, [id]: 0 }));
  }, []);

  const clearCart = useCallback(() => {
    setItems(emptyItems);
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const completeReservation = useCallback((units: number) => {
    setExtraReserved((current) => Math.min(current + units, PILOT_TOTAL - PILOT_RESERVED));
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count,
      totalCents,
      isOpen,
      reserved,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      completeReservation,
    }),
    [
      lines,
      count,
      totalCents,
      isOpen,
      reserved,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      completeReservation,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart debe usarse dentro de CartProvider");
  }
  return context;
}

