import { PricingMatrix } from '@/components/client/PricingMatrix';
import { PriceCard } from '@/components/client/PriceCard';
import { pricingHeadsetOptions, pricingItems } from '@/app/constants';
import Link from 'next/link';

export function Pricing() {
    return (
        <section id="price" className="py-6">
            <div className="container space-y-6">
                <p className="text-center text-sm text-white/70">
                    Fechas festivas: en feriados, vísperas y fines de semana largos los precios pueden variar. Consultá la tarifa por{' '}
                    <Link href="https://wa.me/5491127827150" target="_blank" rel="noopener noreferrer" className="text-accent font-bold hover:underline">WhatsApp</Link> o{' '}
                    <Link href="https://instagram.com/vr.case.ar" target="_blank" rel="noopener noreferrer" className="text-accent font-bold hover:underline">Instagram</Link>.
                </p>

                <PricingMatrix options={pricingHeadsetOptions}>
                    {pricingHeadsetOptions.map((option, optionIndex) => {
                        const offers = pricingItems[option.value] ?? [];

                        return (
                            <div
                                key={option.value}
                                id={`pricing-panel-${option.value}`}
                                data-pricing-panel={option.value}
                                className={optionIndex === 0 ? 'grid gap-6 md:grid-cols-3' : 'hidden grid gap-6 md:grid-cols-3'}
                                role="tabpanel"
                                aria-labelledby={`pricing-option-${option.value}`}
                            >
                                {offers.length > 0 ? (
                                    offers.map((offer) => <PriceCard key={offer.id} offer={offer} />)
                                ) : (
                                    <p className="col-span-full text-center text-sm text-white/70">
                                        No encontramos tarifas para esta combinación. Escribinos para un paquete a medida.
                                    </p>
                                )}
                            </div>
                        );
                    })}
                </PricingMatrix>

                <p className="text-center text-sm text-white/70">
                    Necesitás más de 4 visores o asistencia presencial? <span className="font-semibold text-secondary">Escribinos</span> para diseñar un paquete a medida
                </p>
            </div>
        </section>
    );
}
