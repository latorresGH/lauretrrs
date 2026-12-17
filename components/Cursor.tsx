'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

/**
 * Cursor personalizado: dot blanco de 10px con mix-blend-mode difference.
 * Sigue el mouse 1:1 (sin lag) para no perder de vista el puntero real —
 * como reemplaza al cursor nativo (cursor:none en body), cualquier retraso
 * desorienta al usuario.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const dot = dotRef.current;
    if (!dot) return;

    let shown = false;
    // solo mouse real: en touch, el tap emula un mousemove y dejaba el punto clavado
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      gsap.set(dot, { x: e.clientX, y: e.clientY });
      if (!shown) {
        shown = true;
        gsap.to(dot, { opacity: 1, duration: 0.4 });
      }
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return;
      shown = false;
      gsap.killTweensOf(dot);
      gsap.set(dot, { opacity: 0 });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
    };
  });

  return (
    <div
      ref={dotRef}
      aria-hidden
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: 10,
        height: 10,
        marginTop: -5,
        marginLeft: -5,
        borderRadius: '50%',
        background: '#fff',
        mixBlendMode: 'difference',
        pointerEvents: 'none',
        zIndex: 10000,
        opacity: 0,
        willChange: 'transform',
      }}
    />
  );
}
