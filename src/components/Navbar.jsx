"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // For non-home pages, always use the "scrolled" styling
  const useScrolledStyle = !isHomePage || scrolled;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${useScrolledStyle ? "bg-white shadow-sm py-2" : "bg-transparent py-4"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className={`flex items-center justify-center transition-all duration-300`}>
              <span className=""><Image src="/micro-technologies-logo.png" alt="Micro Technologies Logo" width={30} height={30} /></span>
            </div>
            <span className={`font-bold text-xl transition-colors duration-300 ${useScrolledStyle ? "text-gray-900" : "text-white"}`}>
              Micro <span className="text-blue-500">Technologies</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`font-medium transition-colors duration-300 ${useScrolledStyle ? "text-gray-600 hover:text-blue-600" : "text-white/90 hover:text-white"}`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className={`font-semibold py-2.5 px-6 rounded-lg transition-all duration-300 ${useScrolledStyle ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-white text-gray-900 hover:bg-gray-100"}`}
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className={`md:hidden p-2 transition-colors ${useScrolledStyle ? "text-gray-600" : "text-white"}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className={`md:hidden border-t mt-2 ${useScrolledStyle ? "bg-white border-gray-200" : "bg-gray-900/95 backdrop-blur-lg border-white/10"}`}>
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block py-2 font-medium ${useScrolledStyle ? "text-gray-600 hover:text-blue-600" : "text-white/90 hover:text-white"}`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className={`block text-center mt-4 font-semibold py-3 px-6 rounded-lg ${useScrolledStyle ? "bg-blue-600 text-white" : "bg-white text-gray-900"}`}
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
