"use client"

import { useEffect, useState } from "react"

const words = ["Anticipate", "Adapt", "Thrive"]

export default function RotatingText() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length) // loop forever
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <p className="font-semibold text-6xl">
      Your organisation&rsquo;s neural network:{" "}
      <span className="inline-flex overflow-hidden h-[1.5em] align-baseline">
        <span
          className="transition-transform duration-700"
          style={{ transform: `translateY(-${index * 1.5}em)` }}
        >
          {words.map((word, i) => (
            <span
              key={i}
              className="block h-[1.5em] leading-[1.5em] text-[#4f46e5]"
            >
              {word}
            </span>
          ))}
        </span>
      </span>
    </p>
  )
}
