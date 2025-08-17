import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/layout/Navigation";
import Script from "next/script";
import { Inter } from "next/font/google";
import { AuthProvider } from "@/contexts/AuthContext";
import AuthErrorBoundary from "@/components/auth/AuthErrorBoundary";

export const metadata: Metadata = {
  title: "Sesuaisunnah.com - Platform Digital Islami",
  description: "Bergabunglah dengan komunitas muslim untuk belajar, berbagi, dan berkontribusi dalam kebaikan",
  keywords: ["islamic", "app", "muslim", "community", "events", "ebooks", "donation"],
  authors: [{ name: "Sesuaisunnah.com" }],
  viewport: "width=device-width, initial-scale=1",
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-theme="islamic">
      <body className={`antialiased ${inter.variable}`}>
        <AuthErrorBoundary>
          <AuthProvider>
            <div className="relative mb-[67px]">
              {children}
              <Navigation />
            </div>
          </AuthProvider>
        </AuthErrorBoundary>
        <Script src="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/js/all.min.js" />
      </body>
    </html>
  );
}
