import Link from 'next/link';
import type { Metadata } from 'next';
import { PrivateEventProducts } from '@/components/server/PrivateEventProducts';
import { JsonLd } from '@/components/server/JsonLd';
import { asset } from '@/lib/site';
import { privatePricingBreadcrumbLd, privateEventServiceLd } from '@/lib/structured';

export const metadata: Metadata = {
    title: 'Fiestas VR y cumpleaños en Buenos Aires',
    description: 'Organizá una fiesta VR para niños, adolescentes o adultos en Buenos Aires. Meta Quest 3 para cumpleaños y celebraciones con entrega y soporte.',
    keywords: [
        'fiestas VR Buenos Aires',
        'cumpleaños VR Buenos Aires',
        'fiestas infantiles realidad virtual',
        'realidad virtual para adultos',
        'alquiler VR para cumpleaños',
    ],
    alternates: { canonical: '/precios', languages: { 'es-AR': '/precios' } },
    openGraph: {
        type: 'website',
        locale: 'es_AR',
        title: 'Fiestas VR y cumpleaños en Buenos Aires',
        description: 'Experiencias Meta Quest 3 para cumpleaños, fiestas infantiles y celebraciones de adultos.',
        url: '/precios',
        images: [{ url: asset('/images/on-station.webp') }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Fiestas VR y cumpleaños en Buenos Aires | VR.CASE',
        description: 'Experiencias Meta Quest 3 para chicos, adolescentes y adultos.',
        images: [asset('/images/on-station.webp')],
    },
};

export default function PrivatePricingPage() {
    return (
        <>
            <JsonLd data={privatePricingBreadcrumbLd()} />
            <JsonLd data={privateEventServiceLd()} />

            <section className="container pt-24 pb-10 text-center md:pb-14">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-secondary">Precios para particulares</p>
                <h1 className="mx-auto max-w-5xl text-4xl font-extrabold md:text-6xl">
                    Fiestas VR, cumpleaños y celebraciones en Buenos Aires
                </h1>
                <p className="mx-auto mt-6 max-w-4xl text-lg leading-relaxed text-white/90 md:text-xl">
                    Llevamos experiencias de realidad virtual con Meta Quest 3 a tu casa, salón o lugar de festejo. Organizamos propuestas para niños, adolescentes y adultos con equipos listos para jugar y soporte durante la experiencia.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                    <a href="https://wa.me/5491127827150" target="_blank" rel="noopener noreferrer" className="btn text-center">
                        Consultar disponibilidad
                    </a>
                    <Link href="/alquiler" className="btn btn--ghost text-center">
                        Precios para empresas
                    </Link>
                </div>
            </section>

            <PrivateEventProducts />

            <section className="container pb-12 md:pb-20">
                <div className="rounded-3xl border border-white/20 bg-white/10 p-7 text-center backdrop-blur md:p-10">
                    <h2 className="text-2xl font-extrabold md:text-3xl">¿Cómo reservás tu experiencia VR?</h2>
                    <p className="mx-auto mt-4 max-w-3xl text-lg text-white/90">
                        Escribinos con la fecha, el barrio, las edades de los invitados y la cantidad aproximada de personas. Te recomendamos el formato ideal y coordinamos la entrega.
                    </p>
                </div>
            </section>
        </>
    );
}
