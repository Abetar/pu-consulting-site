import Link from 'next/link';
import Image from 'next/image';
import { works } from '../../lib/archive';
export function PageTitle({label,title,description}:{label:string;title:React.ReactNode;description?:string}){return <section className="page-title wrap"><p className="mono eyebrow">{label}</p><h1>{title}</h1>{description&&<p className="lede">{description}</p>}</section>}
export function WorkIndex(){return <ol className="work-index">{works.map((work,i)=><li key={work.slug}><Link href={'/obras/'+work.slug} className="work-row">{work.cover&&<div className="work-cover"><Image src={work.cover} alt={work.title} fill sizes="(max-width:760px) 100vw, 50vw"/></div>}<span className="mono work-number">{String(i+1).padStart(2,'0')}</span><h3>{work.title}</h3>{work.client&&<span className="work-client"><span className="mono">Cliente</span>{work.client}</span>}<span className="work-view">Ver fotografías</span></Link></li>)}</ol>}
