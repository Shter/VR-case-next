import { render, screen } from '@testing-library/react';
import { Faq } from './Faq';

describe('Faq', () => {
    it('renders FAQ categories, questions and contact fallback', () => {
        render(<Faq />);

        expect(screen.getByRole('heading', { name: 'Dispositivos y tecnología' })).toBeInTheDocument();
        expect(screen.getByText('¿Necesito una computadora o teléfono?')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Escribinos y armamos una propuesta a medida.' })).toHaveAttribute('href', '/#contact');
    });
});
