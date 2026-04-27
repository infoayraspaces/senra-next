'use client'

import React, { useRef, useEffect } from 'react'

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

interface PrecioProps {
  scrollRootRef: React.RefObject<HTMLDivElement | null>
}

export default function Precio({ scrollRootRef }: PrecioProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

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

  function handleReservar(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault()
    const root = scrollRootRef.current
    if (!root) return
    const target = document.getElementById('reservar')
    if (!target) return
    const navOffset = 64
    const targetTop = target.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop - navOffset
    root.scrollTo({ top: targetTop, behavior: 'smooth' })
  }

  return (
    <section id="precio">
      <video
        className="vid-bg"
        id="precio-video"
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src={`${BP}/Fotos/video-encendido.mp4?v=1777242690`} type="video/mp4" />
      </video>
      <div className="precio-overlay"></div>
      <div className="precio-content">
        <div className="precio-badge">
          <span className="badge-dot"></span>
          Preventa activa — Cupos limitados
        </div>
        <p className="precio-lbl">Precio de preventa</p>
        <div className="precio-amt">$3.900.000</div>
        <p className="precio-cop">COP — Anticipo vía WhatsApp</p>
        <div className="precio-perks">
          <div className="precio-perk">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Precio exclusivo preventa
          </div>
          <div className="precio-perk">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Garantía de 1 año
          </div>
          <div className="precio-perk">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Soporte técnico incluido
          </div>
          <div className="precio-perk">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Entrega en Bogotá
          </div>
        </div>
        <a href="#reservar" className="btn btn-pur btn-lg" onClick={handleReservar}>
          Apartar la mía ahora
        </a>
      </div>
    </section>
  )
}
