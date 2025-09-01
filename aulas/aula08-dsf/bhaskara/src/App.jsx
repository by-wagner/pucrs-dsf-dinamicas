import React, {useState} from 'react';
import {raizes} from './Bhaskara';
import './index.css';

export default function App() {
    const [a, setA] = useState('');
    const [b, setB] = useState('');
    const [c, setC] = useState('');
    const [resultado, setResultado] = useState('');

    function calcular(e) {
        e.preventDefault();
        setResultado(raizes(a, b, c));
    }

    return (
        <div className="box">
            <h1>Bhaskara</h1>
            <form onSubmit={calcular} className="form">
                <label> a
                    <input data-testid="input-a" type="number" step="any" value={a} onChange={e=>setA(e.target.value)} />
                </label>
                <label> b
                    <input data-testid="input-b" type="number" step="any" value={b} onChange={e=>setB(e.target.value)} />
                </label>
                <label> c
                    <input data-testid="input-c" type="number" step="any" value={c} onChange={e=>setC(e.target.value)} />
                </label>

                <button type="submit">Calcular</button>
            </form>

            <p aria-label="resultado" className="resultado">
                {resultado}
            </p>
        </div>
    );
}