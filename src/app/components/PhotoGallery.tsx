'use client';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { X } from 'lucide-react';
export default function PhotoGallery({ images, title }: {
    images: string[];
    title: string;
}) { const dialog = useRef<HTMLDialogElement>(null); const [index, setIndex] = useState(0); return <><div className="gallery-detail">{images.map((src, i) => <button className="gallery-photo" key={src} aria-label={`Ampliar ${title}, fotografía ${i + 1}`} onClick={() => { setIndex(i); dialog.current?.showModal(); }}><Image src={src} alt={`${title}, fotografía ${i + 1}`} fill sizes="(max-width:760px) 100vw, 50vw"/></button>)}</div><dialog ref={dialog} className="photo-dialog" aria-label={`Fotografías de ${title}`} onClick={e => { if (e.target === dialog.current)
    dialog.current?.close(); }} onKeyDown={e => { if (e.key === 'ArrowRight')
    setIndex((index + 1) % images.length); if (e.key === 'ArrowLeft')
    setIndex((index - 1 + images.length) % images.length); }}><div className="dialog-inner"><button className="dialog-close" aria-label="Cerrar fotografía" onClick={() => dialog.current?.close()}><X /></button><div className="dialog-image"><Image src={images[index]} alt={`${title}, fotografía ${index + 1}`} fill sizes="90vw"/></div><div className="dialog-controls"><button onClick={() => setIndex((index - 1 + images.length) % images.length)}>Anterior</button><span aria-live="polite">{index + 1} / {images.length}</span><button onClick={() => setIndex((index + 1) % images.length)}>Siguiente</button></div></div></dialog></>; }
