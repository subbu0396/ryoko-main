"use client"

import { useState, useEffect, useRef } from "react"

export function useTypewriter(
  strings: string[],
  typingSpeed = 50,
  pauseDuration = 2000
): string {
  const [displayText, setDisplayText] = useState("")
  const stringIndexRef = useRef(0)
  const charIndexRef = useRef(0)
  const isDeletingRef = useRef(false)

  useEffect(() => {
    if (strings.length === 0) return

    let timer: ReturnType<typeof setTimeout>

    function step() {
      const currentString = strings[stringIndexRef.current] ?? ""
      const isDeleting = isDeletingRef.current
      const charIndex = charIndexRef.current

      if (!isDeleting) {
        if (charIndex < currentString.length) {
          charIndexRef.current += 1
          setDisplayText(currentString.slice(0, charIndexRef.current))
          timer = setTimeout(step, typingSpeed)
        } else {
          isDeletingRef.current = true
          timer = setTimeout(step, pauseDuration)
        }
      } else {
        if (charIndex > 0) {
          charIndexRef.current -= 1
          setDisplayText(currentString.slice(0, charIndexRef.current))
          timer = setTimeout(step, typingSpeed / 2)
        } else {
          isDeletingRef.current = false
          stringIndexRef.current = (stringIndexRef.current + 1) % strings.length
          timer = setTimeout(step, typingSpeed)
        }
      }
    }

    timer = setTimeout(step, typingSpeed)

    return () => clearTimeout(timer)
  }, [strings, typingSpeed, pauseDuration])

  return displayText
}
