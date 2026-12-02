import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import Navbar from './components/Navbar';
import ComponentAnimations from './components/ComponentAnimations';
export const metadata: Metadata = { metadataBase: new URL('https://www.puconsulting.mx'), title: { default: 'Ulises Gómez | PU Consulting', template: '%s | Ulises Gómez · PU Consulting' }, description: 'Archivo de obra y trayectoria de Ulises Gómez, Director General de PU Consulting. Ingeniería de fachadas y ventanería en Monterrey, N.L.', openGraph: { type: 'website', locale: 'es_MX', siteName: 'PU Consulting', title: 'Ulises Gómez · PU Consulting', description: 'Ingeniería de fachadas y ventanería. Archivo de obra, trayectoria y criterio técnico.', images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Ulises Gómez · PU Consulting. Ingeniería de fachadas y ventanería.' }] }, twitter: { card: 'summary_large_image', images: ['/og-image.png'] } };
export default function RootLayout({ children }: {
    children: React.ReactNode;
}) { return <html lang="es-MX"><head><meta name="google-site-verification" content="e4o1fhgJCysu2DQLONjF4LSsZDTIEFF6VW0mVLT1Jhw"/></head><body><a className="skip-link" href="#contenido">Saltar al contenido</a><Navbar /><ComponentAnimations /><main id="contenido">{children}</main><footer className="site-footer wrap"><div className="footer-identity"><Link href="/">PU Consulting</Link><span>Ulises Gómez</span></div><div className="footer-meta"><span>Monterrey, N.L.</span><span>Actualizado: diciembre de 2026</span><Link href="/privacidad">Privacidad</Link><a className="dev-credit" href="https://agsolutions.dev/" rel="noopener noreferrer" target="_blank">AG Solution Dev</a></div></footer></body></html>; }
