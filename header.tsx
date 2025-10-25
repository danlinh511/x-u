"use client"

import { useState } from "react"
import Link from "next/link"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">🐱</span>
            </div>
            <span className="font-bold text-xl text-foreground hidden sm:inline">Chăm Sóc Mèo</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            <Link href="#care" className="text-foreground hover:text-primary transition-colors">
              Chăm Sóc
            </Link>
            <Link href="#nutrition" className="text-foreground hover:text-primary transition-colors">
              Dinh Dưỡng
            </Link>
            <Link href="#health" className="text-foreground hover:text-primary transition-colors">
              Sức Khỏe
            </Link>
            <Link href="#contact" className="text-foreground hover:text-primary transition-colors">
              Liên Hệ
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-2">
            <Link href="#care" className="px-4 py-2 text-foreground hover:bg-secondary rounded-lg transition-colors">
              Chăm Sóc
            </Link>
            <Link
              href="#nutrition"
              className="px-4 py-2 text-foreground hover:bg-secondary rounded-lg transition-colors"
            >
              Dinh Dưỡng
            </Link>
            <Link href="#health" className="px-4 py-2 text-foreground hover:bg-secondary rounded-lg transition-colors">
              Sức Khỏe
            </Link>
            <Link href="#contact" className="px-4 py-2 text-foreground hover:bg-secondary rounded-lg transition-colors">
              Liên Hệ
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
