"use client";
import React from "react";
import { updateCustomer, selectCustomer, selectErrors } from "@/store/checkoutSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

export const MobileCustomerInfo: React.FC = () => {
  const dispatch = useAppDispatch();
  const customer = useAppSelector(selectCustomer);
  const errors = useAppSelector(selectErrors);

  return (
    <div className="px-1 pt-4 pb-2 space-y-3">
      {/* CUSTOMER NAME: ________________ */}
      <div className="flex items-baseline gap-2">
        <span className="text-[11px] font-black uppercase tracking-wide whitespace-nowrap shrink-0 text-kiln-dark">
          Customer Name:
        </span>
        <div className="flex-1">
          <input
            type="text"
            value={customer.name}
            onChange={(e) => dispatch(updateCustomer({ name: e.target.value }))}
            className={`w-full border-b-2 bg-transparent text-sm font-mono focus:outline-none focus:border-kiln-teal transition-colors pb-0.5 ${
              errors.name ? "border-kiln-red" : "border-kiln-dark"
            }`}
          />
          {errors.name && (
            <p className="text-[9px] text-kiln-red font-bold mt-0.5">{errors.name}</p>
          )}
        </div>
      </div>

      {/* PHONE: ________ EMAIL: ________ */}
      <div className="flex items-baseline gap-3">
        <div className="flex items-baseline gap-2 flex-1 min-w-0">
          <span className="text-[11px] font-black uppercase tracking-wide whitespace-nowrap shrink-0 text-kiln-dark">
            Phone:
          </span>
          <div className="flex-1 min-w-0">
            <input
              type="tel"
              value={customer.phone}
              onChange={(e) => dispatch(updateCustomer({ phone: e.target.value }))}
              className={`w-full border-b-2 bg-transparent text-sm font-mono focus:outline-none focus:border-kiln-teal transition-colors pb-0.5 ${
                errors.phone ? "border-kiln-red" : "border-kiln-dark"
              }`}
            />
            {errors.phone && (
              <p className="text-[9px] text-kiln-red font-bold mt-0.5">{errors.phone}</p>
            )}
          </div>
        </div>
        <div className="flex items-baseline gap-2 flex-1 min-w-0">
          <span className="text-[11px] font-black uppercase tracking-wide whitespace-nowrap shrink-0 text-kiln-dark">
            Email:
          </span>
          <div className="flex-1 min-w-0">
            <input
              type="email"
              value={customer.email}
              onChange={(e) => dispatch(updateCustomer({ email: e.target.value }))}
              className={`w-full border-b-2 bg-transparent text-sm font-mono focus:outline-none focus:border-kiln-teal transition-colors pb-0.5 ${
                errors.email ? "border-kiln-red" : "border-kiln-dark"
              }`}
            />
            {errors.email && (
              <p className="text-[9px] text-kiln-red font-bold mt-0.5">{errors.email}</p>
            )}
          </div>
        </div>
      </div>

      {/* SHIPPING ADDRESS: ________________ */}
      <div className="flex items-baseline gap-2">
        <span className="text-[11px] font-black uppercase tracking-wide whitespace-nowrap shrink-0 text-kiln-dark">
          Shipping Address:
        </span>
        <div className="flex-1">
          <input
            type="text"
            value={customer.address}
            onChange={(e) => dispatch(updateCustomer({ address: e.target.value }))}
            className={`w-full border-b-2 bg-transparent text-sm font-mono focus:outline-none focus:border-kiln-teal transition-colors pb-0.5 ${
              errors.address ? "border-kiln-red" : "border-kiln-dark"
            }`}
          />
          {errors.address && (
            <p className="text-[9px] text-kiln-red font-bold mt-0.5">{errors.address}</p>
          )}
        </div>
      </div>

      {/* Divider */}
      <div className="border-b border-kiln-dark/30 mt-1" />
    </div>
  );
};
