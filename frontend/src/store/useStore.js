import { create } from "zustand";

export const useStore = create((set, get) => ({
  cart: [],
  wishlist: [],
  products: [],
  categoryFilter: "",

  setProducts: (list) => set({ products: list }),
  setCategoryFilter: (filter) => set({ categoryFilter: filter }),

  addToCart: (item) => {
    const exists = get().cart.find((i) => i._id === item._id);
    if (!exists) set({ cart: [...get().cart, { ...item, qty: 1 }] });
  },
  removeFromCart: (id) => set({ cart: get().cart.filter((i) => i._id !== id) }),
  incQty: (id) =>
    set({
      cart: get().cart.map((i) => (i._id === id ? { ...i, qty: i.qty + 1 } : i)),
    }),
  decQty: (id) =>
    set({
      cart: get().cart
        .map((i) => (i._id === id ? { ...i, qty: Math.max(1, i.qty - 1) } : i)),
    }),

  addToWishlist: (item) => {
    const exists = get().wishlist.find((i) => i._id === item._id);
    if (!exists) set({ wishlist: [...get().wishlist, item] });
  },
  removeFromWishlist: (id) =>
    set({ wishlist: get().wishlist.filter((i) => i._id !== id) }),
}));
