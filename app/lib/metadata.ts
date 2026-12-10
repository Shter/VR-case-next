import type { Metadata } from 'next';
import { absoluteAsset, site } from '@/lib/site';

const defaultSocialImage = '/images/on-station.webp';

type PageMetadataInput = {
    title: string;
    description: string;
    path: string;
    image?: string;
};

function limitDescription(description: string): string {
    const normalizedDescription = description.trim();

    if (normalizedDescription.length <= 160) {
        return normalizedDescription;
    }

    return `${normalizedDescription.slice(0, 157).trimEnd()}...`;
}

function absoluteUrl(path: string): string {
    return new URL(path, site.url).toString();
}

function resolveImageUrl(image: string): string {
    return /^https?:\/\//.test(image) ? image : absoluteAsset(image);
}

export function createPageMetadata({ title, description, path, image = defaultSocialImage }: PageMetadataInput): Metadata {
    const pageDescription = limitDescription(description);
    const pageUrl = absoluteUrl(path);
    const socialTitle = `${title} | VR.CASE`;
    const imageUrl = resolveImageUrl(image);

    return {
        title,
        description: pageDescription,
        alternates: { canonical: pageUrl },
        openGraph: {
            type: 'website',
            locale: 'es_AR',
            siteName: 'VR.CASE',
            title: socialTitle,
            description: pageDescription,
            url: pageUrl,
            images: [{ url: imageUrl }],
        },
        twitter: {
            card: 'summary_large_image',
            title: socialTitle,
            description: pageDescription,
            images: [imageUrl],
        },
    };
}
