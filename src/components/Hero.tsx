'use client';

import React, { useRef, useEffect } from 'react';

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const NAV_HEIGHT = 64;

interface HeroProps {
  scrollRootRef: React.RefObject<HTMLDivElement | null>;
}

export default function Hero({ scrollRootRef }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const scrollRoot = scrollRootRef.current;
    if (!video || !scrollRoot) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { root: scrollRoot, threshold: 0.1 }
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
    };
  }, [scrollRootRef]);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href');
    if (!href || !href.startsWith('#')) return;
    e.preventDefault();

    const scrollRoot = scrollRootRef.current;
    if (!scrollRoot) return;

    const id = href.slice(1);
    const target = id ? document.getElementById(id) : null;

    if (!target) {
      scrollRoot.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    scrollRoot.scrollTo({
      top: target.getBoundingClientRect().top + scrollRoot.scrollTop - NAV_HEIGHT,
      behavior: 'smooth',
    });
  };

  return (
    <section id="hero">
      <video
        className="vid-bg"
        id="hero-video"
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        poster={`${BP}/Fotos/1.png`}
      >
        <source src={`${BP}/Fotos/hero-long.mp4`} type="video/mp4" />
      </video>
      <div className="hero-overlay"></div>
      <div className="hero-content" id="hero-content">
        <p className="eyebrow hero-eyebrow">Eléctrica · Urbana · Colombiana</p>
        <h1 className="hero-title">PANTHER</h1>
        <p className="hero-sub">
          La bici moto eléctrica que Colombia estaba esperando. Potente, silenciosa, y tuya desde $3.900.000 en preventa.
        </p>
        <p className="hero-tagline">The future moves silently</p>
        <div className="hero-actions">
          <a href="#reservar" className="btn btn-pur btn-lg" onClick={handleAnchorClick}>
            Reservar en preventa
          </a>
          <a href="#precio" className="btn btn-out btn-lg btn-ver-precio" onClick={handleAnchorClick}>
            Ver precio
          </a>
        </div>
      </div>
      <div className="hero-stats">
        <div className="hstat">
          <div className="hstat-n">55<sup>km</sup></div>
          <div className="hstat-l">Autonomía</div>
        </div>
        <div className="hstat">
          <div className="hstat-n">40<sup>km/h</sup></div>
          <div className="hstat-l">Vel. máxima</div>
        </div>
        <div className="hstat">
          <div className="hstat-n">2<sup>h</sup></div>
          <div className="hstat-l">Carga rápida</div>
        </div>
        <div className="hstat hstat-d">
          <div className="hstat-n">800<sup>W</sup></div>
          <div className="hstat-l">Motor</div>
        </div>
        <div className="hstat">
          <div className="hstat-n">LITIO</div>
          <div className="hstat-l">Batería extraíble</div>
        </div>
        <div className="hstat hstat-d">
          <div className="hstat-n">DISCO</div>
          <div className="hstat-l">Frenos del. y tras.</div>
        </div>
      </div>
    </section>
  );
}
