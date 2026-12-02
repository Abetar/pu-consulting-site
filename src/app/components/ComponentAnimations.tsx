'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
export default function ComponentAnimations() { const pathname = usePathname(); useEffect(() => { const preference = matchMedia('(prefers-reduced-motion: reduce)'); if (preference.matches || !('IntersectionObserver' in window))
    return; const animations = new Set<Animation>(); const selector = '.author-hero > *, .page-title > *, .section-heading, .work-index li, .editorial-split > div, .topic-list > p, .principle-list > article, .professional-record > *, .work-title > *, .contact-form > .field, .record article, .work-photos figure'; const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (!entry.isIntersecting)
    return; observer.unobserve(entry.target); if (preference.matches)
    return; const e = entry.target as HTMLElement; const siblings = Array.from(e.parentElement?.children || []).filter(c => c.matches(selector)); const animation = e.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 650, delay: Math.max(0, siblings.indexOf(e) % 4) * 55, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }); animations.add(animation); animation.onfinish = () => animations.delete(animation); }); }, { threshold: .06 }); document.querySelectorAll(selector).forEach(e => { if (!e.parentElement?.closest(selector))
    observer.observe(e); }); const stop = () => { if (preference.matches) {
    observer.disconnect();
    animations.forEach(a => a.cancel());
} }; preference.addEventListener('change', stop); return () => { observer.disconnect(); animations.forEach(a => a.cancel()); preference.removeEventListener('change', stop); }; }, [pathname]); return null; }
