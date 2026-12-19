import { Faq } from '@/components/server/Faq';
import { JsonLd } from '@/components/server/JsonLd';
import { faqBreadcrumbLd, faqLd } from '@/lib/structured';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/metadata';

export const metadata: Metadata = createPageMetadata({
    title: 'Preguntas frecuentes sobre alquiler de VR',
    description: 'Respuestas sobre alquiler de Meta Quest 3 en Buenos Aires: juegos, eventos, entrega, seguridad, soporte y reservas.',
    path: '/faq',
});

export default function FaqPage() {
    return (
        <>
            <JsonLd data={faqLd()} />
            <JsonLd data={faqBreadcrumbLd()} />
            <Faq />
        </>
    );
}
