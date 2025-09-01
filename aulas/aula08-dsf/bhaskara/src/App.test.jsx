// src/App.test.jsx
import { delta, raizes } from './Bhaskara';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('Bhaskara (funções puras)', () => {
    test('delta(1, -3, 2) = 1', () => {
        expect(delta(1, -3, 2)).toBe(1);
    });

    test('raizes quadrática com duas reais (1, -3, 2)', () => {
        const r = raizes(1, -3, 2);
        expect(r).toMatch(/Δ = 1/);
        expect(r).toMatch(/x1 = 2/);
        expect(r).toMatch(/x2 = 1/);
    });

    test('raizes sem reais (1, 0, 1)', () => {
        expect(raizes(1, 0, 1)).toBe('Sem raízes reais');
    });
});

describe('App (integração mínima)', () => {
    test('preenche a,b,c e mostra resultado no parágrafo', async () => {
        const user = userEvent.setup();
        render(<App />);

        const [inA, inB, inC] = screen.getAllByRole('spinbutton'); // inputs type=number
        await user.type(inA, '1');
        await user.type(inB, '-3');
        await user.type(inC, '2');

        await user.click(screen.getByRole('button', { name: /calcular/i }));

        const out = screen.getByLabelText('resultado');
        expect(out).toHaveTextContent('Δ = 1');
        expect(out).toHaveTextContent('x1 = 2');
        expect(out).toHaveTextContent('x2 = 1');
    });
});