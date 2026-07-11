"use client"

import { useState } from "react"
import NextImage from "next/image"
import { ImageOff } from "lucide-react"

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import type { Image } from "@/lib/content/domain"
import { cn } from "@/lib/utils"

interface ZoomableImageProps {
  image: Image
  caption?: string
  className?: string
  sizes?: string
}

/**
 * Click-to-zoom figure — opens a dialog with the full-size image. If the
 * image fails to load, renders a placeholder box (no zoom).
 */
export function ZoomableImage({
  image,
  caption,
  className,
  sizes,
}: ZoomableImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <figure className={cn("my-8", className)}>
        <div
          role="img"
          aria-label={image.alt}
          style={{ aspectRatio: `${image.width} / ${image.height}` }}
          className="flex w-full items-center justify-center rounded-xl bg-secondary text-muted-foreground"
        >
          <ImageOff aria-hidden className="size-6 opacity-40" />
        </div>
        {caption && (
          <figcaption className="mt-3 text-center font-mono text-xs text-muted-foreground">
            {caption}
          </figcaption>
        )}
      </figure>
    )
  }

  return (
    <figure className={cn("my-8", className)}>
      <Dialog>
        <DialogTrigger
          className="block w-full cursor-zoom-in overflow-hidden rounded-xl focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          aria-label={`Zoom image: ${image.alt}`}
        >
          <NextImage
            src={image.url}
            alt={image.alt}
            width={image.width}
            height={image.height}
            placeholder={image.blurDataURL ? "blur" : undefined}
            blurDataURL={image.blurDataURL}
            sizes={sizes ?? "(max-width: 768px) 100vw, 680px"}
            className="w-full"
            onError={() => setFailed(true)}
          />
        </DialogTrigger>
        <DialogContent
          showCloseButton
          className="w-auto max-w-[min(96vw,1400px)] border-none bg-transparent p-0 shadow-none sm:max-w-[min(96vw,1400px)]"
        >
          <DialogTitle className="sr-only">{image.alt}</DialogTitle>
          <NextImage
            src={image.url}
            alt={image.alt}
            width={image.width}
            height={image.height}
            placeholder={image.blurDataURL ? "blur" : undefined}
            blurDataURL={image.blurDataURL}
            sizes="96vw"
            className="max-h-[85vh] w-auto rounded-xl object-contain"
          />
        </DialogContent>
      </Dialog>
      {caption && (
        <figcaption className="mt-3 text-center font-mono text-xs text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
