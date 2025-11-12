import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ShipFast Boilerplate - Launch Your Startup Fast",
  description: "A production-ready Next.js boilerplate with authentication, payments, email, and more. Ship your startup in days, not weeks.",
  keywords: ["nextjs", "boilerplate", "startup", "saas", "stripe", "authentication"],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "ShipFast Boilerplate",
    description: "Ship your startup in days, not weeks",
    type: "website",
    locale: "en_US",
    siteName: "ShipFast Boilerplate",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShipFast Boilerplate",
    description: "Ship your startup in days, not weeks",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
          <Toaster position="top-center" />
        </Providers>
      </body>
    </html>
  );
}
