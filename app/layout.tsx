import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GPA Calculator",
  description: "Calculate your GPA easily and quickly",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Header يظهر في كل الصفحات */}
        <Header />

        {/* المحتوى الأساسي لكل الصفحات */}
        <main className="min-h-screen bg-gray-50">
          <div className="max-w-5xl mx-auto p-4">{children}</div>
        </main>
      </body>
    </html>
  );
}
