import React, { useState } from 'react';
import './hooks.css';

const Contador = () => {
    const [obj, setCount] = useState({count: 0, theme: ''});

    const adicionar = () => {
        setCount((prevState) => {
            return {
                ...prevState,
                count: prevState.count + 1,
                theme: 'add'
            }
        });
    }

    const retirar = () => {
        setCount((prevState) => {
            return {
                ...prevState,
                count: prevState.count - 1,
                theme: 'remove'
            }
        });
    }

    return (
        <div className={`Contador ${obj.theme}`}>
            <h1>Contador: {obj.count}</h1>
            <div className="buttons">
                <button onClick={adicionar}>Adicionar</button>
                <button onClick={retirar}>Retirar</button>
            </div>
        </div>
    );
}

export default Contador;
