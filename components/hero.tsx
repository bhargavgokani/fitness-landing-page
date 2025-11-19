'use client'

import React from 'react'
import { ArrowRight, Zap } from 'lucide-react'

export default function Hero() {
  return (
    <section className="min-h-screen pt-20 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/athletic-person-training-intense-workout-dark.jpg"
          alt="Intense athlete training"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 h-screen flex flex-col justify-center">
        <div className="space-y-8 max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 rounded-full w-fit">
            <Zap size={16} className="text-accent" />
            <span className="text-sm uppercase tracking-wider text-accent font-semibold">Transform Your Limits</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-black uppercase leading-tight text-balance">
            Redefine Your <span className="text-accent">Strength</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
            Elite training programs designed by champions. Push your limits, achieve your peak, and become unstoppable.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-8">
            <button className="px-8 py-4 bg-accent text-accent-foreground font-bold uppercase tracking-wider rounded flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-accent/40 transition transform hover:-translate-y-1">
              Start Training
              <ArrowRight size={20} />
            </button>
            <button className="px-8 py-4 border-2 border-accent text-accent font-bold uppercase tracking-wider rounded hover:bg-accent/10 transition">
              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-12 max-w-md">
            <div>
              <p className="text-3xl font-black text-accent">2.5K+</p>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Members</p>
            </div>
            <div>
              <p className="text-3xl font-black text-accent">15+</p>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Expert Trainers</p>
            </div>
            <div>
              <p className="text-3xl font-black text-accent">98%</p>
              <p className="text-sm text-muted-foreground uppercase tracking-wider">Success Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
