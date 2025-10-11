import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SOKONI - Food, Fashion | BEP - Entrepreneur, Business Mentorship",
  description: "SOKONI Black Entrepreneurship Program (SOKONI BEP) - A community platform to support, promote, and help black entrepreneurs reach their business goals.",
  authors: [{ name: "Kay Dotun @HelixBytes" }],
  keywords: ["black entrepreneurship", "business mentorship", "marketplace", "sokoni", "BEP", "Windsor Ontario"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Fancybox CSS */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@fancyapps/ui@5.0/dist/fancybox/fancybox.css"
        />
        {/* Twitter widgets */}
        <script async src="https://platform.twitter.com/widgets.js" charSet="utf-8"></script>
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
