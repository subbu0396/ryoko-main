import { Footprints, Car, Bike, Bus } from "lucide-react"

const modes = [
  { icon: Footprints, label: "walk", minTime: 5, maxTime: 15 },
  { icon: Car, label: "taxi", minTime: 8, maxTime: 20 },
  { icon: Bike, label: "scooter", minTime: 6, maxTime: 18 },
  { icon: Bus, label: "bus", minTime: 10, maxTime: 25 },
]

interface TransportIndicatorProps {
  fromPlaceId?: string
  toPlaceId?: string
}

function hashCode(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) | 0
  }
  return Math.abs(hash)
}

export function TransportIndicator({ fromPlaceId = "a", toPlaceId = "b" }: TransportIndicatorProps) {
  const hash = hashCode(fromPlaceId + toPlaceId)
  const mode = modes[hash % modes.length]
  const Icon = mode.icon
  const time = mode.minTime + (hash % (mode.maxTime - mode.minTime))

  return (
    <div className="flex flex-col items-start py-0.5">
      <div className="ml-6 h-3 border-l border-dashed border-gray-300" />
      <div className="flex items-center gap-1.5 px-3 text-xs text-gray-400">
        <Icon className="h-3 w-3" />
        <span>~{time} min</span>
      </div>
      <div className="ml-6 h-3 border-l border-dashed border-gray-300" />
    </div>
  )
}
