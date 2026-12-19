
import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "../features/cart/cartSlice";
import wishlistReducer from "../features/wishlist/wishlistSlice";

// Load saved data
const loadState = () => {
  try {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    return {
      cart: { items: cart },
      wishlist: { items: wishlist },
    };
  } catch {
    return undefined;
  }
};

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
  },

  preloadedState: loadState(),
});

// Save data whenever Redux state changes
store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem(
    "cart",
    JSON.stringify(state.cart.items)
  );

  localStorage.setItem(
    "wishlist",
    JSON.stringify(state.wishlist.items)
  );
});
