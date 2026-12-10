import { Footer } from '@/components/server/Footer';
import { Header } from '@/components/server/Header';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { asset, site } from '@/lib/site';
import { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import { RetroBackgroundLoader } from '@/components/client/RetroBackgroundLoader';
import { JsonLd } from '@/components/server/JsonLd';
import './globals.css';

const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'VR.CASE',
    url: site.url,
    telephone: '+54 11 2782-7150',
    address: {
        '@type': 'PostalAddress',
        addressLocality: 'Buenos Aires',
        addressRegion: 'CABA',
        addressCountry: 'AR',
    },
    areaServed: {
        '@type': 'City',
        name: 'Buenos Aires',
    },
    priceRange: '$$',
    sameAs: ['https://www.instagram.com/vr.case.ar'],
};

export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: {
        default: 'Alquiler VR Meta Quest 3 Buenos Aires',
        template: '%s | VR.CASE',
    },
    description:
        "Alquilá lentes Meta Quest 3 para eventos y uso personal en Buenos Aires. Entrega coordinada en CABA y zona norte, con soporte incluido.",
    alternates: {
        canonical: site.url,
        languages: { "es-AR": "/" }
    },
    openGraph: {
        type: "website",
        locale: "es_AR",
        url: site.url,
        title: "VR Buenos Aires — Alquiler VR Meta Quest 3 | VR.CASE",
        description:
            "Alquilá lentes Meta Quest 3 para eventos y uso personal en Buenos Aires. Entrega coordinada en CABA y zona norte, con soporte incluido.",
        siteName: "VR.CASE",
        images: [{
            url: asset('/images/on-station.webp'),
            alt: 'VR.CASE — Alquiler de realidad virtual en Buenos Aires',
        }]
    },
    twitter: {
        card: "summary_large_image",
        title: "VR Buenos Aires — Alquiler de lentes VR Meta Quest 3 | VR.CASE",
        description: "Alquiler de realidad virtual en Buenos Aires con Meta Quest 3. Entrega coordinada en CABA y zona norte y soporte.",
        images: [asset('/images/on-station.webp')]
    },
    robots: { index: true, follow: true },
    icons: {
        icon: asset(site.faviconPath),
        shortcut: asset(site.faviconPath),
    }
};

export default function RootLayout({children}: {children: React.ReactNode}) {
    return (
        <html lang="es-AR">
            <AppRouterCacheProvider>
                <body className="relative min-h-screen overflow-x-hidden bg-[#04000f] text-[#f4f0ff]">
                    <RetroBackgroundLoader />
                    <JsonLd data={localBusinessSchema} />
                    <div className="relative z-10 flex min-h-screen flex-col">
                        <Header />
                        <main className="flex-1">{children}</main>
                        <Footer />
                        <Analytics />
                    </div>
                </body>
            </AppRouterCacheProvider>
        </html>
    );
}
