import React from 'react';
import people from './Data/people';
import './App.css';

const App = () => {
    return (
        <div>
            <h1>A Person</h1>
            {people.map(p =>
                <div className="card">
                    <h2>{p.name}</h2>
                    <p>Age: {p.age}</p>
                    <p>Height: {p.height}</p>
                    <p>Weight: {p.weight}</p>
                    <p>IMC = {(p.weight / (p.height * p.height)).toFixed(2)} {(p.weight / Math.pow(p.height, 2)) > 30 && '\u26A0\uFE0F'}</p>
                </div>
            )}

        </div>
    )
}
export default App;