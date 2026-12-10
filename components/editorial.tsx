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
    <div className={`relative overflow-hidden bg-washed/35 ${zoom ? "zoom-media" : ""} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        data-photo={photo ? "" : undefined}
        className={`object-cover ${photo ? "!w-[112%] max-w-none" : ""} ${settle ? "hero-settle" : ""}`}
        style={{ objectPosition: position }}
      />
    </div>
  )
}
