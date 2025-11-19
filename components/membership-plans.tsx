'use client'

import React from 'react'
import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    price: 29,
    period: 'month',
    description: 'Perfect for beginners',
    features: [
      'Unlimited gym access',
      '4 group classes/week',
      'Locker access',
      'Equipment tutorials'
    ],
    highlighted: false
  },
  {
    name: 'Elite',
    price: 79,
    period: 'month',
    description: 'For serious athletes',
    features: [
      'Unlimited gym access',
      'Unlimited classes',
      '1 personal training session/week',
      'Nutrition plan included',
      'Progress tracking app',
      'Priority support'
    ],
    highlighted: true
  },
  {
    name: 'Champion',
    price: 199,
    period: 'month',
    description: 'Maximum transformation',
    features: [
      'Everything in Elite',
      '4 personal training sessions/week',
      'Advanced programming',
      '1-on-1 nutrition coaching',
      'Recovery protocols',
      'Supplement discounts'
    ],
    highlighted: false
  }
]

export default function MembershipPlans() {
  return (
    <section id="training" className="py-24 px-4 bg-background relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-5xl md:text-6xl font-black uppercase text-balance">
            Choose Your <span className="text-accent">Path</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select the membership that fits your fitness journey. All plans include access to our state-of-the-art facility.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-6">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative rounded-xl p-8 border transition transform hover:-translate-y-2 ${
                plan.highlighted
                  ? 'border-accent bg-gradient-to-br from-accent/5 to-accent/2 ring-2 ring-accent/50 md:scale-105'
                  : 'border-border bg-card hover:border-accent/50'
              }`}
            >
              {/* Badge */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 bg-accent text-accent-foreground text-xs font-black uppercase rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan Info */}
              <div className="mb-8">
                <h3 className="text-2xl font-black uppercase mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black text-accent">${plan.price}</span>
                  <span className="text-muted-foreground">/{plan.period}</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check size={20} className="text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/90">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                className={`w-full py-3 font-bold uppercase tracking-wider rounded transition ${
                  plan.highlighted
                    ? 'bg-accent text-accent-foreground hover:shadow-lg hover:shadow-accent/40'
                    : 'border-2 border-accent text-accent hover:bg-accent/10'
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
