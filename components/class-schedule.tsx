'use client'

import React from 'react'
import { Clock, Users } from 'lucide-react'

const classes = [
  { name: 'Power Lifting', time: '6:00 AM', capacity: 12, intensity: 'Extreme' },
  { name: 'HIIT Blast', time: '7:30 AM', capacity: 20, intensity: 'High' },
  { name: 'Boxing Fury', time: '12:00 PM', capacity: 15, intensity: 'High' },
  { name: 'Yoga Flow', time: '5:30 PM', capacity: 18, intensity: 'Medium' },
  { name: 'Strength & Tone', time: '6:30 PM', capacity: 22, intensity: 'High' },
  { name: 'MMA Training', time: '7:30 PM', capacity: 10, intensity: 'Extreme' }
]

export default function ClassSchedule() {
  return (
    <section id="schedule" className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-5xl md:text-6xl font-black uppercase text-balance">
            Daily <span className="text-accent">Schedule</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Classes designed for every intensity level. Book your spot and crush your goals.
          </p>
        </div>

        {/* Classes Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {classes.map((cls, idx) => (
            <div
              key={idx}
              className="group p-6 rounded-xl border border-border hover:border-accent/50 bg-card hover:bg-accent/5 transition"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-black uppercase mb-2">{cls.name}</h3>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock size={16} />
                      <span className="text-sm">{cls.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users size={16} />
                      <span className="text-sm">{cls.capacity} spots</span>
                    </div>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded text-xs font-black uppercase ${
                  cls.intensity === 'Extreme' ? 'bg-red-500/20 text-red-300' :
                  cls.intensity === 'High' ? 'bg-orange-500/20 text-orange-300' :
                  'bg-blue-500/20 text-blue-300'
                }`}>
                  {cls.intensity}
                </div>
              </div>
              <button className="w-full px-4 py-2 bg-accent/10 border border-accent text-accent font-bold text-sm uppercase rounded hover:bg-accent hover:text-accent-foreground transition">
                Book Class
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
