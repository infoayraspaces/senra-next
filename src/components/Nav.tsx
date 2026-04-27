'use client';

import React, { useRef, useEffect } from 'react';

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const NAV_HEIGHT = 64;

interface NavProps {
  scrollRootRef: React.RefObject<HTMLDivElement | null>;
}

export default function Nav({ scrollRootRef }: NavProps) {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const scrollRoot = scrollRootRef.current;
    if (!scrollRoot) return;

    const handleScroll = () => {
      if (!navRef.current) return;
      if (scrollRoot.scrollTop > 60) {
        navRef.current.classList.add('scrolled');
      } else {
        navRef.current.classList.remove('scrolled');
      }
    };

    scrollRoot.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      scrollRoot.removeEventListener('scroll', handleScroll);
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
    <nav id="main-nav" ref={navRef}>
      <a href="#" className="nav-logo" onClick={handleAnchorClick}>
        SENR<em>A</em>
      </a>
      <ul className="nav-links">
        <li><a href="#precio" onClick={handleAnchorClick}>Precio</a></li>
        <li><a href="#colores" onClick={handleAnchorClick}>Colores</a></li>
        <li><a href="#reservar" onClick={handleAnchorClick}>Reservar</a></li>
      </ul>
      <a href="#reservar" className="btn btn-pur" onClick={handleAnchorClick}>
        Reservar ahora
      </a>
    </nav>
  );
}
