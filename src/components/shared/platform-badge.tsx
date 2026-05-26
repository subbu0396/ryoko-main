"use client"

import { Camera, Music } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Platform } from "@/types"

interface PlatformBadgeProps {
  platform: Platform
  className?: string
}

const platformConfig: Record<
  Platform,
  { label: string; bg: string; text: string; icon: React.ElementType }
> = {
  instagram: {
    label: "Instagram",
    bg: "bg-[#FFF1F2]",
    text: "text-[#E1306C]",
    icon: Camera,
  },
  tiktok: {
    label: "TikTok",
    bg: "bg-gray-100",
    text: "text-gray-900",
    icon: Music,
  },
}

export function PlatformBadge({ platform, className }: PlatformBadgeProps) {
  const config = platformConfig[platform]
  const Icon = config.icon

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        config.bg,
        config.text,
        className
      )}
    >
      <Icon className="h-3 w-3" aria-hidden="true" />
      {config.label}
    </span>
  )
}
