"use client"

import { motion, useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"

interface AnimatedSectionProps {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: "up" | "left" | "right"
  stagger?: boolean
}

const getInitial = (
  direction: "up" | "left" | "right",
  reducedMotion: boolean
) => {
  if (reducedMotion) {
    return { opacity: 0 }
  }
  return {
    opacity: 0,
    y: direction === "up" ? 30 : 0,
    x: direction === "left" ? -30 : direction === "right" ? 30 : 0,
  }
}

const getAnimate = (reducedMotion: boolean) => {
  if (reducedMotion) {
    return { opacity: 1 }
  }
  return { opacity: 1, y: 0, x: 0 }
}

export function AnimatedSection({
  children,
  className,
  delay = 0,
  direction = "up",
  stagger = false,
}: AnimatedSectionProps) {
  const reducedMotion = useReducedMotion() ?? false

  if (stagger) {
    return (
      <motion.div
        className={cn(className)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.1,
              delayChildren: delay,
            },
          },
        }}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      className={cn(className)}
      initial={getInitial(direction, reducedMotion)}
      whileInView={getAnimate(reducedMotion)}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
        delay,
      }}
    >
      {children}
    </motion.div>
  )
}

interface StaggerItemProps {
  children: React.ReactNode
  className?: string
}

export function StaggerItem({ children, className }: StaggerItemProps) {
  const reducedMotion = useReducedMotion() ?? false

  return (
    <motion.div
      className={cn(className)}
      variants={{
        hidden: reducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 20 },
        visible: reducedMotion
          ? { opacity: 1 }
          : {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              },
            },
      }}
    >
      {children}
    </motion.div>
  )
}
