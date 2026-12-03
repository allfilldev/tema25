import Image from 'next/image'
import clsx from 'clsx'
import type { CSSProperties } from 'react'
import type { Photo as PhotoData } from '@/content/types'

type Props = {
  photo: PhotoData
  sizes: string
  priority?: boolean
  className?: string
  imgClassName?: string
  style?: CSSProperties
}

/** `next/image` fill + cover, latar #DCE1E6 selama memuat. Pembungkus harus punya ukuran (rasio atau tinggi). */
export function Photo({ photo, sizes, priority, className, imgClassName, style }: Props) {
  return (
    <div className={clsx('photo', className)} style={style}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? 'high' : undefined}
        className={clsx('object-cover', imgClassName)}
      />
    </div>
  )
}
