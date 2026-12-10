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
  photo?: boolean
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
  photo = false,
}: FrameProps) {
  return (
    <div className={`relative overflow-hidden bg-ivory ${zoom ? "zoom-media" : ""} ${className}`}>
      <div data-photo={photo ? "" : undefined} className={photo ? "absolute -inset-[8%]" : "absolute inset-0"}>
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
    </div>
  )
}
