import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CheckoutState, CustomerInfo, PaymentInfo } from "@/types";

const initialState: CheckoutState = {
  customer: {
    name: "",
    phone: "",
    email: "",
    address: "",
    projectNotes: "",
  },
  payment: {
    method: "credit",
    cardNumber: "",
    expiration: "",
    cvv: "",
  },
  errors: {},
};

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateCardNumber(card: string): boolean {
  const digits = card.replace(/\s/g, "");
  return /^\d{16}$/.test(digits);
}

function validateExpiration(exp: string): boolean {
  return /^(0[1-9]|1[0-2])\/\d{2}$/.test(exp);
}

function validateCvv(cvv: string): boolean {
  return /^\d{3,4}$/.test(cvv);
}

export const checkoutSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    updateCustomer(state, action: PayloadAction<Partial<CustomerInfo>>) {
      state.customer = { ...state.customer, ...action.payload };
      // Clear related errors
      const keys = Object.keys(action.payload) as (keyof CustomerInfo)[];
      keys.forEach((k) => delete state.errors[k]);
    },
    updatePayment(state, action: PayloadAction<Partial<PaymentInfo>>) {
      state.payment = { ...state.payment, ...action.payload };
      const keys = Object.keys(action.payload) as (keyof PaymentInfo)[];
      keys.forEach((k) => delete state.errors[k]);
    },
    validateForm(state) {
      const errors: Record<string, string> = {};
      if (!state.customer.name.trim()) errors.name = "Name is required";
      if (!state.customer.email.trim()) {
        errors.email = "Email is required";
      } else if (!validateEmail(state.customer.email)) {
        errors.email = "Enter a valid email address";
      }
      if (!state.customer.phone.trim()) errors.phone = "Phone is required";
      if (!state.customer.address.trim())
        errors.address = "Shipping address is required";

      if (state.payment.method === "credit") {
        if (!state.payment.cardNumber.trim()) {
          errors.cardNumber = "Card number is required";
        } else if (!validateCardNumber(state.payment.cardNumber)) {
          errors.cardNumber = "Enter a valid 16-digit card number";
        }
        if (!state.payment.expiration.trim()) {
          errors.expiration = "Expiration is required";
        } else if (!validateExpiration(state.payment.expiration)) {
          errors.expiration = "Format: MM/YY";
        }
        if (!state.payment.cvv.trim()) {
          errors.cvv = "CVV is required";
        } else if (!validateCvv(state.payment.cvv)) {
          errors.cvv = "Enter 3-4 digits";
        }
      }

      state.errors = errors;
    },
    clearErrors(state) {
      state.errors = {};
    },
  },
});

export const { updateCustomer, updatePayment, validateForm, clearErrors } =
  checkoutSlice.actions;

export default checkoutSlice.reducer;

export const selectCustomer = (state: { checkout: CheckoutState }) =>
  state.checkout.customer;
export const selectPayment = (state: { checkout: CheckoutState }) =>
  state.checkout.payment;
export const selectErrors = (state: { checkout: CheckoutState }) =>
  state.checkout.errors;
export const selectIsValid = (state: { checkout: CheckoutState }) =>
  Object.keys(state.checkout.errors).length === 0;
