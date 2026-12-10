import Image from "next/image"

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
