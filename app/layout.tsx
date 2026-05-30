import type { Metadata } from "next";
import "./globals.css";
import { ReduxProvider } from "./providers";

export const metadata: Metadata = {
  title: "Ceramic Tile Order Form — The Artisan Kiln",
  description: "Order handcrafted ceramic tiles from The Artisan Kiln. Browse our collections and use our interactive design tool.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
