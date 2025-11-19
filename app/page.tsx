'use client'

import React, { useState } from 'react'
import { ChevronRight, Zap, Users, Calendar, Trophy, ArrowRight } from 'lucide-react'
import Navigation from '@/components/navigation'
import Hero from '@/components/hero'
import MembershipPlans from '@/components/membership-plans'
import TrainerProfiles from '@/components/trainer-profiles'
import ClassSchedule from '@/components/class-schedule'
import Transformations from '@/components/transformations'
import CTA from '@/components/cta'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />
      <Hero />
      <MembershipPlans />
      <TrainerProfiles />
      <ClassSchedule />
      <Transformations />
      <CTA />
      <Footer />
    </main>
  )
}
