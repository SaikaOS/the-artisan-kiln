"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  updateCustomer,
  updatePayment,
  validateForm,
  selectCustomer,
  selectPayment,
  selectErrors,
} from "@/store/checkoutSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { CustomerInfo } from "@/types";

interface MobilePaymentSectionProps {
  onOrderPlaced: () => void;
  orderPlaced: boolean;
}

// PayPal SVG logo
const PayPalLogo = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-6" fill="none">
    <path d="M7.5 19H5l1.5-10h4c2 0 3.5 1 3.2 3-0.3 2-2 3-4 3H8.5L7.5 19z" fill="#003087" />
    <path d="M10 9H8l-0.5 3h2c1 0 1.8-0.5 2-1.5C11.7 9.5 11 9 10 9z" fill="#009cde" />
    <path d="M11 14H8.5l-1 6H5l2-13h5c2.5 0 4 1.2 3.5 3.8-0.5 2.5-2.5 3.2-4.5 3.2z" fill="#009cde" opacity="0.8" />
  </svg>
);

// Bank icon
const BankIcon = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
    <path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M8 10v11M12 10v11M16 10v11M20 10v11" stroke="#2a2318" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const MobilePaymentSection: React.FC<MobilePaymentSectionProps> = ({
  onOrderPlaced,
  orderPlaced,
}) => {
  const dispatch = useAppDispatch();
  const customer = useAppSelector(selectCustomer);
  const payment = useAppSelector(selectPayment);
  const errors = useAppSelector(selectErrors);

  const formatCard = (v: string) => {
    const digits = v.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };
  const formatExpiry = (v: string) => {
    const digits = v.replace(/\D/g, "").slice(0, 4);
    if (digits.length > 2) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const handlePlaceOrder = () => {
    dispatch(validateForm());
    // check after dispatch – errors are updated synchronously by reducer
    setTimeout(() => {
      const currentErrors = document.querySelectorAll("[data-error]");
      if (currentErrors.length === 0) onOrderPlaced();
    }, 50);
  };

  const paymentOptions = [
    {
      method: "credit" as const,
      label: "Credit/Debit Card"
    },
    {
      method: "paypal" as const,
      label: "PayPal",
      icon: <PayPalLogo />,
    },
    {
      method: "apple-pay" as const,
      label: "Apple Pay",
      icon: (
        <div className="border border-kiln-dark/30 rounded px-2 py-0.5 flex items-center gap-1">
          <span className="text-sm leading-none"></span>
          <span className="text-[11px] font-semibold tracking-tight">Pay</span>
        </div>
      ),
    },
    {
      method: "bank-transfer" as const,
      label: "Bank Transfer",
      icon: <BankIcon />,
    },
  ];

  return (
    <div className="space-y-0">
      {/* SELECT PAYMENT METHOD header */}
      <div className="border-2 border-kiln-dark inline-block px-2 py-1.5 mb-0">
        <span className="text-[11px] font-black uppercase tracking-wide text-kiln-dark">
          Select Payment Method:
        </span>
      </div>

      {/* 4-column payment grid with outer border */}
      <div className="border-2 border-kiln-dark border-t-0 grid grid-cols-4">
        {paymentOptions.map(({ method, label, icon }, idx) => (
          <label
            key={method}
            className={`flex flex-col items-center gap-1.5 p-2 cursor-pointer transition-all relative ${
              idx < 3 ? "border-r-2 border-kiln-dark" : ""
            } ${
              payment.method === method
                ? "bg-kiln-teal/10"
                : "bg-kiln-cream hover:bg-kiln-parchment"
            }`}
          >
            <div className="flex items-center gap-1 self-start">
              <input
                type="radio"
                name="mobile-payment"
                value={method}
                checked={payment.method === method}
                onChange={() => dispatch(updatePayment({ method }))}
                className="w-3.5 h-3.5 accent-kiln-dark"
              />
            </div>
            <div className="flex flex-col items-center gap-1">
              {icon}
              <span className="text-[9px] font-black uppercase text-center leading-tight text-kiln-dark">
                {label}
              </span>
            </div>
          </label>
        ))}
      </div>

      {/* Credit card fields — shown below grid when selected */}
      <AnimatePresence>
        {payment.method === "credit" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-2 border-t-0 border-kiln-dark bg-white p-3 space-y-2 overflow-hidden"
          >
            <div className="flex items-center gap-1.5 mb-1">
              <div className="w-9 h-6 bg-[#1a1f71] rounded text-white text-[8px] font-black flex items-center justify-center">VISA</div>
              <div className="w-9 h-6 rounded-full" style={{ background: "radial-gradient(circle at 65%, #f79e1b 30%, #eb001b 70%)" }} />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase text-kiln-dark">Card Number:</label>
              <input
                type="text"
                value={payment.cardNumber}
                onChange={(e) => dispatch(updatePayment({ cardNumber: formatCard(e.target.value) }))}
                placeholder="1234 5678 9012 3456"
                className={`w-full border-b-2 bg-transparent text-sm font-mono focus:outline-none focus:border-kiln-teal pb-0.5 mt-0.5 ${errors.cardNumber ? "border-kiln-red" : "border-kiln-dark"}`}
              />
              {errors.cardNumber && <p data-error className="text-[9px] text-kiln-red font-bold">{errors.cardNumber}</p>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-black uppercase text-kiln-dark">Expiration:</label>
                <input
                  type="text"
                  value={payment.expiration}
                  onChange={(e) => dispatch(updatePayment({ expiration: formatExpiry(e.target.value) }))}
                  placeholder="MM/YY"
                  className={`w-full border-b-2 bg-transparent text-sm font-mono focus:outline-none focus:border-kiln-teal pb-0.5 mt-0.5 ${errors.expiration ? "border-kiln-red" : "border-kiln-dark"}`}
                />
                {errors.expiration && <p data-error className="text-[9px] text-kiln-red font-bold">{errors.expiration}</p>}
              </div>
              <div>
                <label className="text-[10px] font-black uppercase text-kiln-dark">CVV:</label>
                <input
                  type="text"
                  value={payment.cvv}
                  onChange={(e) => dispatch(updatePayment({ cvv: e.target.value.replace(/\D/g, "").slice(0, 4) }))}
                  placeholder="123"
                  className={`w-full border-b-2 bg-transparent text-sm font-mono focus:outline-none focus:border-kiln-teal pb-0.5 mt-0.5 ${errors.cvv ? "border-kiln-red" : "border-kiln-dark"}`}
                />
                {errors.cvv && <p data-error className="text-[9px] text-kiln-red font-bold">{errors.cvv}</p>}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project Name / Notes */}
      <div className="mt-4 border-2 border-kiln-dark p-3 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          {/* small tile icon */}
          <div className="w-5 h-5 border border-kiln-dark/40 overflow-hidden shrink-0">
            <div className="w-full h-full bg-kiln-dark/10" />
          </div>
          <div className="flex items-baseline gap-2 flex-1">
            <span className="text-[11px] font-black uppercase tracking-wide whitespace-nowrap shrink-0 text-kiln-dark">
              Project Name / Notes:
            </span>
            <input
              type="text"
              value={customer.projectNotes}
              onChange={(e) => dispatch(updateCustomer({ projectNotes: e.target.value } as Partial<CustomerInfo>))}
              className="flex-1 border-b-2 border-kiln-dark bg-transparent text-sm font-mono focus:outline-none focus:border-kiln-teal pb-0.5 min-w-0"
            />
          </div>
        </div>
        {/* second notes line */}
        <input
          type="text"
          placeholder=""
          className="w-full border-b-2 border-kiln-dark bg-transparent text-sm font-mono focus:outline-none focus:border-kiln-teal pb-0.5"
        />
      </div>

      {/* Place Order Button */}
      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        onClick={handlePlaceOrder}
        className="w-full bg-kiln-blue text-white font-black uppercase text-sm tracking-widest py-3.5 hover:bg-kiln-blue/90 transition-colors mt-4"
      >
        Place Secure Order
      </motion.button>

      {/* Success */}
      <AnimatePresence>
        {orderPlaced && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border-2 border-kiln-teal bg-kiln-teal/10 p-3 text-center mt-2"
          >
            <p className="text-sm font-black text-kiln-teal uppercase">✓ Order Placed!</p>
            <p className="text-xs text-kiln-dark/70 mt-1">Confirmation sent to {customer.email}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


