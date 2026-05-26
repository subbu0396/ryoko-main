export type LatencyKind = "read" | "write" | "bulk" | "optimize"

const RANGES: Record<LatencyKind, [number, number]> = {
  read: [250, 500],
  write: [200, 450],
  bulk: [500, 800],
  optimize: [700, 900],
}

export function mockLatency(kind: LatencyKind = "write"): Promise<void> {
  const [min, max] = RANGES[kind]
  const ms = Math.floor(min + Math.random() * (max - min))
  return new Promise((r) => setTimeout(r, ms))
}

export function shouldFail(): boolean {
  if (typeof window === "undefined") return false
  const params = new URLSearchParams(window.location.search)
  if (params.get("simulateFailures") !== "1") return false
  return Math.random() < 0.25
}

export class MockOpError extends Error {
  constructor(message = "Something went wrong. Please try again.") {
    super(message)
    this.name = "MockOpError"
  }
}
