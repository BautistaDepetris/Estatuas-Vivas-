import Image from 'next/image'

interface FramePhotoProps {
  src: string
  alt: string
  priority?: boolean
  sizes?: string
}

export function FramePhoto({ src, alt, priority = false, sizes = '(max-width: 480px) 86vw, 360px' }: FramePhotoProps) {
  return (
    <div className="gold-frame" data-frame="gold">
      <div className="gold-frame__well">
        <Image
          src={src}
          alt={alt}
          width={900}
          height={1200}
          priority={priority}
          sizes={sizes}
          style={{ objectFit: 'contain', width: '100%', height: 'auto' }}
        />
      </div>
    </div>
  )
}
