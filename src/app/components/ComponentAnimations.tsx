'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Progressive enhancement: content stays visible without JavaScript or motion. */
export default function ComponentAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches || !('IntersectionObserver' in window)) return;

    const animations = new Set<Animation>();
    const selector = [
      '.hero-copy > *', '.hero-photo', '.principles > span',
      '.page-intro > *', '.section-heading', '.split > div', '.split > h2',
      '.service-row', '.method-grid > article', '.project-card',
      '.values-grid > article', '.role-grid > article', '.wide-photo',
      '.gallery-photo', '.faq > details', '.contact-aside',
      '.contact-form > .field', '.contact-form > div:last-child', '.footer-top > div',
    ].join(',');

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (preference.matches) continue;
        const element = entry.target as HTMLElement;
        const siblings = element.parentElement
          ? Array.from(element.parentElement.children).filter(child => child.matches(selector))
          : [];
        const delay = Math.max(0, siblings.indexOf(element) % 4) * 65;
        const animation = element.animate(
          [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 620, delay, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' },
        );
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      }
    }, { threshold: 0.08 });

    document.querySelectorAll(selector).forEach(element => {
      // Avoid animating both a parent and its child.
      if (!element.parentElement?.closest(selector)) observer.observe(element);
    });
    const stop = () => {
      if (!preference.matches) return;
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
      animations.clear();
    };
    preference.addEventListener('change', stop);
    return () => {
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
      preference.removeEventListener('change', stop);
    };
  }, [pathname]);

  return null;
}
