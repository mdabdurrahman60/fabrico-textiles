import { useState } from 'react'

// Reusable image with object-fit: cover and a woven-texture fallback.
// Pass positioning/size via className (e.g. "relative aspect-[4/5]" or "absolute inset-0").
export default function ImageCard({ src, alt = '', className = '', imgClassName = '', eager = false, children }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`weave overflow-hidden ${className}`}>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ${imgClassName}`}
        />
      )}
      {children}
    </div>
  )
}
