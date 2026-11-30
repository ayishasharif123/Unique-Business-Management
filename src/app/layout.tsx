import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Unique Business Management (UBM) — SaaS",
  description: "Manage Your Business. Grow Your Success.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#101817] text-gray-100 font-sans antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
