import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pathogen Atlas",
  description: "Explore the microscopic world of pathogens.",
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
