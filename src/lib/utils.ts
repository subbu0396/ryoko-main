import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00")
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export function formatCurrency(min: number, max: number, currency: string = "$"): string {
  return `${currency}${min}-${currency}${max}/day`
}

let idCounter = 0
export function generateId(prefix: string): string {
  idCounter += 1
  return `${prefix}_${idCounter}`
}
