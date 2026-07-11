"use client"

import { useState } from "react"
import Image, { type ImageProps } from "next/image"
import { ImageOff } from "lucide-react"

import { cn } from "@/lib/utils"

interface FallbackImageProps extends ImageProps {
  /** Short text (initials/first letter) shown if the image fails to load. */
  fallbackText?: string
  fallbackClassName?: string
}

/**
 * next/image that degrades gracefully: when the source fails to load
 * (deleted asset, network, bad URL) it swaps to a styled placeholder —
 * initials for avatars/logos, an icon otherwise — preserving the layout box.
 */
export function FallbackImage({
  fallbackText,
  fallbackClassName,
  className,
  alt,
  ...props
}: FallbackImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    const { fill, width, height } = props
    return (
      <div
        role="img"
        aria-label={alt}
        style={
          !fill && width && height
            ? { aspectRatio: `${width} / ${height}` }
            : undefined
        }
        className={cn(
          "flex items-center justify-center bg-secondary text-2xl text-muted-foreground",
          fill && "absolute inset-0",
          className,
          fallbackClassName
        )}
      >
        {fallbackText ? (
          <span aria-hidden className="font-display italic opacity-60">
            {fallbackText}
          </span>
        ) : (
          <ImageOff aria-hidden className="size-6 opacity-40" />
        )}
      </div>
    )
  }

  return (
    <Image
      className={className}
      alt={alt}
      {...props}
      onError={() => setFailed(true)}
    />
  )
}
