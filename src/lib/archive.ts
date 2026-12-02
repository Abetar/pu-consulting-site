import content from '../../content/obras.json';
export type Work = {
    slug: string;
    title: string;
    client?: string;
    cover?: string;
    published: boolean;
    year?: string;
    city?: string;
    role?: string;
    challenge?: string;
    decision?: string;
    result?: string;
    clientLogo?: string;
    photos?: {
        src: string;
        alt: string;
        caption: string;
        approved: boolean;
    }[];
};
export const works: Work[] = content.works.filter(w => w.published);
export const updated = content.updated;
export const principles = [['eXactitud', 'Claridad total desde el inicio.'], ['eXecución', 'Bien hecho, a la primera.'], ['eXperiencia compartida', 'Comunicación sin ruido.'], ['eXistencia de orden', 'Obra limpia, segura y productiva.'], ['eXcelencia progresiva', 'Mejora continua en cada entrega.']];
