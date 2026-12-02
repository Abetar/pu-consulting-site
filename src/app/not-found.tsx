import Link from 'next/link';
export default function NotFound() { return <section className="wrap page-title"><p className="mono eyebrow">Página no encontrada</p><h1>Este recorrido<br />termina aquí.</h1><Link className="text-link" href="/obras">Volver al índice de obras</Link></section>; }
