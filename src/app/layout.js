import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "American Dream | The Digideck",
  description: "A cloud-based immersion framework for the ultimate commercial real estate presentation.",
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className={`${inter.variable}`}>
        <div className="zine-grain"></div>
        {children}
      </body>
    </html>
  );
}
