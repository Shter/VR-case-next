import Image from 'next/image';
import Link from 'next/link';
import { asset } from '@/lib/site';

export function Footer() {
    return (
        <footer className="bg-dark text-white pt-16 pb-6">
            <div className="container grid grid-cols-2 gap-10 sm:grid-cols-3 md:grid-cols-4">
                <div>
                    <div className="font-bold header-logo">
                        VR<span className="text-secondary">.CASE</span>
                    </div>

                    <p>
                        Servicio de alquiler de VR Meta Quest 3 para eventos, activaciones y experiencias privadas en
                        Buenos Aires
                    </p>
                </div>
                <div>
                    <div className="mb-4 text-xl text-secondary">Menú</div>
                    <ul className="space-y-2">
                        <li><Link href="/">Principal</Link></li>
                        <li><Link href="/vr-buenos-aires">VR Buenos Aires</Link></li>
                        <li><Link href="/#about">Sobre nosotros</Link></li>
                        <li><Link href="/#features">Ventajas</Link></li>
                        <li><Link href="/alquiler#price">Precios</Link></li>
                    </ul>
                </div>
                <div>
                    <div className="mb-4 text-xl text-secondary">Servicios</div>
                    <ul className="space-y-2">
                        <li><Link href="/alquiler">Alquiler de lentes VR</Link></li>
                        <li><Link href="/vr-buenos-aires">VR Buenos Aires</Link></li>
                        <li><Link href="/juegos">Catálogo de juegos VR</Link></li>
                    </ul>
                </div>
                <div>
                    <div className="mb-4 text-xl text-secondary">Contactos</div>
                    <address className="not-italic leading-6">
                        VR.CASE
                        <br/>
                        Buenos Aires, CABA, Argentina
                        <br/>
                        Teléfono: +54 11 2782-7150
                        <br/>
                        <a href="mailto:vr.case.ar@gmail.com">vr.case.ar@gmail.com</a>
                    </address>
                    <div className="mt-4 flex gap-3">
                        <a
                            href="https://wa.me/5491127827150"
                            rel="nofollow"
                            target="_blank"
                            aria-label="Contactar por WhatsApp"
                        >
                            <Image src={asset('/icons/whatsapp.svg')} alt="" width={32} height={32}/>
                        </a>
                        <a
                            href="https://instagram.com/vr.case.ar"
                            rel="nofollow"
                            target="_blank"
                            aria-label="Contactar por Instagram"
                        >
                            <Image src={asset('/icons/instagram.svg')} alt="" width={32} height={32}/>
                        </a>
                    </div>
                </div>
            </div>

            <div className="container mt-10 border-t border-white/10 pt-5 text-center text-white/70">
                © {new Date().getFullYear()} VR.CASE Todos los derechos reservados
                <a
                    href="https://www.linkedin.com/in/pavel-aliseika"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block text-sm uppercase tracking-wide text-secondary transition hover:text-white"
                >
                    Made by Shter
                </a>
            </div>
        </footer>
    );
}
