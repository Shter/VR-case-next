import Link from 'next/link';
import { faqCategories } from '@/app/data/faq';

export function Faq() {
    return (
        <section className="py-10 text-white md:py-16" aria-labelledby="faq-title">
            <div className="container pt-10">
                <div className="mx-auto mb-10 text-center">
                    <h1 id="faq-title" className="text-4xl md:text-5xl font-extrabold mb-6 md:mb-8">Todo lo que necesitás saber antes de vivir la VR</h1>
                    <p className="mt-4 text-white/80">Preguntas frecuentes, respuestas sobre equipos, juegos, eventos, alquiler y seguridad</p>
                </div>

                <nav aria-label="Secciones de preguntas frecuentes" className="faq-section-nav mb-10 rounded-2xl border border-white/20 bg-white/5 p-5 backdrop-blur">
                    <h2 className="mb-4 text-lg font-semibold text-secondary">Navegación por la sección de preguntas frecuentes</h2>
                    <ul className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-nowrap">
                        {faqCategories.slice(1).map((category, categoryIndex) => (
                            <li key={category.title} className="flex w-full sm:min-w-0 sm:flex-1 sm:basis-0">
                                <a href={`#faq-category-${categoryIndex + 1}`} className="flex h-14 w-full cursor-pointer items-center justify-center rounded-xl border border-secondary bg-secondary/20 px-4 py-3 text-center text-sm font-semibold leading-tight text-secondary shadow-[0_8px_20px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-1 hover:bg-secondary/30 hover:text-white hover:shadow-[0_12px_26px_rgba(0,0,0,0.35)] focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 focus:ring-offset-dark active:translate-y-0">
                                    {category.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="space-y-8">
                    {faqCategories.map((category, categoryIndex) => (
                        <section id={`faq-category-${categoryIndex}`} key={category.title} aria-labelledby={`faq-heading-${categoryIndex}`}>
                            <h3 id={`faq-heading-${categoryIndex}`} className="mb-4 text-2xl font-semibold text-secondary">{category.title}</h3>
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

                <p className="mt-10 text-center text-white/80">Tu consulta no aparece? <Link href="/#contact" className="text-accent font-bold hover:underline">Escribinos y armamos una propuesta a medida.</Link></p>
            </div>
        </section>
    );
}
