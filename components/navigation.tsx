'use client'

import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-accent-foreground font-bold text-lg">A</span>
          </div>
          <span className="text-xl font-bold text-foreground">APEX</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#training" className="text-sm uppercase tracking-wider hover:text-accent transition">Training</a>
          <a href="#trainers" className="text-sm uppercase tracking-wider hover:text-accent transition">Trainers</a>
          <a href="#schedule" className="text-sm uppercase tracking-wider hover:text-accent transition">Schedule</a>
          <a href="#results" className="text-sm uppercase tracking-wider hover:text-accent transition">Results</a>
        </div>

        {/* CTA Button */}
        <button className="hidden md:flex items-center gap-2 px-6 py-2 bg-accent text-accent-foreground font-bold uppercase text-sm rounded hover:shadow-lg hover:shadow-accent/30 transition">
          Join Now
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <div className="flex flex-col gap-4 p-4">
            <a href="#training" className="text-sm uppercase tracking-wider hover:text-accent transition">Training</a>
            <a href="#trainers" className="text-sm uppercase tracking-wider hover:text-accent transition">Trainers</a>
            <a href="#schedule" className="text-sm uppercase tracking-wider hover:text-accent transition">Schedule</a>
            <a href="#results" className="text-sm uppercase tracking-wider hover:text-accent transition">Results</a>
            <button className="w-full px-4 py-2 bg-accent text-accent-foreground font-bold uppercase text-sm rounded hover:shadow-lg hover:shadow-accent/30 transition">
              Join Now
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
