'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { GameCoverProps } from '@/types/allTypes';

export function GameCover({
    src,
    fallbackSrc = null,
    alt,
    fallbackLabel,
    sizes,
    fill = false,
    width = 960,
    height = 540,
    className = '',
    fallbackClassName = ''
}: GameCoverProps) {
    const [availableSrc, setAvailableSrc] = useState(src);

    useEffect(() => {
        setAvailableSrc(src);
    }, [src]);

    if (!availableSrc) {
        return (
            <div className={`flex h-full w-full items-center justify-center text-sm font-medium text-white/60 ${fallbackClassName}`}>
                {fallbackLabel}
            </div>
        );
    }

    const imageProps = {
        src: availableSrc,
        alt,
        className,
        sizes,
        unoptimized: true,
        onError: () => setAvailableSrc((currentSrc) => (
            fallbackSrc && fallbackSrc !== currentSrc ? fallbackSrc : null
        ))
    };

    return fill ? (
        <Image {...imageProps} fill />
    ) : (
        <Image {...imageProps} width={width} height={height} />
    );
}
