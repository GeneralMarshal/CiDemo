"use client"

import { useEffect, useState } from "react"

const words = ["Anticipate", "Adapt", "Thrive"]

export default function RotatingText() {
  const [index, setIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (index === words.length) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false)
        setIndex(0)
      }, 700)
      return () => clearTimeout(timeout)
    } else {
      setIsTransitioning(true)
    }
  }, [index])

  return (
    <div className="overflow-hidden h-16 inline-flex items-baseline">
      <div
        className={`${isTransitioning ? "transition-transform duration-700" : ""}`}
        style={{ transform: `translateY(-${index * 4}rem)` }} // h-16 = 4rem
      >
        {words.concat(words[0]).map((word, i) => (
          <span key={i} className="h-16 flex items-center overflow-hidden text-[#4f46e5]">
            {word}
          </span>
        ))}
      </div>
    </div>
  )
}
