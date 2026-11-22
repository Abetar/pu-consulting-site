import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjectBySlug, projects } from '../data';
import { PageIntro, CallToAction } from '../../components/SiteSections';
import PhotoGallery from '../../components/PhotoGallery';
export function generateStaticParams() { return projects.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: {
    params: Promise<{
        slug: string;
    }>;
}) { const { slug } = await params; const p = getProjectBySlug(slug); return { title: p ? `${p.title} | PU Consulting` : 'Proyecto no encontrado | PU Consulting', description: p ? `Galería de ${p.title} en ${p.location}.` : undefined, openGraph: p ? { images: [p.cover] } : undefined }; }
export default async function Page({ params }: {
    params: Promise<{
        slug: string;
    }>;
}) { const { slug } = await params; const p = getProjectBySlug(slug); if (!p)
    notFound(); return <><nav className="shell project-breadcrumb" aria-label="Ruta de navegación"><Link href="/proyectos">Todos los proyectos</Link></nav><PageIntro label="Galería de proyectos" title={p.title} text={`${p.location} · ${p.category}`}/><section className="shell page-content"><PhotoGallery images={Array.from(new Set([p.cover, ...p.gallery]))} title={p.title}/></section><CallToAction /></>; }
