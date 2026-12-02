import type { MetadataRoute } from 'next';
import { works, updated } from '../lib/archive';
export default function sitemap(): MetadataRoute.Sitemap { return ['', '/obras', '/trayectoria', '/criterio', '/credenciales', '/contacto', '/privacidad', ...works.map(w => '/obras/' + w.slug)].map(route => ({ url: 'https://www.puconsulting.mx' + route, lastModified: new Date(updated + 'T12:00:00Z') })); }
