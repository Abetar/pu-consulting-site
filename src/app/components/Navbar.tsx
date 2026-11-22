'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
export default function Navbar() { const [open, setOpen] = useState(false); const path = usePathname(); return <header className="site-header"><div className="shell nav-inner"><Link href="/" className="brand" onClick={() => setOpen(false)}><Image src="/pu-consulting-logo-nobg.png" width={52} height={52} alt="PU Consulting" priority/><span>PU Consulting</span></Link><button className="menu-toggle" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button><nav id="main-nav" className={open ? 'navigation is-open' : 'navigation'} aria-label="Navegación principal">{[['/', 'Inicio'], ['/servicios', 'Servicios'], ['/proyectos', 'Proyectos'], ['/nosotros', 'Nosotros'], ['/por-que-pu', 'Metodología'], ['/contacto', 'Hablemos']].map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={(path === href || (href !== '/' && path.startsWith(href + '/'))) ? 'page' : undefined} className={href === '/contacto' ? 'nav-contact' : ''}>{label}</Link>)}</nav></div></header>; }
