"use client"

import { useReducedMotion } from "framer-motion"
import {
  Sparkles,
  MapPin,
  Zap,
  Route,
  Heart,
  Share2,
} from "lucide-react"

const pills = [
  { icon: Sparkles, label: "AI-Powered" },
  { icon: MapPin, label: "50+ Destinations" },
  { icon: Zap, label: "Instant Guides" },
  { icon: Route, label: "Reel to Route" },
  { icon: Heart, label: "Save Favorites" },
  { icon: Share2, label: "Share with Friends" },
]

function PillRow() {
  return (
    <>
      {pills.map((pill) => (
        <span
          key={pill.label}
          className="mx-3 flex items-center gap-2 whitespace-nowrap rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600"
        >
          <pill.icon className="h-4 w-4" />
          {pill.label}
        </span>
      ))}
    </>
  )
}

export function MarqueeStrip() {
  const reducedMotion = useReducedMotion() ?? false

  return (
    <div
      className="overflow-hidden bg-gray-50 py-4"
      aria-hidden="true"
    >
      <div
        className="flex"
        style={
          reducedMotion
            ? {}
            : { animation: "marquee 30s linear infinite" }
        }
      >
        <PillRow />
        <PillRow />
      </div>
    </div>
  )
}
