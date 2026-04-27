'use client';

import { useRef } from 'react';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Precio from '@/components/Precio';
import Colores from '@/components/Colores';
import Formulario from '@/components/Formulario';

export default function Home() {
  const scrollRootRef = useRef<HTMLDivElement>(null);

  return (
    <div id="scroll-root" ref={scrollRootRef}>
      <Nav scrollRootRef={scrollRootRef} />
      <Hero scrollRootRef={scrollRootRef} />
      <Precio scrollRootRef={scrollRootRef} />
      <Colores scrollRootRef={scrollRootRef} />
      <Formulario scrollRootRef={scrollRootRef} />
    </div>
  );
}
