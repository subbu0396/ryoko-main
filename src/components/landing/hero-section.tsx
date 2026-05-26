"use client"

import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { ReelInputCard } from "@/components/import/reel-input-card"

const EASE = [0.16, 1, 0.3, 1] as const

function FadeUp({
  children,
  delay,
  reducedMotion,
}: {
  children: React.ReactNode
  delay: number
  reducedMotion: boolean
}) {
  return (
    <motion.div
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
      animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

export function HeroSection() {
  const reducedMotion = useReducedMotion() ?? false

  return (
    <section
      id="main-content"
      className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden"
    >
      {/* Full-bleed background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1920&h=1080&fit=crop&q=80"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex w-full flex-col items-center px-6 text-center">
        {/* Heading */}
        <FadeUp delay={0.2} reducedMotion={reducedMotion}>
          <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Turn Reels into Travel Plans
          </h1>
        </FadeUp>

        {/* Input pill */}
        <FadeUp delay={0.4} reducedMotion={reducedMotion}>
          <div className="mt-10 w-full">
            <ReelInputCard variant="hero" />
            <p className="mt-4 text-sm text-gray-600">
              Paste an Instagram Reel or TikTok URL — no sign-up required
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
