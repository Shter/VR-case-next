import Link from 'next/link';
import { faqCategories } from '@/app/data/faq';

export function Faq() {
    return (
        <section className="py-10 text-white md:py-16" aria-labelledby="faq-title">
            <div className="container max-w-5xl">
                <div className="mx-auto mb-10 max-w-3xl text-center">
                    <p className="mb-2 font-semibold uppercase tracking-[0.2em] text-secondary">Preguntas frecuentes</p>
                    <h2 id="faq-title" className="text-3xl font-bold md:text-4xl">Todo lo que necesitás saber antes de vivir la VR</h2>
                    <p className="mt-4 text-white/80">Respuestas sobre equipos, juegos, eventos, alquiler y seguridad.</p>
                </div>
                <div className="space-y-8">
                    {faqCategories.map((category) => (
                        <section key={category.title} aria-labelledby={`faq-${category.title}`}>
                            <h3 id={`faq-${category.title}`} className="mb-4 text-2xl font-semibold text-secondary">{category.title}</h3>
                            <div className="space-y-3">
                                {category.items.map((item) => (
                                    <details key={item.question} className="group rounded-2xl border border-white/20 bg-white/5 px-5 py-1 backdrop-blur">
                                        <summary className="flex items-center justify-between gap-4 py-4 text-left text-base font-semibold md:text-lg">
                                            {item.question}<span className="shrink-0 text-2xl text-secondary transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                                        </summary>
                                        <p className="pb-5 leading-relaxed text-white/80">{item.answer}</p>
                                    </details>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
                <p className="mt-10 text-center text-white/80">¿Tu consulta no aparece? <Link href="/#contact" className="font-semibold text-secondary hover:underline">Escribinos y armamos una propuesta a medida.</Link></p>
            </div>
        </section>
    );
}
