import type Lenis from 'lenis';

/**
 * Scroll suave a una sección, restando la altura del nav fijo así el título
 * no queda tapado. `#me` (hero) es sticky: su posición no sirve como destino,
 * se va directo a 0. Devuelve false si el destino no existe.
 */
export function scrollToSection(href: string, lenis: Lenis | null): boolean {
  let top: number | HTMLElement = 0;
  let offset = 0;
  if (href !== '#me') {
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return false;
    top = target;
    const nav = document.querySelector('.site-nav');
    offset = -((nav?.getBoundingClientRect().bottom ?? 0) + 16);
  }
  if (lenis) lenis.scrollTo(top, { offset });
  else {
    const y = typeof top === 'number' ? top : top.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
  return true;
}
