import { pricingItems } from '@/app/constants';
import { faqCategories } from '@/app/data/faq';
import type { Game, Offer } from '@/types/allTypes';
import { absoluteAsset, site } from '@/lib/site';
import { buildGameSlug } from '@/lib/games/links';

const instagramProfile = 'https://www.instagram.com/vr.case.ar';

const baseAddress = {
    '@type': 'PostalAddress',
    addressLocality: 'Buenos Aires',
    addressCountry: 'AR',
};

const areaServed = [
    { '@type': 'City', name: 'Ciudad Autónoma de Buenos Aires' },
    { '@type': 'AdministrativeArea', name: 'Zona Norte' },
];

const contactPoint = {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    telephone: '+54 11 2782-7150',
    email: 'vr.case.ar@gmail.com',
    areaServed: 'AR',
    availableLanguage: ['es-AR'],
};

const organization = {
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: 'VR.CASE',
    url: site.url,
    logo: absoluteAsset('/icons/logo-no-back.webp'),
    sameAs: [instagramProfile],
    contactPoint,
};

export const organizationLd = () => ({
    '@context': 'https://schema.org',
    ...organization,
});

function createLocalBusinessSchema(path: string, description: string) {
    return {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': `${site.url}${path}#local-business`,
        name: 'VR.CASE',
        url: `${site.url}${path}`,
        image: absoluteAsset('/images/on-station.webp'),
        description,
        telephone: '+54 11 2782-7150',
        email: 'vr.case.ar@gmail.com',
        address: baseAddress,
        areaServed,
        priceRange: '$$',
    };
}

function flattenOffers(): Offer[] {
    return Object.values(pricingItems).flat();
}

function getOffers() {
    return flattenOffers().map((offer) => ({
        '@type': 'Offer',
        '@id': `${site.url}/alquiler#offer-${offer.id}`,
        name: offer.title,
        description: `${offer.rentLimit}. ${offer.headsets} x Meta Quest 3.`,
        price: offer.price,
        priceCurrency: 'ARS',
        url: `${site.url}/alquiler#${offer.id}`,
        itemOffered: {
            '@type': 'Service',
            name: `${offer.title} para ${offer.headsets} visores Meta Quest 3`,
        },
    }));
}

export const homeRentalLd = () => createLocalBusinessSchema(
    '',
    'Alquiler de lentes VR Meta Quest 3 para eventos y uso personal en Buenos Aires. Entrega coordinada y soporte incluido.',
);

export const vrServiceLd = () => createLocalBusinessSchema(
    '/vr-buenos-aires',
    'Alquiler de realidad virtual con Meta Quest 3 para eventos y empresas en Buenos Aires. Incluye instalación guiada, soporte y retiro coordinado.',
);

export const pricingBreadcrumbLd = () => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${site.url}/alquiler#breadcrumb`,
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: site.url },
        { '@type': 'ListItem', position: 2, name: 'Precios de alquiler VR', item: `${site.url}/alquiler` },
    ],
});

export const vrBuenosAiresBreadcrumbLd = () => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${site.url}/vr-buenos-aires#breadcrumb`,
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: site.url },
        { '@type': 'ListItem', position: 2, name: 'VR Buenos Aires', item: `${site.url}/vr-buenos-aires` },
    ],
});

export const faqBreadcrumbLd = () => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${site.url}/faq#breadcrumb`,
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: site.url },
        { '@type': 'ListItem', position: 2, name: 'Preguntas frecuentes', item: `${site.url}/faq` },
    ],
});

export const juegosBreadcrumbLd = () => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${site.url}/juegos#breadcrumb`,
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: site.url },
        { '@type': 'ListItem', position: 2, name: 'Juegos VR', item: `${site.url}/juegos` },
    ],
});

export const juegoBreadcrumbLd = (game: Game | null, gameId: string) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${site.url}/juegos/${gameId}#breadcrumb`,
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: site.url },
        { '@type': 'ListItem', position: 2, name: 'Juegos VR', item: `${site.url}/juegos` },
        { '@type': 'ListItem', position: 3, name: game?.name ?? 'Juego VR', item: `${site.url}/juegos/${gameId}` },
    ],
});

export const pricingRentalLd = () => ({
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    '@id': `${site.url}/alquiler#offer-catalog`,
    url: `${site.url}/alquiler`,
    name: 'Planes de alquiler VR Meta Quest 3',
    description: 'Tarifas por hora, día y semana para alquiler de lentes VR Meta Quest 3 en Buenos Aires.',
    itemListElement: getOffers().map((offer, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: offer,
    })),
});

export const faqLd = () => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${site.url}/faq#faq`,
    inLanguage: 'es-AR',
    mainEntity: faqCategories.flatMap((category) => category.items).map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
        },
    })),
});

export const juegosItemListLd = (games: Game[]) => ({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${site.url}/juegos#item-list`,
    name: 'Catálogo de juegos y aplicaciones VR',
    itemListElement: games.map((game, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
            '@type': 'VideoGame',
            name: game.name ?? `Juego VR ${game.id}`,
            url: `${site.url}/juegos/${buildGameSlug(game)}`,
            ...(game.image_url ? { image: game.image_url } : {}),
        },
    })),
});
