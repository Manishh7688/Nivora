"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="NIVORA"
              width={56}
              height={56}
              className="object-contain"
              priority
            />
            <div className="hidden sm:block">
              <div className="text-xl font-bold font-serif text-maroon tracking-wide leading-tight">
                NIVORA
              </div>
              <span className="text-xs text-gold font-medium">Hospitality Amenities</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-maroon font-medium transition-colors">Home</Link>
            <Link href="/about" className="text-foreground hover:text-maroon font-medium transition-colors">About Us</Link>
            <Link href="/products" className="text-foreground hover:text-maroon font-medium transition-colors">Products</Link>
            <Link href="/contact" className="text-foreground hover:text-maroon font-medium transition-colors">Contact</Link>
            <Link
              href="/contact"
              className="bg-maroon text-white px-5 py-2.5 rounded-full font-medium hover:bg-maroon/90 transition-all shadow-md"
            >
              Get Quote
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-maroon"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block py-2 text-foreground hover:text-maroon" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/about" className="block py-2 text-foreground hover:text-maroon" onClick={() => setIsOpen(false)}>About Us</Link>
            <Link href="/products" className="block py-2 text-foreground hover:text-maroon" onClick={() => setIsOpen(false)}>Products</Link>
            <Link href="/contact" className="block py-2 text-foreground hover:text-maroon" onClick={() => setIsOpen(false)}>Contact</Link>
            <Link href="/contact" className="block mt-2 bg-maroon text-white text-center py-2.5 rounded-full" onClick={() => setIsOpen(false)}>
              Get Quote
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
