import type { Metadata } from 'next';
import { Faq } from '@/components/server/Faq';
import { JsonLd } from '@/components/server/JsonLd';
import { faqLd } from '@/lib/structured';

export const metadata: Metadata = {
    title: 'Preguntas frecuentes sobre alquiler de VR',
    description: 'Respuestas sobre alquiler de Meta Quest 3 en Buenos Aires: juegos, eventos, entrega, seguridad, soporte y reservas.',
    alternates: { canonical: '/faq', languages: { 'es-AR': '/faq' } }
};

export default function FaqPage() {
    return (
        <>
            <JsonLd data={faqLd()} />
            <Faq />
        </>
    );
}
