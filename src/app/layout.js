import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://mtnptech.com"),
  title: {
    default: "Micro Technologies | IT Solutions & Services",
    template: "%s | Micro Technologies",
  },
  description:
    "Your trusted partner for innovative IT solutions. Web development, mobile apps, cloud services, DevOps, AI/ML, IoT, and more. Transform your business with cutting-edge technology.",
  keywords: [
    "IT solutions",
    "web development",
    "mobile apps",
    "cloud services",
    "DevOps",
    "AI",
    "machine learning",
    "IoT",
    "Bhopal",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mtnptech.com",
    title: "Micro Technologies | IT Solutions & Services",
    description:
      "Your trusted partner for innovative IT solutions. Web development, mobile apps, cloud services, DevOps, AI/ML, IoT, and more.",
    siteName: "Micro Technologies",
    images: [
      {
        url: "/micro-technologies-logo.png",
        width: 1200,
        height: 630,
        alt: "Micro Technologies Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Micro Technologies | IT Solutions & Services",
    description:
      "Your trusted partner for innovative IT solutions. Web development, mobile apps, cloud services, and AI.",
    images: ["/micro-technologies-logo.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
