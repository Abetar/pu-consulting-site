import { PageTitle, WorkIndex } from '../components/Archive';
export const metadata = { title: 'Obras', description: 'Índice de obra de Ulises Gómez. PU Consulting, ingeniería de fachadas y ventanería.', alternates: { canonical: '/obras' } };
export default function Obras() { return <><PageTitle label="Archivo de obra" title="Obras"/><section className="wrap page-content"><WorkIndex /></section></>; }
