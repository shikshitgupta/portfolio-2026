import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shikshit Gupta | AI Engineer",
  description:
    "Portfolio of Shikshit Gupta, a Senior AI Engineer building LLM systems, data products, and production software.",
  icons: {
    icon: "/assets/logo.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
