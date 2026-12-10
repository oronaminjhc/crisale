import Image from "next/image"
import { siteConfig } from "@/lib/config"

export function Logo({
  className = "",
  priority = false,
}: {
  className?: string
  priority?: boolean
}) {
  return (
    <Image
      src="/brand/logo.png"
      alt={siteConfig.name}
      width={943}
      height={447}
      priority={priority}
      className={className}
    />
  )
}
