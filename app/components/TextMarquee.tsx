"use client"

const firstRow = ["Forbes", "Harvard", "TechTown", "University of Michigan", "USC"]
const secondRow = ["John Hopkins", "NewLab", "Michigan", "Founders Fund", "1871", "John Hopkins"]

function MarqueeRow({ items, speed, reverse }: { items: string[]; speed: string; reverse?: boolean }) {
  return (
    <div className="overflow-hidden whitespace-nowrap">
      <div
        className={`flex gap-12 animate-marquee ${speed} ${reverse ? "flex-row-reverse" : ""}`}
      >
        {items.concat(items).map((item, i) => (
          <span
            key={i}
            className="text-2xl font-500 text-[#6b7280] px-4"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function TextMarquee() {
  return (
    <div className=" w-full flex flex-col gap-4">
      <MarqueeRow items={firstRow} speed="animate-marquee-fast" />
      <MarqueeRow items={secondRow} speed="animate-marquee-fast" reverse />
    </div>
  )
}
