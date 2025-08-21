import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "wishlist",
  initialState: { items: [] }, // [{id,name,price,image}]
  reducers: {
    toggleWishlist: (state, { payload }) => {
      const exists = state.items.find((i) => i.id === payload.id);
      if (exists) {
        state.items = state.items.filter((i) => i.id !== payload.id);
      } else {
        state.items.push(payload);
      }
    },
  },
});

export const { toggleWishlist } = slice.actions;
export const selectWishlist = (s) => s.wishlist.items;
export default slice.reducer;
