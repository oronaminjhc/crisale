import Image from "next/image"

export function CropMarks({ tone = "ivory" }: { tone?: "ivory" | "ink" }) {
  const border = tone === "ivory" ? "border-ivory/80" : "border-ink/70"

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-3.5">
      <span className={`absolute left-0 top-0 h-3 w-3 border-l border-t ${border}`} />
      <span className={`absolute right-0 top-0 h-3 w-3 border-r border-t ${border}`} />
      <span className={`absolute bottom-0 left-0 h-3 w-3 border-b border-l ${border}`} />
      <span className={`absolute bottom-0 right-0 h-3 w-3 border-b border-r ${border}`} />
    </div>
  )
}

type FrameProps = {
  src: string
  alt: string
  sizes: string
  position?: string
  className?: string
  priority?: boolean
  zoom?: boolean
  settle?: boolean
}

export function Frame({
  src,
  alt,
  sizes,
  position = "center",
  className = "",
  priority = false,
  zoom = false,
  settle = false,
}: FrameProps) {
  return (
    <div className={`relative overflow-hidden bg-washed/35 ${zoom ? "zoom-media" : ""} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${settle ? "hero-settle" : ""}`}
        style={{ objectPosition: position }}
      />
    </div>
  )
}
