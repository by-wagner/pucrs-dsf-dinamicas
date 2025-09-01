import React, { useState } from 'react';
import { ThemeContext, themes } from './theme-context';
import Header from './pages/Header';
import Main from './pages/Main';

import 'bootstrap/dist/css/bootstrap.min.css';
import './theme-context.css'

function App() {
  const [theme, setTheme] = useState(themes.light);

  function toggleTheme() {
    setTheme(theme === themes.light ? themes.dark : themes.light);
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={`App ${theme.name}`}>
        <Header />
        <Main />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
