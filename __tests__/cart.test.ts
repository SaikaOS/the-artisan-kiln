import cartReducer, {
  incrementQuantity,
  decrementQuantity,
  removeItem,
  updateQuantity,
  addNewTile,
  selectSubtotal,
  selectShipping,
  selectGrandTotal,
} from "@/store/cartSlice";
import { CartState } from "@/types";

const initialState: CartState = {
  items: [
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
  ],
  shippingCost: 0,
};

describe("Cart Reducer", () => {
  it("should return the initial state", () => {
    const state = cartReducer(undefined, { type: "@@INIT" });
    expect(state.items).toHaveLength(4);
  });

  it("should increment quantity", () => {
    const state = cartReducer(initialState, incrementQuantity("ocean-wave"));
    const item = state.items.find((i) => i.id === "ocean-wave");
    expect(item?.quantity).toBe(151);
  });

  it("should decrement quantity", () => {
    const state = cartReducer(initialState, decrementQuantity("forest-fern"));
    const item = state.items.find((i) => i.id === "forest-fern");
    expect(item?.quantity).toBe(74);
  });

  it("should not decrement below 0", () => {
    const stateWith0 = {
      ...initialState,
      items: initialState.items.map((item) =>
        item.id === "yellow-star" ? { ...item, quantity: 0 } : item
      ),
    };
    const state = cartReducer(stateWith0, decrementQuantity("yellow-star"));
    const item = state.items.find((i) => i.id === "yellow-star");
    expect(item?.quantity).toBe(0);
  });

  it("should update quantity to specific value", () => {
    const state = cartReducer(
      initialState,
      updateQuantity({ id: "terracotta-dot", quantity: 100 })
    );
    const item = state.items.find((i) => i.id === "terracotta-dot");
    expect(item?.quantity).toBe(100);
  });

  it("should remove item from cart", () => {
    const state = cartReducer(initialState, removeItem("ocean-wave"));
    expect(state.items).toHaveLength(3);
    expect(state.items.find((i) => i.id === "ocean-wave")).toBeUndefined();
  });

  it("should add a new tile", () => {
    const state = cartReducer(
      initialState,
      addNewTile({
        id: "blue-cross",
        name: "Blue Cross",
        price: 27,
        quantity: 10,
        pattern: "blue-cross",
        color: "#1e5fa0",
        accentColor: "#dce8f5",
      })
    );
    expect(state.items).toHaveLength(5);
    expect(state.items.find((i) => i.id === "blue-cross")).toBeTruthy();
  });

  it("should not add duplicate tiles", () => {
    const state = cartReducer(
      initialState,
      addNewTile({
        id: "ocean-wave",
        name: "Ocean Wave",
        price: 28,
        quantity: 10,
        pattern: "ocean-wave",
        color: "#2a5fa8",
        accentColor: "#e8e0cc",
      })
    );
    expect(state.items).toHaveLength(4);
  });
});

describe("Cart Calculations", () => {
  // 150*28 + 75*30 + 200*26 + 50*29 = 4200 + 2250 + 5200 + 1450 = 13100
  const expectedSubtotal = 150 * 28 + 75 * 30 + 200 * 26 + 50 * 29;

  it("should calculate subtotal correctly", () => {
    const subtotal = selectSubtotal({ cart: initialState });
    expect(subtotal).toBe(expectedSubtotal);
  });

  it("should have free shipping when subtotal > $500", () => {
    // subtotal is 13100, should be free
    const state = cartReducer(initialState, incrementQuantity("ocean-wave"));
    const shipping = selectShipping({ cart: state });
    expect(shipping).toBe(0);
  });

  it("should charge $25 shipping when subtotal <= $500", () => {
    const lowState: CartState = {
      items: [
        {
          id: "yellow-star",
          name: "Yellow Star",
          price: 29,
          quantity: 1,
          pattern: "yellow-star",
          color: "#d4a017",
          accentColor: "#f5ecd5",
        },
      ],
      shippingCost: 25,
    };
    const shipping = selectShipping({ cart: lowState });
    expect(shipping).toBe(25);
  });

  it("should calculate grand total correctly", () => {
    const grandTotal = selectGrandTotal({ cart: initialState });
    expect(grandTotal).toBe(expectedSubtotal + initialState.shippingCost);
  });

  it("should update shipping after quantity change to trigger free shipping threshold", () => {
    // Start with 1 item at low qty
    const lowState: CartState = {
      items: [
        {
          id: "test",
          name: "Test",
          price: 100,
          quantity: 4,
          pattern: "ocean-wave",
          color: "#000",
          accentColor: "#fff",
        },
      ],
      shippingCost: 25,
    };
    // Subtotal = 400 → shipping = 25
    expect(selectSubtotal({ cart: lowState })).toBe(400);
    expect(selectShipping({ cart: lowState })).toBe(25);

    // Increment to push over 500
    const newState = cartReducer(lowState, updateQuantity({ id: "test", quantity: 6 }));
    // Subtotal = 600 → shipping = 0
    expect(selectSubtotal({ cart: newState })).toBe(600);
    expect(selectShipping({ cart: newState })).toBe(0);
    expect(selectGrandTotal({ cart: newState })).toBe(600);
  });
});

describe("Checkout Validation", () => {
  const { validateForm } = require("@/store/checkoutSlice");
  const checkoutReducer = require("@/store/checkoutSlice").default;

  it("should report errors for empty required fields", () => {
    const state = checkoutReducer(undefined, validateForm());
    expect(state.errors.name).toBeTruthy();
    expect(state.errors.email).toBeTruthy();
    expect(state.errors.phone).toBeTruthy();
    expect(state.errors.address).toBeTruthy();
  });

  it("should reject invalid email", () => {
    const { updateCustomer } = require("@/store/checkoutSlice");
    let state = checkoutReducer(undefined, updateCustomer({ email: "notanemail" }));
    state = checkoutReducer(state, validateForm());
    expect(state.errors.email).toBeTruthy();
  });

  it("should accept valid email", () => {
    const { updateCustomer } = require("@/store/checkoutSlice");
    let state = checkoutReducer(undefined, updateCustomer({ 
      name: "John", phone: "123", email: "john@example.com", address: "123 St" 
    }));
    state = checkoutReducer(state, validateForm());
    expect(state.errors.email).toBeUndefined();
  });

  it("should validate card number for credit method", () => {
    const { updateCustomer, updatePayment } = require("@/store/checkoutSlice");
    let state = checkoutReducer(undefined, updateCustomer({
      name: "John", phone: "123", email: "john@example.com", address: "123 St"
    }));
    state = checkoutReducer(state, updatePayment({ method: "credit", cardNumber: "1234", expiration: "12/25", cvv: "123" }));
    state = checkoutReducer(state, validateForm());
    expect(state.errors.cardNumber).toBeTruthy();
  });
});
