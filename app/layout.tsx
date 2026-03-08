import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Family Dentist - Professional Dental Care in Andhra Pradesh",
  description: "Quality dental care for your entire family. Professional services, affordable pricing, and compassionate care in Subhramanyam Garu, Andhra Pradesh, India.",
  keywords: "dentist, family dentist, dental care, Andhra Pradesh, India, teeth cleaning, dental services",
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
