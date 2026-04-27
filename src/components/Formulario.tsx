'use client';

import { useState, useEffect, useRef } from 'react';
import Footer from './Footer';

const WA_NUMBER = '573001234567';

interface FormularioProps {
  scrollRootRef: React.RefObject<HTMLDivElement | null>;
}

const Formulario = ({ scrollRootRef }: FormularioProps) => {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [localidad, setLocalidad] = useState('');
  const [color, setColor] = useState('Panther Black');
  const [mensaje, setMensaje] = useState('');

  const sectionRef = useRef<HTMLElement>(null);
  const nombreRef = useRef<HTMLInputElement>(null);
  const telefonoRef = useRef<HTMLInputElement>(null);
  const localidadRef = useRef<HTMLInputElement>(null);

  // Reveal animation via IntersectionObserver
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements = section.querySelectorAll<HTMLElement>('.reveal');
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        root: scrollRootRef.current,
        threshold: 0.15,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [scrollRootRef]);

  // Listen for colorSelected CustomEvent
  const COLOR_KEY_MAP: Record<string, string> = {
    black: 'Panther Black',
    white: 'Phantom White',
    purple: 'Storm Purple',
    chrome: 'Midnight Chrome',
  };

  useEffect(() => {
    const handleColorSelected = (e: Event) => {
      const key = (e as CustomEvent<string>).detail;
      const name = COLOR_KEY_MAP[key];
      if (name) setColor(name);
    };

    window.addEventListener('colorSelected', handleColorSelected);
    return () => {
      window.removeEventListener('colorSelected', handleColorSelected);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    let isValid = true;

    if (!nombre.trim()) {
      if (nombreRef.current) nombreRef.current.style.borderColor = 'red';
      isValid = false;
    }
    if (!telefono.trim()) {
      if (telefonoRef.current) telefonoRef.current.style.borderColor = 'red';
      isValid = false;
    }
    if (!localidad.trim()) {
      if (localidadRef.current) localidadRef.current.style.borderColor = 'red';
      isValid = false;
    }

    if (!isValid) return;

    const lines = [
      `Hola, quiero reservar una Senra Panther.`,
      ``,
      `Nombre: ${nombre}`,
      `Teléfono: ${telefono}`,
      email ? `Email: ${email}` : null,
      `Localidad/Barrio: ${localidad}`,
      `Color preferido: ${color}`,
      mensaje ? `Mensaje: ${mensaje}` : null,
    ]
      .filter((line) => line !== null)
      .join('\n');

    window.open(
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const resetBorder = (ref: React.RefObject<HTMLInputElement | null>) => {
    if (ref.current) ref.current.style.borderColor = '';
  };

  return (
    <section id="reservar" ref={sectionRef}>
      <div className="form-wrap">
        <div className="form-left reveal">
          <p className="eyebrow">Preventa exclusiva</p>
          <h2 className="sec-title" style={{ marginTop: '14px' }}>
            Reserva tu<br />Panther
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--gr-l)', lineHeight: '1.7', marginTop: '20px' }}>
            Cupos de preventa limitados. Asegura el tuyo hoy y sé de los primeros en tener la Panther en Bogotá.
          </p>
          <div className="form-steps">
            <div className="form-step">
              <div className="step-n">01</div>
              <div className="step-c">
                <h4>Completa el formulario</h4>
                <p>Ingresa tus datos y el color que prefieres para tu Panther.</p>
              </div>
            </div>
            <div className="form-step">
              <div className="step-n">02</div>
              <div className="step-c">
                <h4>Contacto vía WhatsApp</h4>
                <p>Nos contactaremos por WhatsApp para coordinar los detalles del anticipo.</p>
              </div>
            </div>
            <div className="form-step">
              <div className="step-n">03</div>
              <div className="step-c">
                <h4>Recibe tu Panther</h4>
                <p>Te notificamos cuando tu moto esté lista para entrega en Bogotá.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="reveal">
          <form className="presale-form" id="presale-form" noValidate onSubmit={handleSubmit}>
            <div className="fg">
              <label htmlFor="nombre">Nombre completo</label>
              <input
                type="text"
                id="nombre"
                placeholder="Tu nombre"
                required
                autoComplete="name"
                value={nombre}
                onChange={(e) => {
                  setNombre(e.target.value);
                  resetBorder(nombreRef);
                }}
                ref={nombreRef}
              />
            </div>
            <div className="fg-row">
              <div className="fg">
                <label htmlFor="telefono">Teléfono</label>
                <input
                  type="tel"
                  id="telefono"
                  placeholder="300 000 0000"
                  required
                  autoComplete="tel"
                  value={telefono}
                  onChange={(e) => {
                    setTelefono(e.target.value);
                    resetBorder(telefonoRef);
                  }}
                  ref={telefonoRef}
                />
              </div>
              <div className="fg">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  placeholder="tu@email.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="fg">
              <label htmlFor="localidad">Localidad / Barrio en Bogotá</label>
              <input
                type="text"
                id="localidad"
                placeholder="Ej: Chapinero, Usaquén, Suba..."
                required
                value={localidad}
                onChange={(e) => {
                  setLocalidad(e.target.value);
                  resetBorder(localidadRef);
                }}
                ref={localidadRef}
              />
            </div>
            <div className="fg">
              <label htmlFor="color-select">Color preferido</label>
              <select id="color-select" value={color} onChange={(e) => setColor(e.target.value)}>
                <option value="Panther Black">Panther Black</option>
                <option value="Phantom White">Phantom White</option>
                <option value="Storm Purple">Storm Purple</option>
                <option value="Midnight Chrome">Midnight Chrome</option>
              </select>
            </div>
            <div className="fg">
              <label htmlFor="mensaje">Mensaje adicional (opcional)</label>
              <input
                type="text"
                id="mensaje"
                placeholder="¿Alguna pregunta o comentario?"
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
              />
            </div>
            <button type="submit" className="btn-wa">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
              </svg>
              Reservar por WhatsApp
            </button>
            <p className="form-note">
              Al enviar, serás redirigido a WhatsApp con tus datos prellenados.<br />
              Nos contactaremos por WhatsApp para coordinar los detalles del anticipo.
            </p>
          </form>
        </div>
      </div>
      <Footer />
    </section>
  );
};

export default Formulario;
