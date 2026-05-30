"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  updateCustomer,
  updatePayment,
  validateForm,
  selectCustomer,
  selectPayment,
  selectErrors,
  selectIsValid,
} from "@/store/checkoutSlice";
import {
  selectSubtotal,
  selectShipping,
  selectGrandTotal,
} from "@/store/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

interface FormFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  className?: string;
}

const FormField: React.FC<FormFieldProps> = ({
  label,
  value,
  onChange,
  error,
  placeholder = "",
  type = "text",
  className = "",
}) => (
  <div className={`flex flex-col gap-0.5 ${className}`}>
    <label className="text-[10px] font-black uppercase tracking-wide text-kiln-dark">
      {label}:
    </label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`border-b-2 bg-transparent px-0.5 py-0.5 text-sm font-mono focus:outline-none focus:border-kiln-teal transition-colors ${
        error ? "border-kiln-red" : "border-kiln-dark"
      }`}
    />
    {error && (
      <motion.span
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-[9px] text-kiln-red font-bold"
      >
        {error}
      </motion.span>
    )}
  </div>
);

export const CheckoutForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const customer = useAppSelector(selectCustomer);
  const payment = useAppSelector(selectPayment);
  const errors = useAppSelector(selectErrors);
  const isValid = useAppSelector(selectIsValid);
  const subtotal = useAppSelector(selectSubtotal);
  const shipping = useAppSelector(selectShipping);
  const grandTotal = useAppSelector(selectGrandTotal);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handlePlaceOrder = () => {
    dispatch(validateForm());
    if (isValid && Object.keys(errors).length === 0) {
      setOrderPlaced(true);
    }
  };

  // Format card number with spaces
  const formatCard = (v: string) => {
    const digits = v.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  // Format expiration MM/YY
  const formatExpiry = (v: string) => {
    const digits = v.replace(/\D/g, "").slice(0, 4);
    if (digits.length > 2) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  return (
    <div className="border-2 border-kiln-dark bg-kiln-cream">
      {/* Header */}
      <div className="border-b-2 border-kiln-dark bg-white px-4 py-2">
        <h2 className="font-black uppercase text-sm tracking-wider font-display text-kiln-dark">
          Order Summary
        </h2>
      </div>

      <div className="p-4 space-y-4">
        {/* Customer Info */}
        <div className="space-y-2">
          <FormField
            label="Customer Name"
            value={customer.name}
            onChange={(v) => dispatch(updateCustomer({ name: v }))}
            error={errors.name}
          />
          <div className="grid grid-cols-2 gap-3">
            <FormField
              label="Phone"
              value={customer.phone}
              onChange={(v) => dispatch(updateCustomer({ phone: v }))}
              error={errors.phone}
              type="tel"
            />
            <FormField
              label="Email"
              value={customer.email}
              onChange={(v) => dispatch(updateCustomer({ email: v }))}
              error={errors.email}
              type="email"
            />
          </div>
          <FormField
            label="Shipping Address"
            value={customer.address}
            onChange={(v) => dispatch(updateCustomer({ address: v }))}
            error={errors.address}
          />
          <FormField
            label="Project Notes"
            value={customer.projectNotes}
            onChange={(v) => dispatch(updateCustomer({ projectNotes: v }))}
          />
        </div>

        {/* Totals */}
        <div className="border-t border-kiln-dark/30 pt-3 space-y-1 text-[11px] font-bold uppercase">
          <div className="flex justify-between items-center">
            <span>Subtotal:</span>
            <span className="font-mono border border-kiln-dark px-1.5 py-0.5">
              [ ${subtotal.toFixed(2)} ]
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span>Shipping:</span>
            <span className="font-mono border border-kiln-dark px-1.5 py-0.5">
              [ {shipping === 0 ? "$0.00" : `$${shipping.toFixed(2)}`} ]
            </span>
          </div>
          {shipping === 0 && (
            <p className="text-[9px] text-kiln-teal font-bold text-right">
              ✓ Free shipping on orders over $500!
            </p>
          )}
          <div className="flex justify-between items-center border-t border-kiln-dark/30 pt-1">
            <span className="font-black">Grand Total:</span>
            <span className="font-mono border-2 border-kiln-dark px-1.5 py-0.5 font-black">
              [ ${grandTotal.toFixed(2)} ]
            </span>
          </div>
        </div>

        {/* Payment Method */}
        <div className="border-t border-kiln-dark/30 pt-3">
          <div className="border-2 border-kiln-dark bg-white inline-block px-2 py-1 mb-3">
            <span className="text-[10px] font-black uppercase tracking-wide">
              Select Payment Method:
            </span>
          </div>

          {/* Payment options */}
          <div className="grid grid-cols-2 gap-2 mb-3">
            {[
              { method: "credit" as const, label: "Credit/Debit Card"},
              { method: "paypal" as const, label: "PayPal", icon: "🅿" },
              { method: "apple-pay" as const, label: "Apple Pay", icon: "🍎" },
              { method: "bank-transfer" as const, label: "Bank Transfer", icon: "🏦" },
            ].map(({ method, label, icon }) => (
              <label
                key={method}
                className={`flex items-center gap-2 border-2 p-2 cursor-pointer transition-all ${
                  payment.method === method
                    ? "border-kiln-teal bg-kiln-teal/5"
                    : "border-kiln-dark/30 hover:border-kiln-dark"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value={method}
                  checked={payment.method === method}
                  onChange={() => dispatch(updatePayment({ method }))}
                  className="accent-kiln-teal"
                />
                <span className="text-base">{icon}</span>
                <span className="text-[10px] font-bold uppercase leading-tight">{label}</span>
              </label>
            ))}
          </div>

          {/* Credit Card Fields */}
          <AnimatePresence>
            {payment.method === "credit" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="border-2 border-kiln-dark bg-white p-3 space-y-2 overflow-hidden"
              >
                {/* Card logos */}
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex gap-1">
                    <div className="w-8 h-5 bg-[#1a1f71] rounded text-white text-[7px] font-black flex items-center justify-center">VISA</div>
                    <div className="w-8 h-5 bg-[#eb001b] rounded-full" style={{background: "radial-gradient(circle at 60%, #f79e1b, #eb001b 60%)"}} />
                  </div>
                </div>

                <FormField
                  label="Card Number"
                  value={payment.cardNumber}
                  onChange={(v) =>
                    dispatch(updatePayment({ cardNumber: formatCard(v) }))
                  }
                  error={errors.cardNumber}
                  placeholder="1234 5678 9012 3456"
                />

                <div className="grid grid-cols-2 gap-3">
                  <FormField
                    label="Expiration"
                    value={payment.expiration}
                    onChange={(v) =>
                      dispatch(updatePayment({ expiration: formatExpiry(v) }))
                    }
                    error={errors.expiration}
                    placeholder="MM/YY"
                  />
                  <FormField
                    label="CVV"
                    value={payment.cvv}
                    onChange={(v) =>
                      dispatch(updatePayment({ cvv: v.replace(/\D/g, "").slice(0, 4) }))
                    }
                    error={errors.cvv}
                    placeholder="123"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* PayPal */}
          <AnimatePresence>
            {payment.method === "paypal" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="border-2 border-kiln-dark bg-[#003087] text-white p-3 text-center overflow-hidden"
              >
                <p className="text-sm font-bold">You will be redirected to PayPal</p>
                <p className="text-xs opacity-70 mt-1">Complete your purchase securely</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Apple Pay */}
          <AnimatePresence>
            {payment.method === "apple-pay" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="border-2 border-kiln-dark bg-black text-white p-3 text-center overflow-hidden"
              >
                <p className="text-sm font-bold">🍎 Pay</p>
                <p className="text-xs opacity-70 mt-1">Touch ID or Face ID to confirm</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bank Transfer */}
          <AnimatePresence>
            {payment.method === "bank-transfer" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="border-2 border-kiln-dark bg-white p-3 overflow-hidden"
              >
                <p className="text-xs font-bold uppercase mb-1">Bank Details:</p>
                <p className="text-xs font-mono">IBAN: GB82 WEST 1234 5698 7654 32</p>
                <p className="text-xs font-mono">BIC: WESTGB22</p>
                <p className="text-[10px] text-kiln-dark/60 mt-1">Reference: Your order number</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Place Order Button */}
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={handlePlaceOrder}
          className="w-full bg-kiln-blue text-white font-black uppercase text-sm tracking-widest py-3 hover:bg-kiln-blue/90 transition-colors border-2 border-kiln-dark"
        >
          Place Secure Order
        </motion.button>

        {/* Success Message */}
        <AnimatePresence>
          {orderPlaced && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-kiln-teal/10 border-2 border-kiln-teal p-3 text-center"
            >
              <p className="text-sm font-black text-kiln-teal uppercase">
                ✓ Order Placed Successfully!
              </p>
              <p className="text-xs text-kiln-dark/70 mt-1">
                We will send confirmation to {customer.email}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Validation errors summary */}
        {Object.keys(errors).length > 0 && !orderPlaced && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-kiln-red/10 border border-kiln-red p-2"
          >
            <p className="text-[10px] font-bold text-kiln-red uppercase">
              Please fix the errors above to continue.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};
