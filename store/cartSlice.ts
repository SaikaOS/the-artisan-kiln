import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartState, TileItem, TilePattern } from "@/types";

const initialItems: TileItem[] = [
  {
    id: "ocean-wave",
    name: "Ocean Wave",
    price: 28,
    quantity: 150,
    pattern: "ocean-wave",
    color: "#2a5fa8",
    accentColor: "#e8e0cc",
  },
  {
    id: "forest-fern",
    name: "Forest Fern",
    price: 30,
    quantity: 75,
    pattern: "forest-fern",
    color: "#3a7d44",
    accentColor: "#c8d4a0",
  },
  {
    id: "terracotta-dot",
    name: "Terracotta Dot",
    price: 26,
    quantity: 200,
    pattern: "terracotta-dot",
    color: "#c4622d",
    accentColor: "#f0ddc0",
  },
  {
    id: "yellow-star",
    name: "Yellow Star",
    price: 29,
    quantity: 50,
    pattern: "yellow-star",
    color: "#d4a017",
    accentColor: "#f5ecd5",
  },
];

const initialState: CartState = {
  items: initialItems,
  shippingCost: 25,
};

function calcShipping(subtotal: number): number {
  return subtotal > 500 ? 0 : 25;
}

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    updateQuantity(
      state,
      action: PayloadAction<{ id: string; quantity: number }>
    ) {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) {
        item.quantity = Math.max(0, action.payload.quantity);
      }
      const subtotal = state.items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
      state.shippingCost = calcShipping(subtotal);
    },
    incrementQuantity(state, action: PayloadAction<string>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.quantity += 1;
      const subtotal = state.items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
      state.shippingCost = calcShipping(subtotal);
    },
    decrementQuantity(state, action: PayloadAction<string>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item && item.quantity > 0) item.quantity -= 1;
      const subtotal = state.items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
      state.shippingCost = calcShipping(subtotal);
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
      const subtotal = state.items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
      state.shippingCost = calcShipping(subtotal);
    },
    addNewTile(state, action: PayloadAction<TileItem>) {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (!existing) {
        state.items.push(action.payload);
      }
      const subtotal = state.items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
      state.shippingCost = calcShipping(subtotal);
    },
  },
});

export const {
  updateQuantity,
  incrementQuantity,
  decrementQuantity,
  removeItem,
  addNewTile,
} = cartSlice.actions;

export default cartSlice.reducer;

// Selectors
export const selectItems = (state: { cart: CartState }) => state.cart.items;
export const selectSubtotal = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
export const selectShipping = (state: { cart: CartState }) =>
  state.cart.shippingCost;
export const selectGrandTotal = (state: { cart: CartState }) => {
  const subtotal = state.cart.items.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );
  return subtotal + state.cart.shippingCost;
};
