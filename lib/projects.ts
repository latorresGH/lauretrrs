import type { Localized } from '@/lib/language';

type Item = { title: Localized; text: Localized };

export type Project = {
  slug: string;
  name: string;
  /** Descripción corta (carrusel, lista y metadata). */
  type: Localized;
  img: string;
  gallery?: string[];
  period: Localized;
  context: Localized;
  url?: string;
  stack: string[];
  summary: Localized;
  items: Item[];
};

const L = (es: string, en: string): Localized => ({ es, en });
const item = (tEs: string, tEn: string, es: string, en: string): Item => ({ title: L(tEs, tEn), text: L(es, en) });
const freelance = L('Freelance — cliente independiente', 'Freelance — independent client');

/** Fuente única de proyectos: la usan el hero, /proyectos y /proyectos/[slug]. */
export const PROJECTS: Project[] = [
  {
    slug: 'puente-tv',
    name: 'Puente TV',
    type: L('Sitio de noticias y streaming en vivo para un medio de Santa Fe.', 'News and live-streaming site for a media outlet in Santa Fe.'),
    img: '/images/puentetv-mockup.webp',
    period: L('Ago 2026 — Oct 2026', 'Aug 2026 — Oct 2026'),
    context: freelance,
    url: 'https://puentetv.com.ar',
    stack: ['Next.js', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'Cloudinary', 'Docker'],
    summary: L(
      'Desarrollo full-stack de un sitio de noticias y transmisión en vivo para un medio local de Santa Fe, desde el panel de administración hasta el despliegue.',
      'Full-stack development of a news and live-broadcast site for a local media outlet in Santa Fe, from the admin panel to deployment.',
    ),
    items: [
      item('Panel de administración', 'Admin panel', 'Gestión de noticias, programas, grilla de programación, sponsors y configuración del sitio.', 'Management of news, shows, programming schedule, sponsors and site settings.'),
      item('Integraciones', 'Integrations', 'Detección del estado en vivo con YouTube y Kick (con caché y control de cuota de API), imágenes en Cloudinary y notificaciones web push.', 'Live-status detection with YouTube and Kick (with caching and API quota control), images on Cloudinary and web push notifications.'),
      item('Infraestructura', 'Infrastructure', 'Despliegue propio en VPS (Hetzner) con Docker Compose, backend privado y acceso público vía Cloudflare Tunnel con dominio .com.ar.', 'Self-managed deployment on a Hetzner VPS with Docker Compose, private backend and public access through Cloudflare Tunnel on a .com.ar domain.'),
      item('Auditoría', 'Audit', 'Auditoría técnica y correcciones de SEO (sitemap, Search Console), accesibilidad, seguridad y requisitos legales.', 'Technical audit and fixes for SEO (sitemap, Search Console), accessibility, security and legal requirements.'),
    ],
  },
  {
    slug: 'afterpanch',
    name: 'AfterPanch',
    type: L('Plataforma de venta y gestión gastronómica con POS y pedidos en tiempo real.', 'Food sales and management platform with POS and real-time ordering.'),
    img: '/images/exp-afterpanch.jpg',
    period: L('2025 — Actualidad', '2025 — Present'),
    context: freelance,
    url: 'https://afterpanch.com.ar',
    stack: ['Next.js', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'WebSockets', 'Docker'],
    summary: L(
      'Plataforma de gestión y venta gastronómica en producción: del pedido del cliente a la cocina, la caja y el stock.',
      'Food sales and management platform running in production: from the customer order to the kitchen, the register and inventory.',
    ),
    items: [
      item('Panel de administración', 'Admin panel', 'Productos, extras, aderezos, categorías, insumos, proveedores, ofertas y usuarios.', 'Products, extras, condiments, categories, supplies, suppliers, deals and users.'),
      item('POS y cocina', 'POS and kitchen', 'Punto de venta y panel de cocina en tiempo real con notificaciones vía WebSockets; cuentas abiertas y caja registradora con historial paginado.', 'Point of sale and real-time kitchen display with WebSocket notifications; open tabs and a cash register with paginated history.'),
      item('Stock', 'Inventory', 'Consumo automático por categoría de producto y registro de movimientos para auditoría.', 'Automatic consumption by product category and a movement log for auditing.'),
      item('Pedidos y envíos', 'Orders and delivery', 'Tracking en tiempo real, costo de envío por zonas (radio, anillos y polígonos en mapa) y demora configurable, automática o manual.', 'Real-time tracking, zone-based delivery fees (radius, rings and map polygons) and configurable wait times, automatic or manual.'),
      item('Seguridad', 'Security', 'Autenticación con JWT en cookies HttpOnly, WebSockets con salas y autenticación, y validación de precios del lado del servidor tras una auditoría técnica.', 'JWT authentication in HttpOnly cookies, authenticated WebSocket rooms, and server-side price validation following a technical audit.'),
      item('Infraestructura', 'Infrastructure', 'VPS (Hetzner) con Docker Compose y Cloudflare Tunnel; backups automáticos nocturnos de PostgreSQL.', 'Hetzner VPS with Docker Compose and Cloudflare Tunnel; automated nightly PostgreSQL backups.'),
    ],
  },
  {
    slug: 'rush-fragances',
    name: 'Rush Fragances',
    type: L('E-commerce de perfumes con pedidos automáticos por WhatsApp.', 'Perfume e-commerce with automated orders over WhatsApp.'),
    img: '/images/exp-perfumes.jpg',
    period: L('Dic 2025 — Ene 2026', 'Dec 2025 — Jan 2026'),
    context: freelance,
    stack: ['Next.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'Cloudinary'],
    summary: L(
      'Plataforma e-commerce full-stack para una tienda de perfumes, con un flujo de compra a medida que termina en WhatsApp.',
      'Full-stack e-commerce platform for a perfume store, with a custom checkout flow that ends on WhatsApp.',
    ),
    items: [
      item('Catálogo', 'Catalog', 'Gestión completa de perfumes, acordes, notas y pedidos.', 'Full management of perfumes, accords, notes and orders.'),
      item('Administración', 'Administration', 'Panel con carga y optimización de imágenes mediante Cloudinary.', 'Admin panel with image upload and optimization through Cloudinary.'),
      item('Compra', 'Checkout', 'Flujo personalizado sin pago online, que genera los pedidos automáticamente vía WhatsApp.', 'Custom flow without online payment that generates orders automatically over WhatsApp.'),
      item('Interfaz', 'Interface', 'Diseño responsive con foco en la usabilidad.', 'Responsive design focused on usability.'),
    ],
  },
  {
    slug: 'stickeando',
    name: 'Stickeando',
    type: L('Gestión de pedidos y operaciones para un e-commerce de stickers.', 'Order and operations management for a sticker e-commerce business.'),
    img: '/images/exp-stickeando.jpg',
    period: L('Dic 2024 — Mar 2025', 'Dec 2024 — Mar 2025'),
    context: freelance,
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express'],
    summary: L(
      'Plataforma web para gestionar los pedidos y las operaciones internas de un negocio e-commerce de stickers.',
      'Web platform to manage orders and internal operations for a sticker e-commerce business.',
    ),
    items: [
      item('Backend', 'Backend', 'Node.js y Express, con autenticación y gestión de órdenes.', 'Node.js and Express, with authentication and order management.'),
      item('Frontend', 'Frontend', 'Next.js, TypeScript y Tailwind CSS, organizado con hooks personalizados y componentes reutilizables.', 'Next.js, TypeScript and Tailwind CSS, organized with custom hooks and reusable components.'),
      item('Carrito y usuarios', 'Cart and users', 'Carrito con persistencia y manejo de usuarios.', 'Persistent cart and user management.'),
    ],
  },
  {
    slug: 'nautica',
    name: 'Náutica',
    type: L('Sistema de gestión para una guardería náutica.', 'Management system for a boat storage facility.'),
    img: '/images/nautica.webp',
    period: L('2025', '2025'),
    context: L('Académico — Práctica profesionalizante 2', 'Academic — Professional practice 2'),
    stack: ['React', 'Java', 'Spring Boot', 'PostgreSQL'],
    summary: L(
      'Sistema para la operación diaria de una guardería náutica, con flujos de negocio claros y escalables.',
      'System for the daily operation of a boat storage facility, with clear and scalable business flows.',
    ),
    items: [
      item('Gestión', 'Management', 'Inscripciones, horarios y usuarios.', 'Registrations, schedules and users.'),
      item('Reportes', 'Reports', 'Reportes operativos y generación automatizada de reportes para el seguimiento de inscripciones y horarios.', 'Operational reports, generated automatically to track registrations and schedules.'),
    ],
  },
  {
    slug: 'streaming',
    name: 'Streaming',
    type: L('Plataforma de streaming full-stack con métricas y panel de administración.', 'Full-stack streaming platform with metrics and an admin panel.'),
    img: '/images/streaming.jpg',
    period: L('2025', '2025'),
    context: L('Académico — Práctica profesionalizante 1', 'Academic — Professional practice 1'),
    stack: ['Symfony', 'PHP'],
    summary: L(
      'Plataforma de streaming desarrollada de punta a punta con Symfony y PHP.',
      'Streaming platform built end to end with Symfony and PHP.',
    ),
    items: [
      item('Contenido', 'Content', 'Subir, borrar y modificar contenido.', 'Upload, delete and edit content.'),
      item('Administración', 'Administration', 'Sistema de administración y control de usuarios.', 'Administration system and user control.'),
      item('Métricas', 'Metrics', 'Control de los más vistos y estadísticas básicas de uso y contenido popular.', 'Most-watched tracking and basic stats on usage and popular content.'),
    ],
  },
];
