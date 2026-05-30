"use client";
import React from "react";
import { motion } from "framer-motion";

interface FormFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  className?: string;
  inline?: boolean; // label + input on same line (mobile design style)
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  value,
  onChange,
  error,
  placeholder = "",
  type = "text",
  className = "",
  inline = false,
}) => (
  <div className={`${className}`}>
    {inline ? (
      <div className="flex items-baseline gap-1">
        <label className="text-[11px] font-black uppercase tracking-wide text-kiln-dark whitespace-nowrap shrink-0">
          {label}:
        </label>
        <div className="flex-1 flex flex-col">
          <input
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className={`flex-1 border-b-2 bg-transparent px-0.5 py-0.5 text-sm font-mono focus:outline-none focus:border-kiln-teal transition-colors min-w-0 ${
              error ? "border-kiln-red" : "border-kiln-dark"
            }`}
          />
          {error && (
            <motion.span
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[9px] text-kiln-red font-bold mt-0.5"
            >
              {error}
            </motion.span>
          )}
        </div>
      </div>
    ) : (
      <div className="flex flex-col gap-0.5">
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
    )}
  </div>
);
