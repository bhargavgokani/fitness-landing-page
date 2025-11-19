'use client'

import React from 'react'
import { ArrowRight, Zap } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-24 px-4 bg-background relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 rounded-full mb-8">
          <Zap size={16} className="text-accent" />
          <span className="text-sm uppercase tracking-wider text-accent font-semibold">Limited Time Offer</span>
        </div>

        {/* Main Content */}
        <h2 className="text-5xl md:text-6xl font-black uppercase mb-6 text-balance leading-tight">
          Ready to <span className="text-accent">Transform</span>?
        </h2>

        <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          Join 2,500+ members who've already transformed their lives. Get your first week FREE, then lock in our best membership price.
        </p>

        {/* Offers */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="p-6 rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/30">
            <p className="text-accent font-black text-2xl mb-2">WEEK FREE</p>
            <p className="text-foreground/80">Full facility access + orientation with coach</p>
          </div>
          <div className="p-6 rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/30">
            <p className="text-accent font-black text-2xl mb-2">$99/MONTH</p>
            <p className="text-foreground/80">Lock in early member pricing (regularly $129)</p>
          </div>
        </div>

        {/* CTA Button */}
        <button className="px-10 py-5 bg-accent text-accent-foreground font-black uppercase tracking-wider text-lg rounded-lg hover:shadow-2xl hover:shadow-accent/40 transition transform hover:-translate-y-1 inline-flex items-center gap-2">
          Join the Elite
          <ArrowRight size={24} />
        </button>

        {/* Trust Indicators */}
        <p className="mt-12 text-muted-foreground text-sm">
          ✓ No contract • ✓ Cancel anytime • ✓ Money-back guarantee
        </p>
      </div>
    </section>
  )
}
