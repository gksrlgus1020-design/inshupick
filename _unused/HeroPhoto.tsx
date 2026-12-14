'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'

const PHOTOS = [
  {
    src: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80',
    alt: '강아지',
  },
  {
    src: 'https://images.unsplash.com/photo-1529778873920-4da4926a72c2?auto=format&fit=crop&w=800&q=80',
    alt: '고양이',
  },
  {
    src: 'https://images.unsplash.com/photo-1582456891925-a53965520520?auto=format&fit=crop&w=800&q=80',
    alt: '강아지',
  },
  {
    src: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80',
    alt: '강아지',
  },
  {
    src: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
    alt: '고양이',
  },
  {
    src: 'https://images.unsplash.com/photo-1548681528-6a5c45b66b42?auto=format&fit=crop&w=800&q=80',
    alt: '강아지와 고양이',
  },
]

export default function HeroPhoto({ aspectClass = 'aspect-[4/5]' }: { aspectClass?: string }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % PHOTOS.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className={`relative rounded-2xl overflow-hidden ${aspectClass}`}>
      {PHOTOS.map((photo, i) => (
        <div
          key={photo.src}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 340px, 400px"
            priority={i === 0}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-[#130D09]/70 via-transparent to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#130D09]/50 to-transparent z-10 pointer-events-none" />
    </div>
  )
}
