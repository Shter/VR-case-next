import { pricingItems, pricingNotice, serviceCards } from '@/app/constants';
import { site } from '@/lib/site';

const formatPrice = (price: number) => `$${price.toLocaleString('es-AR')}`;

function buildPricesSummary() {
    return Object.values(pricingItems)
        .flat()
        .map((offer) => `- ${offer.headsets} visor${offer.headsets === 1 ? '' : 'es'}, ${offer.title}: ${formatPrice(offer.price)} ${site.currency}`)
        .join('\n');
}

function buildMarkdown() {
    const mainUrls = site.mainPaths
        .map((path) => `- [${path === '/' ? 'Inicio' : path}](${site.url}${path})`)
        .join('\n');
    const services = serviceCards.map(({ heading }) => `- ${heading}`).join('\n');

    return `# ${site.name}

${site.description}

## Servicios
${services}

## Zona de servicio
${site.serviceArea}.

## Resumen de precios
${buildPricesSummary()}

${pricingNotice}

## URLs principales
${mainUrls}
`;
}

export function GET() {
    return new Response(buildMarkdown(), {
        headers: {
            'Cache-Control': 'public, max-age=3600, s-maxage=3600',
            'Content-Type': 'text/markdown; charset=utf-8',
        },
    });
}
