import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { BookingProvider } from "@/lib/context/booking-context";
import { ExitIntentModal } from "@/components/layout/exit-intent-modal";
import { brand } from "@/lib/brand";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: `${brand.name} — Premium Car Rentals`,
    template: `%s | ${brand.name}`,
  },
  description:
    "Rent premium vehicles at the best prices. Free cancellation, no hidden fees, and 24/7 support. Book your car in minutes.",
  openGraph: {
    title: `${brand.name} — Premium Car Rentals`,
    description:
      "Rent premium vehicles at the best prices. Free cancellation, no hidden fees, and 24/7 support.",
    type: "website",
    locale: "en_US",
    siteName: brand.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <BookingProvider>
          <Header />
          {children}
          <Footer />
          <ExitIntentModal />
        </BookingProvider>
      </body>
    </html>
  );
}
