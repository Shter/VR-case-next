import { createPageMetadata } from '@/lib/metadata';
import { Hero }          from "@/components/server/Hero";
import { About }         from "@/components/server/About";
import { Features }      from "@/components/server/Features";
import { PricingTeaser } from "@/components/server/PricingTeaser";
import { Contact }       from "@/components/server/Contact";
import { JsonLd }                                          from "@/components/server/JsonLd";
import { homeBreadcrumbLd, homeRentalLd, pricingRentalLd } from "@/lib/structured";

export const metadata = createPageMetadata({
    title: 'Alquiler VR Meta Quest 3 Buenos Aires',
    description: 'Alquilá lentes Meta Quest 3 para eventos y uso personal en Buenos Aires. Entrega coordinada en CABA y zona norte, con soporte incluido.',
    path: '/',
});

export default function Page() {
    return (
        <>
            <JsonLd data={homeRentalLd()} />
            <JsonLd data={homeBreadcrumbLd()} />
            <JsonLd data={pricingRentalLd()} />

            <Hero />
            <About />
            <Features />
            <section id="contact">
                <div className="container grid grid-cols-1 gap-10 md:grid-cols-2 md:grid-flow-col md:gap-16 py-10 md:py-16">
                    <Contact />
                    <PricingTeaser />
                </div>
            </section>

        </>
    );
}
