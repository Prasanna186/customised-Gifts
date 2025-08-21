import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [], // [{id,name,price,image,qty}]
  coupon: "", // "Pepsi50"
};

const slice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, { payload }) => {
      const existing = state.items.find((i) => i.id === payload.id);
      if (existing) existing.qty += 1;
      else state.items.push({ ...payload, qty: 1 });
    },
    removeFromCart: (state, { payload }) => {
      state.items = state.items.filter((i) => i.id !== payload);
    },
    changeQty: (state, { payload }) => {
      const { id, qty } = payload;
      const item = state.items.find((i) => i.id === id);
      if (item) item.qty = qty < 1 ? 1 : qty;
    },
    clearCart: (state) => {
      state.items = [];
      state.coupon = "";
    },
    applyCoupon: (state, { payload }) => {
      state.coupon = payload.trim();
    },
  },
});

export const { addToCart, removeFromCart, changeQty, clearCart, applyCoupon } =
  slice.actions;

export const selectCartItems = (s) => s.cart.items;
export const selectCartTotals = (s) => {
  const items = s.cart.items;
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const eligible = subtotal >= 300;
  const couponApplied = eligible && s.cart.coupon.toLowerCase() === "pepsi50";
  const discount = couponApplied ? 50 : 0;
  const taxableBase = Math.max(subtotal - discount, 0);
  const gst = +(taxableBase * 0.18).toFixed(2);
  const total = +(taxableBase + gst).toFixed(2);
  return { subtotal, eligible, couponApplied, discount, gst, total };
};

export default slice.reducer;
