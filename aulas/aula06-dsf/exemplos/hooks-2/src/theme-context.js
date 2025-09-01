import React, { createContext } from 'react';

const themes = {
    light: { background: '#f4f4f4', foreground: '#333', name: 'light' },
    dark: { background: '#333', foreground: '#f4f4f4', name: 'dark' },
};

const ThemeContext = createContext({
    theme: themes.light,
    toggleTheme: () => {},
});

function ThemeProvider(props) {
    return <ThemeContext.Provider value={props.value}>{props.children}</ThemeContext.Provider>;
}

export { ThemeContext, themes, ThemeProvider };