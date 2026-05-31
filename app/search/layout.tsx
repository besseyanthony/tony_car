import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search Available Cars",
  description: "Browse and compare available rental vehicles. Filter by type, price, and features.",
};

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
