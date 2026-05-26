"use client"

import Image from "next/image"
import { Scan, Calendar, DollarSign, Eye } from "lucide-react"
import {
  AnimatedSection,
  StaggerItem,
} from "@/components/shared/animated-section"

const features = [
  {
    icon: Scan,
    title: "Smart Extraction",
    description:
      "AI identifies every restaurant, hotel, and landmark mentioned in the reel.",
    colSpan: "md:col-span-2",
    imageUrl: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=400&fit=crop",
  },
  {
    icon: Calendar,
    title: "Auto Itineraries",
    description:
      "Generates optimized day-by-day plans based on location proximity.",
    colSpan: "md:col-span-1",
  },
  {
    icon: DollarSign,
    title: "Budget Estimates",
    description:
      "Price level breakdowns so you know what to expect.",
    colSpan: "md:col-span-1",
  },
  {
    icon: Eye,
    title: "Full Visibility",
    description:
      "See every place, tip, and route on an interactive overview.",
    colSpan: "md:col-span-2",
    imageUrl: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=400&fit=crop",
  },
]

export function BentoFeatureGrid() {
  return (
    <section className="py-20 px-6">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <AnimatedSection className="text-center">
          <span className="inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Features
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            The Complete Travel Toolkit
          </h2>
          <p className="mt-3 text-gray-500">
            Powerful tools that make trip planning effortless.
          </p>
        </AnimatedSection>

        {/* Bento grid */}
        <AnimatedSection
          stagger
          className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {features.map((feature) => (
            <StaggerItem
              key={feature.title}
              className={feature.colSpan}
            >
              <div
                className="h-full rounded-2xl bg-white p-6 shadow-neu"
              >
                {/* Icon badge */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-900 text-white">
                  <feature.icon className="h-5 w-5" />
                </div>

                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {feature.description}
                </p>

                {/* Image area for wide cards */}
                {feature.imageUrl && (
                  <div className="relative mt-4 h-40 overflow-hidden rounded-xl">
                    <Image
                      src={feature.imageUrl}
                      alt={feature.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 66vw"
                    />
                  </div>
                )}
              </div>
            </StaggerItem>
          ))}
        </AnimatedSection>
      </div>
    </section>
  )
}
