import Link from 'next/link';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { HardHat, PackageSearch, Users, BarChart, ClipboardCheck, Clock4, FileSearch, FileText, Briefcase, GraduationCap, Settings, Wrench } from 'lucide-react';
import { projects } from '../proyectos/data';
export const services = [
    { name: 'Dirección Técnica Integral', icon: HardHat, text: 'Una visión común para coordinar responsables, alcances y decisiones del proyecto.' },
    { name: 'Abastecimiento de Obra', icon: PackageSearch, text: 'Planeación de suministros alineada con los requerimientos y frentes de trabajo.' },
    { name: 'Capacitación a Contratistas', icon: Users, text: 'Criterios y procesos compartidos para fortalecer el trabajo en campo.' },
    { name: 'Control de Proyecto', icon: BarChart, text: 'Seguimiento de compromisos, costos y avances con información para decidir.' },
    { name: 'Implementación Metodología PU', icon: ClipboardCheck, text: 'Principios de trabajo que convierten la experiencia en procesos claros y replicables.' },
    { name: 'Reporte de Avance de Obra', icon: Clock4, text: 'Visibilidad sobre lo ejecutado, los pendientes y las siguientes acciones.' },
    { name: 'Estimación con generadores', icon: FileSearch, text: 'Documentación y revisión de cantidades para respaldar las estimaciones.' },
    { name: 'Tarjeta de Precio Unitario', icon: FileText, text: 'Análisis de los recursos y conceptos que integran el costo de cada partida.' },
    { name: 'Soporte a Licitación', icon: Briefcase, text: 'Revisión técnica de alcances y propuestas para apoyar una decisión informada.' },
    { name: 'Coaching Técnico Personalizado', icon: GraduationCap, text: 'Acompañamiento enfocado en los retos técnicos de tu equipo.' },
    { name: 'Implementación de procesos PU', icon: Settings, text: 'Organización de rutinas, responsables y entregables adaptados al proyecto.' },
    { name: 'Herramientas Personalizadas', icon: Wrench, text: 'Formatos y herramientas de seguimiento a la medida de tu operación.' }
];
export function SectionHeading({ label, title, text }: {
    label: string;
    title: ReactNode;
    text?: string;
}) { return <div className="section-heading"><div><p className="eyebrow">{label}</p><h2>{title}</h2></div>{text && <p className="muted">{text}</p>}</div>; }
export function ServiceList({ compact = false }: {
    compact?: boolean;
}) { return <div className="service-list">{(compact ? [services[0], services[3], services[7], services[5]] : services).map(({ name, icon: Icon, text }) => <article className="service-row" key={name}><Icon size={24} strokeWidth={1.5} aria-hidden/><h3>{name}</h3><p>{text}</p><Link className="text-link" href="/contacto" aria-label={`Consultar sobre ${name}`}>Consultar</Link></article>)}{compact && <Link className="text-link all-services" href="/servicios">Ver todos los servicios</Link>}</div>; }
export const method = [['eXactitud', 'Claridad total desde el inicio.', 'Definir alcances, criterios y responsables antes de ejecutar.'], ['eXecución', 'Bien hecho, a la primera.', 'Conectar la planeación con el trabajo y las decisiones en campo.'], ['eXperiencia compartida', 'Comunicación sin ruido.', 'Compartir información útil entre todas las especialidades.'], ['eXistencia de orden', 'Obra limpia, segura y productiva.', 'Organizar frentes, documentos y compromisos para dar seguimiento.'], ['eXcelencia progresiva', 'Mejora continua en cada entrega.', 'Aprender de lo ejecutado y ajustar los procesos del proyecto.']];
export function Method({ full = false }: {
    full?: boolean;
}) { return <div className="method-grid">{method.map(([title, text, detail]) => <article key={title}><h3>{title}</h3><p>{text}</p>{full && <p className="muted">{detail}</p>}</article>)}</div>; }
export function ProjectGrid({ limit }: {
    limit?: number;
}) { return <div className="project-grid">{projects.slice(0, limit).map(p => <Link className="project-card" key={p.slug} href={`/proyectos/${p.slug}`}><div className="project-image"><Image src={p.cover} alt={p.title} fill sizes="(max-width: 760px) 100vw, 50vw"/></div><div className="project-caption"><h3>{p.title}</h3><span>{p.location}</span></div><p className="text-link">Ver proyecto</p></Link>)}</div>; }
export function CallToAction() { return <section className="shell cta ruled"><p className="eyebrow">El siguiente paso</p><div className="split"><h2>¿Qué necesita resolver<br /><em>tu proyecto?</em></h2><div><p className="muted">Cuéntanos la etapa, la especialidad y el principal reto. Definamos juntos el siguiente paso.</p><Link className="button" href="/contacto">Conversemos sobre el alcance</Link></div></div></section>; }
export function PageIntro({ label, title, text }: {
    label: string;
    title: ReactNode;
    text: string;
}) { return <section className="shell page-intro"><p className="eyebrow">{label}</p><h1>{title}</h1><p className="intro">{text}</p></section>; }
