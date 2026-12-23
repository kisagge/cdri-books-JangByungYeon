import { useState } from 'react'

interface BookCoverProps {
  src: string
  title: string
  className?: string
}

export function BookCover({ src, title, className = '' }: BookCoverProps) {
  const [hasError, setHasError] = useState(false)

  if (!src || hasError) {
    return <div role="img" aria-label="표지 없음" className={`bg-light-gray ${className}`} />
  }
  return (
    <img
      src={src}
      alt={`${title} 표지`}
      loading="lazy"
      className={`object-cover ${className}`}
      onError={() => setHasError(true)}
    />
  )
}
