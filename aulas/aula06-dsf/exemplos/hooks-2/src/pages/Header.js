import React, { useContext } from 'react';
import { ThemeContext } from '../theme-context';

function Header() {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <header style={{ backgroundColor: theme.background, color: theme.foreground }}>
            <h1>Meu App</h1>
            <button className="theme-toggle" onClick={toggleTheme}>
                {theme.name === 'light' ? 'Modo Escuro' : 'Modo Claro'}
            </button>
        </header>
    );
}

export default Header;