"use client"

import Link from "next/link"
import { AnimatedSection } from "@/components/shared/animated-section"

export function CTASection() {
  return (
    <section className="bg-gray-50 py-20 px-6">
      <AnimatedSection className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Ready to turn reels into trips?
        </h2>
        <p className="mt-4 text-lg text-gray-500">
          Join thousands of travelers planning smarter.
        </p>
        <div className="mt-8">
          <Link
            href="/app"
            className="inline-flex items-center rounded-full bg-black px-8 py-3.5 text-sm font-medium text-white transition hover:bg-gray-800"
          >
            Get Started Free
          </Link>
        </div>
      </AnimatedSection>
    </section>
  )
}
