"use client"

import { AnimatedSection } from "@/components/shared/animated-section"

const steps = [
  {
    number: 1,
    title: "Paste a Reel",
    description: "Drop any Instagram or TikTok travel reel URL.",
  },
  {
    number: 2,
    title: "AI Does the Work",
    description: "Places, itineraries, and tips extracted in seconds.",
  },
  {
    number: 3,
    title: "Plan Your Trip",
    description: "Organize, optimize, and share your travel guide.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-6">
      <div className="mx-auto max-w-4xl">
        {/* Section header */}
        <AnimatedSection className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-3 text-gray-500">
            Three simple steps to your next adventure.
          </p>
        </AnimatedSection>

        {/* Steps */}
        <div className="mt-14 flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-4">
          {steps.map((step, index) => (
            <div key={step.number} className="contents">
              <AnimatedSection
                delay={index * 0.2}
                className="flex flex-1 flex-col items-center text-center"
              >
                {/* Numbered circle */}
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-full"
                  style={{
                    boxShadow:
                      "6px 6px 12px #d1d5db, -6px -6px 12px #ffffff",
                  }}
                >
                  <span className="text-2xl font-bold text-gray-900">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-4 font-semibold text-gray-900">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {step.description}
                </p>
              </AnimatedSection>

              {/* Dashed connector between steps on desktop */}
              {index < steps.length - 1 && (
                <div className="mx-4 hidden flex-1 border-t-2 border-dashed border-gray-300 md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
