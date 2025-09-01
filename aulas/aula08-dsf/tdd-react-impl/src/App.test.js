// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('deve exibir o texto "Ola"', () => {
    render(<App />);
    expect(screen.getByText(/Ola/i)).toBeInTheDocument();
});