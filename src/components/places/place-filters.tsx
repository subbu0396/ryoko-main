"use client"

import { useState } from "react"
import { Search, SlidersHorizontal } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { usePlaceStore } from "@/stores/place-store"
import { PLACE_CATEGORIES } from "@/lib/constants"
import type { PlaceCategory, VerificationStatus } from "@/types"

export function PlaceFilters() {
  const filters = usePlaceStore((s) => s.filters)
  const setFilters = usePlaceStore((s) => s.setFilters)
  const resetFilters = usePlaceStore((s) => s.resetFilters)
  const [mobileOpen, setMobileOpen] = useState(false)

  function toggleCategory(cat: PlaceCategory) {
    const current = filters.categories
    const next = current.includes(cat)
      ? current.filter((c) => c !== cat)
      : [...current, cat]
    setFilters({ categories: next })
  }

  function handleStatusChange(val: string) {
    setFilters({
      verificationStatus: val as VerificationStatus | "all",
    })
  }

  function handleMinConfidenceChange(val: string) {
    const num = parseInt(val, 10)
    setFilters({ minConfidence: isNaN(num) ? 0 : Math.max(0, Math.min(100, num)) })
  }

  const filterContent = (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-3">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden="true" />
        <Input
          value={filters.search}
          onChange={(e) => setFilters({ search: e.target.value })}
          placeholder="Search places..."
          className="pl-9"
          aria-label="Search places"
        />
      </div>

      {/* Category pill toggles */}
      <div className="flex flex-wrap gap-1.5">
        {PLACE_CATEGORIES.map((cat) => {
          const active = filters.categories.includes(cat.value as PlaceCategory)
          return (
            <Button
              key={cat.value}
              variant={active ? "default" : "secondary"}
              size="xs"
              onClick={() => toggleCategory(cat.value as PlaceCategory)}
              className="rounded-full"
              aria-pressed={active}
            >
              {cat.label}
            </Button>
          )
        })}
      </div>

      {/* Verification status */}
      <Select
        value={filters.verificationStatus}
        onValueChange={handleStatusChange}
      >
        <SelectTrigger className="w-36" aria-label="Verification status filter">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="verified">Verified</SelectItem>
          <SelectItem value="unverified">Unverified</SelectItem>
          <SelectItem value="rejected">Rejected</SelectItem>
        </SelectContent>
      </Select>

      {/* Min confidence */}
      <div className="flex items-center gap-1.5">
        <label htmlFor="min-confidence" className="whitespace-nowrap text-xs text-gray-500">
          Min:
        </label>
        <Input
          id="min-confidence"
          type="number"
          min={0}
          max={100}
          value={filters.minConfidence || ""}
          onChange={(e) => handleMinConfidenceChange(e.target.value)}
          placeholder="0%"
          className="w-20"
          aria-label="Minimum confidence percentage"
        />
      </div>

      {/* Reset */}
      <Button variant="ghost" size="sm" onClick={resetFilters}>
        Reset
      </Button>
    </div>
  )

  return (
    <div className="mb-6 rounded-xl bg-white p-4 shadow-neu-sm">
      {/* Mobile toggle */}
      <div className="flex items-center justify-between lg:hidden">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Filters
        </Button>
      </div>

      {/* Mobile collapsible */}
      <div className={`lg:block ${mobileOpen ? "mt-4 block" : "hidden"}`}>
        {filterContent}
      </div>
    </div>
  )
}
