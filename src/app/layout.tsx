import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UniConvert – Kalkulator Konversi Unit & Mata Uang",
  description:
    "Konversi suhu, berat, panjang, dan mata uang secara real-time. Kurs dan rumus statis, tanpa API.",
  keywords: ["konversi", "kalkulator", "suhu", "mata uang", "berat", "panjang"],
  authors: [{ name: "UniConvert" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
