import type { MetadataRoute } from 'next';
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: '*', allow: '/', disallow: ['/proyectos/', '/api/'] }, sitemap: 'https://www.puconsulting.mx/sitemap.xml' }; }
