"use client"

import { Zap, Route, Users } from "lucide-react"
import { motion } from "framer-motion"
import {
  AnimatedSection,
  StaggerItem,
} from "@/components/shared/animated-section"

const benefits = [
  {
    icon: Zap,
    title: "Instant Extraction",
    description:
      "AI pulls places, tips, and itineraries from any travel reel.",
  },
  {
    icon: Route,
    title: "Smart Itineraries",
    description:
      "Auto-generated day-by-day plans optimized for time and distance.",
  },
  {
    icon: Users,
    title: "Collaborate & Share",
    description:
      "Plan together, assign tasks, and export to PDF or calendar.",
  },
]

export function BenefitCards() {
  return (
    <section id="features" className="py-20 px-6">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <AnimatedSection className="text-center">
          <span className="inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Benefits
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Unlock Travel Planning
          </h2>
          <p className="mt-3 text-gray-500">
            Everything you need to go from reel to real trip.
          </p>
        </AnimatedSection>

        {/* Cards */}
        <AnimatedSection
          stagger
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {benefits.map((benefit) => (
            <StaggerItem key={benefit.title}>
              <motion.div
                className="rounded-2xl bg-white p-8"
                style={{
                  boxShadow:
                    "6px 6px 12px #d1d5db, -6px -6px 12px #ffffff",
                }}
                whileHover={{ y: -4, transition: { duration: 0.3 } }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100">
                  <benefit.icon className="h-6 w-6 text-gray-400" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-gray-500">{benefit.description}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </AnimatedSection>
      </div>
    </section>
  )
}
