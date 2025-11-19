'use client'

import React from 'react'
import { Star } from 'lucide-react'

const trainers = [
  {
    name: 'Marcus Johnson',
    specialization: 'Strength & Power',
    rating: 4.9,
    reviews: 234,
    bio: 'Former Olympic athlete with 15+ years experience'
  },
  {
    name: 'Sarah Chen',
    specialization: 'HIIT & Conditioning',
    rating: 4.95,
    reviews: 189,
    bio: 'Certified CrossFit coach and endurance specialist'
  },
  {
    name: 'Alex Rodriguez',
    specialization: 'Transformation',
    rating: 4.8,
    reviews: 267,
    bio: '300+ body transformations, nutrition expert'
  },
  {
    name: 'Jordan Blake',
    specialization: 'Recovery & Mobility',
    rating: 4.85,
    reviews: 156,
    bio: 'Licensed physical therapist and mobility coach'
  }
]

export default function TrainerProfiles() {
  return (
    <section id="trainers" className="py-24 px-4 bg-card">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-5xl md:text-6xl font-black uppercase text-balance">
            Meet Your <span className="text-accent">Champions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Train with elite coaches who've achieved what you're striving for. Expert guidance at every level.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {trainers.map((trainer, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-xl border border-border hover:border-accent/50 transition"
            >
              {/* Image */}
              <div className="relative h-64 md:h-72 overflow-hidden bg-gradient-to-br from-accent/20 to-accent/5">
                <img
                  src={`/professional-trainer-.jpg?height=300&width=400&query=professional-trainer-${idx}-strong-athletic`}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
              </div>

              {/* Info */}
              <div className="p-6 bg-background/50 backdrop-blur-sm">
                <h3 className="text-xl font-black uppercase mb-1">{trainer.name}</h3>
                <p className="text-accent font-bold text-sm uppercase tracking-wider mb-3">
                  {trainer.specialization}
                </p>
                <p className="text-foreground/80 text-sm mb-4">{trainer.bio}</p>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className="fill-accent text-accent"
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {trainer.rating} • {trainer.reviews} reviews
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
