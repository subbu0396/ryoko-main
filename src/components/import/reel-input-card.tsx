"use client"

import { useState } from "react"
import { ArrowRight, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PlatformBadge } from "@/components/shared/platform-badge"
import { ProcessingState } from "@/components/import/processing-state"
import { ExtractionResult } from "@/components/import/extraction-result"
import { useReelProcessor } from "@/hooks/use-reel-processor"
import { useTypewriter } from "@/hooks/use-typewriter"
import { cn } from "@/lib/utils"

const PLACEHOLDER_EXAMPLES = [
  "https://instagram.com/reel/...",
  "https://tiktok.com/@user/video/...",
  "Paste any travel reel URL...",
]

const INSTAGRAM_RE = /instagram\.com\/reel/i
const TIKTOK_RE = /tiktok\.com\/@.*\/video/i

function detectPlatform(url: string): "instagram" | "tiktok" | null {
  if (INSTAGRAM_RE.test(url)) return "instagram"
  if (TIKTOK_RE.test(url)) return "tiktok"
  return null
}

export interface ReelInputCardProps {
  variant?: "hero" | "card"
}

export function ReelInputCard({ variant = "card" }: ReelInputCardProps) {
  const { state, error, startQuickConvert, resetQuickConvert } =
    useReelProcessor()
  const [url, setUrl] = useState("")
  const animatedPlaceholder = useTypewriter(PLACEHOLDER_EXAMPLES)

  const platform = detectPlatform(url)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!url.trim()) return
    startQuickConvert(url.trim())
  }

  const isError = state === "error"
  const isValidating = state === "validating"

  // Shared wrapper classes per variant
  const wrapperClass =
    variant === "hero"
      ? "mx-auto w-full max-w-xl"
      : "mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-neu"

  // Processing state — same component, both variants
  if (state === "processing") {
    return (
      <div
        className={
          variant === "hero"
            ? "mx-auto w-full max-w-xl rounded-2xl bg-white/95 p-6 shadow-xl backdrop-blur"
            : wrapperClass
        }
      >
        <ProcessingState />
      </div>
    )
  }

  // Complete state
  if (state === "complete") {
    return (
      <div
        className={
          variant === "hero"
            ? "mx-auto w-full max-w-xl rounded-2xl bg-white/95 p-6 shadow-xl backdrop-blur"
            : wrapperClass
        }
      >
        <ExtractionResult />
      </div>
    )
  }

  // Idle / error — hero variant: flat pill
  if (variant === "hero") {
    return (
      <div className="mx-auto w-full max-w-xl">
        <form onSubmit={handleSubmit}>
          <div
            className={cn(
              "flex items-center gap-1 rounded-full bg-white/95 p-1.5 pl-5 shadow-xl backdrop-blur transition-shadow focus-within:shadow-2xl",
              isError && "ring-2 ring-red-400"
            )}
          >
            <Input
              value={url}
              onChange={(e) => {
                setUrl(e.target.value)
                if (isError) resetQuickConvert()
              }}
              placeholder={
                animatedPlaceholder || "Paste any travel reel URL..."
              }
              aria-invalid={isError}
              aria-describedby={isError ? "hero-url-error" : undefined}
              className="flex-1 border-0 bg-transparent text-base shadow-none focus-visible:ring-0"
            />
            {platform && (
              <div className="hidden sm:block">
                <PlatformBadge platform={platform} />
              </div>
            )}
            <Button
              type="submit"
              disabled={!url.trim() || isValidating}
              size="icon"
              className="h-11 w-11 shrink-0 rounded-full"
              aria-label="Extract place"
            >
              {isValidating ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              )}
            </Button>
          </div>
          {isError && error && (
            <p
              id="hero-url-error"
              className="mt-3 text-center text-sm text-red-600"
            >
              {error}
            </p>
          )}
        </form>
      </div>
    )
  }

  // Idle / error — card variant: existing neumorphic card
  return (
    <div className={wrapperClass}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <h2 className="text-xl font-semibold">Paste a travel reel</h2>
          <p className="mt-1 text-sm text-gray-500">
            Works with Instagram Reels and TikTok videos
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Input
            value={url}
            onChange={(e) => {
              setUrl(e.target.value)
              if (isError) resetQuickConvert()
            }}
            placeholder={
              animatedPlaceholder || "https://instagram.com/reel/..."
            }
            className={cn(
              "h-12 flex-1 rounded-xl text-base",
              isError && "border-red-500"
            )}
            aria-invalid={isError}
            aria-describedby={isError ? "card-url-error" : undefined}
          />
          {platform && <PlatformBadge platform={platform} />}
        </div>

        {isError && error && (
          <p id="card-url-error" className="text-sm text-red-500">
            {error}
          </p>
        )}

        <Button
          type="submit"
          disabled={!url.trim() || isValidating}
          className="w-full rounded-full py-3 h-auto"
        >
          {isValidating && (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          )}
          {isValidating ? "Validating..." : "Extract Place"}
        </Button>

        {isError && (
          <Button
            variant="link"
            onClick={() => {
              resetQuickConvert()
              setUrl("")
            }}
            className="w-full text-gray-500 hover:text-gray-700"
          >
            Try Again
          </Button>
        )}
      </form>
    </div>
  )
}
