'use client'

import React from 'react'
import { TrendingUp } from 'lucide-react'

const transformations = [
  {
    name: 'James Wilson',
    duration: '6 Months',
    weight: '-45 lbs',
    achievement: 'Complete transformation'
  },
  {
    name: 'Emma Rodriguez',
    duration: '4 Months',
    weight: '+15 lbs muscle',
    achievement: 'Strength powerhouse'
  },
  {
    name: 'David Kim',
    duration: '3 Months',
    weight: '-32 lbs',
    achievement: 'Marathon runner'
  },
  {
    name: 'Lisa Chen',
    duration: '5 Months',
    weight: '-50 lbs',
    achievement: 'Lifts 200 lbs deadlift'
  }
]

export default function Transformations() {
  return (
    <section id="results" className="py-24 px-4 bg-card">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-5xl md:text-6xl font-black uppercase text-balance">
            Success <span className="text-accent">Stories</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real members, real results. See what dedication and expert coaching can achieve.
          </p>
        </div>

        {/* Transformation Gallery */}
        <div className="grid md:grid-cols-2 gap-8">
          {transformations.map((trans, idx) => (
            <div
              key={idx}
              className="group relative rounded-xl overflow-hidden border border-border hover:border-accent/50 transition"
            >
              {/* Before/After Image */}
              <div className="relative h-72 bg-gradient-to-br from-accent/10 to-accent/5 overflow-hidden">
                <img
                  src={`/body-transformation-success-results-.jpg?height=400&width=500&query=body-transformation-success-results-${idx}`}
                  alt={trans.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80"></div>
              </div>

              {/* Info Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/95 flex flex-col justify-end p-6">
                <div className="mb-4 flex items-center gap-2">
                  <TrendingUp size={20} className="text-accent" />
                  <span className="text-2xl font-black text-accent">{trans.weight}</span>
                </div>
                <h3 className="text-2xl font-black uppercase mb-1">{trans.name}</h3>
                <p className="text-muted-foreground text-sm mb-3">{trans.duration}</p>
                <p className="text-foreground/90">{trans.achievement}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
