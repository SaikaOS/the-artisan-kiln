"use client";
import React, { useState } from "react";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { CartTable } from "@/app/components/cart/CartTable";
import { DesignTool } from "@/app/components/design-tool/DesignTool";
import { CheckoutForm } from "@/app/components/checkout/CheckoutForm";
import { MobileCustomerInfo } from "@/app/components/mobile/MobileCustomerInfo";
import { MobileCartTable } from "@/app/components/mobile/MobileCartTable";
import { MobilePaymentSection } from "@/app/components/mobile/MobilePaymentSection";
import { MobileFooter } from "@/app/components/mobile/MobileFooter";
import TilePatternSvg from "@/app/components/ui/TilePatternSvg";

export default function Home() {
  const [orderPlaced, setOrderPlaced] = useState(false);

  return (
    <div
      className="min-h-screen flex flex-col relative overflow-x-hidden"
      style={{ backgroundColor: "#f5edd8" }}
    >
      {/* Decorative side tiles - xl desktop only */}
      <div className="fixed top-32 left-0 opacity-50 pointer-events-none hidden xl:flex xl:flex-col gap-0 z-0">
        {(["ocean-wave", "terracotta-dot", "forest-fern", "yellow-star"] as const).map((p) => (
          <TilePatternSvg key={p} pattern={p} size={52} />
        ))}
      </div>
      <div className="fixed top-32 right-0 opacity-50 pointer-events-none hidden xl:flex xl:flex-col gap-0 z-0">
        {(["blue-cross", "gold-diamond", "teal-bird", "red-flower"] as const).map((p) => (
          <TilePatternSvg key={p} pattern={p} size={52} />
        ))}
      </div>

      <Header />

      <main className="flex-1 relative z-10">
        {/* ======================================================
            DESKTOP LAYOUT (lg+): 3-column grid
            Cart | Design Tool | Order Summary
        ====================================================== */}
        <div
          className="hidden lg:grid lg:gap-4 px-4 py-4 max-w-[1400px] mx-auto"
          style={{ gridTemplateColumns: "1fr 1fr 300px", height: "calc(100vh - 200px)" }}
        >
          {/* Left: Cart */}
          <div className="overflow-y-auto pr-1 min-h-0">
            <CartTable />
          </div>

          {/* Middle: Design Tool */}
          <div className="border-2 border-kiln-dark p-3 flex flex-col min-h-0 bg-white/30">
            <DesignTool />
          </div>

          {/* Right: Order Summary + Checkout */}
          <div className="overflow-y-auto min-h-0">
            <CheckoutForm />
          </div>
        </div>

        {/* ======================================================
            MOBILE LAYOUT (< lg): single column
            Matches design_mobile.png exactly:
            1. Customer info fields (name / phone+email / address)
            2. Cart table with qty brackets
            3. Payment method selector (4-col grid)
            4. Project notes
            5. Place order button
        ====================================================== */}
        <div className="lg:hidden px-3">
          {/* 1. Customer info */}
          <MobileCustomerInfo />

          {/* 2. Cart table */}
          <div className="mt-2">
            <MobileCartTable />
          </div>

          {/* 3 + 4 + 5. Payment / Notes / Button */}
          <div className="mt-4">
            <MobilePaymentSection
              orderPlaced={orderPlaced}
              onOrderPlaced={() => setOrderPlaced(true)}
            />
          </div>

          {/* Mobile footer */}
          <MobileFooter />
        </div>
      </main>

      {/* Desktop footer */}
      <div className="hidden lg:block">
        <Footer />
      </div>
    </div>
  );
}
