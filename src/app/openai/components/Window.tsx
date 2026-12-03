import Image from 'next/image'
import clsx from 'clsx'

/** A screenshot in a browser-shaped frame. */
export function Window({
  src,
  alt,
  url,
  width,
  height,
  className,
  priority
}: {
  src: string
  alt: string
  url?: string
  width: number
  height: number
  className?: string
  priority?: boolean
}) {
  return (
    <figure className={clsx('oa-window', className)}>
      <div className="oa-window-bar">
        <i />
        <i />
        <i />
        {url && <span className="oa-window-url">{url}</span>}
      </div>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className="block h-auto w-full"
      />
    </figure>
  )
}
