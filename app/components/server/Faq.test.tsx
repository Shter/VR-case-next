import { render, screen } from '@testing-library/react';
import { Faq } from './Faq';

describe('Faq', () => {
    it('renders FAQ categories, questions and contact fallback', () => {
        render(<Faq />);

        expect(screen.getByRole('heading', { name: 'Dispositivos y características técnicas' })).toBeInTheDocument();
        expect(screen.getByText('Necesito una computadora o un celular para utilizar los visores?')).toBeInTheDocument();
        expect(screen.queryByRole('link', { name: 'Dispositivos y características técnicas' })).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Juegos y contenido' })).toHaveAttribute('href', '#faq-category-1');
        expect(screen.getByRole('link', { name: 'Escribinos y armamos una propuesta a medida.' })).toHaveAttribute('href', '/#contact');
    });
});
