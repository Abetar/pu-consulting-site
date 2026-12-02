'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
export default function Navbar() { const [open, setOpen] = useState(false); const pathname = usePathname(); return <header className="site-header"><div className="wrap nav-inner"><Link href="/" className="brand" onClick={() => setOpen(false)} aria-label="PU Consulting, inicio"><Image src="/pu-consulting-logo-nobg.png" alt="PU Consulting" width={40} height={64} priority/><span>PU Consulting</span></Link><button className="menu-toggle" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={22}/>}</button><nav id="main-nav" className={open ? 'navigation is-open' : 'navigation'} aria-label="Navegación principal" onKeyDown={e => { if (e.key === 'Escape') {
    setOpen(false);
    document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus();
} }}>{[['/', 'Inicio'], ['/obras', 'Obras'], ['/trayectoria', 'Trayectoria'], ['/criterio', 'Criterio'], ['/credenciales', 'Credenciales'], ['/contacto', 'Contacto']].map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={(pathname === href || (href !== '/' && pathname.startsWith(href + '/'))) ? 'page' : undefined}>{label}</Link>)}</nav></div></header>; }
