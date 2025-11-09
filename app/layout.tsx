import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "c00lkiddtech Arcade",
  description:
    "Play unblocked web classics like Slope, Cookie Clicker, and more in a fast Vercel-powered arcade.",
  openGraph: {
    title: "c00lkiddtech Arcade",
    description:
      "Play unblocked web classics like Slope, Cookie Clicker, and more in a fast Vercel-powered arcade.",
    url: "https://c00lkiddtech.vercel.app",
    siteName: "c00lkiddtech Arcade",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "c00lkiddtech Arcade",
    description:
      "Play unblocked web classics like Slope, Cookie Clicker, and more in a fast Vercel-powered arcade."
  }
};

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <footer
          style={{
            padding: "2rem 1.5rem",
            textAlign: "center",
            color: "rgba(148, 163, 184, 0.75)",
            fontSize: "0.85rem"
          }}
        >
          Built with ❤️ for the c00lkiddtech community. New games arrive regularly—bookmark us!
        </footer>
      </body>
    </html>
  );
}
