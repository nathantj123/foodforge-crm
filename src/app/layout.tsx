import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FoodForge CRM",
  description: "Premium retail and food-service CRM for food manufacturing teams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
