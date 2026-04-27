'use client'

import React, { useRef, useEffect, useState } from 'react'

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

interface ColoresProps {
  scrollRootRef: React.RefObject<HTMLDivElement | null>
}

interface ColorOption {
  key: string
  bg: string
  name: string
  sub: string
}

const COLOR_OPTIONS: ColorOption[] = [
  {
    key: 'black',
    bg: 'linear-gradient(135deg,#1e1e2e,#0a0a12)',
    name: 'Panther Black',
    sub: 'Edición estándar',
  },
  {
    key: 'white',
    bg: 'linear-gradient(135deg,#c8c8d8,#a0a0b8)',
    name: 'Phantom White',
    sub: 'Edición limitada',
  },
  {
    key: 'purple',
    bg: 'linear-gradient(135deg,#7C3AED,#4a1d96)',
    name: 'Storm Purple',
    sub: 'Edición especial',
  },
  {
    key: 'chrome',
    bg: 'linear-gradient(135deg,#9090a4,#606075)',
    name: 'Midnight Chrome',
    sub: 'Edición premium',
  },
]

export default function Colores({ scrollRootRef }: ColoresProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [selectedColor, setSelectedColor] = useState<string>('black')

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {})
          } else {
            video.pause()
          }
        })
      },
      { root: scrollRootRef.current, threshold: 0.1 }
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [scrollRootRef])

  function handleColorSelect(colorKey: string) {
    setSelectedColor(colorKey)
    window.dispatchEvent(new CustomEvent('colorSelected', { detail: colorKey }))
  }

  return (
    <section id="colores">
      <video
        className="vid-bg"
        id="colores-video"
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src={`${BP}/Fotos/video360.mp4`} type="video/mp4" />
      </video>
      <div className="colores-overlay"></div>
      <div className="colores-content">
        <p className="eyebrow">Personalización</p>
        <h2 className="sec-title">
          Elige tu<br />Panther
        </h2>
        <p style={{ fontSize: '15px', color: 'var(--gr-l)', lineHeight: '1.7', marginTop: '16px', maxWidth: '320px' }}>
          Cuatro acabados únicos. La misma potencia, tu identidad.
        </p>
        <div className="color-list" id="color-list">
          {COLOR_OPTIONS.map((color) => (
            <div
              key={color.key}
              className={selectedColor === color.key ? 'color-item sel' : 'color-item'}
              onClick={() => handleColorSelect(color.key)}
            >
              <div className="ci-sw" style={{ background: color.bg }}></div>
              <div className="ci-info">
                <div className="ci-name">{color.name}</div>
                <div className="ci-sub">{color.sub}</div>
              </div>
              <svg
                className="ci-ck"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
