'use client'

import React from 'react'
import { Facebook, Instagram, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold">A</span>
              </div>
              <span className="text-lg font-bold">APEX</span>
            </div>
            <p className="text-muted-foreground text-sm">Elite fitness training. Proven results. Transform today.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold uppercase mb-4">Training</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-accent transition">Programs</a></li>
              <li><a href="#" className="hover:text-accent transition">Classes</a></li>
              <li><a href="#" className="hover:text-accent transition">Pricing</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold uppercase mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-accent transition">About</a></li>
              <li><a href="#" className="hover:text-accent transition">Contact</a></li>
              <li><a href="#" className="hover:text-accent transition">Careers</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold uppercase mb-4">Follow</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-accent/10 border border-accent rounded flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-accent/10 border border-accent rounded flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-accent/10 border border-accent rounded flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition">
                <Twitter size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; 2025 APEX Fitness. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-accent transition">Privacy</a>
            <a href="#" className="hover:text-accent transition">Terms</a>
            <a href="#" className="hover:text-accent transition">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
