import React, { useContext } from 'react';
import { ThemeContext } from '../theme-context';

function Main() {
    const { theme } = useContext(ThemeContext);

    return (
        <main>
            <p>Página principal da aplicação</p>
            <p>Tema: {theme.name}</p>
        </main>
    );
}

export default Main;