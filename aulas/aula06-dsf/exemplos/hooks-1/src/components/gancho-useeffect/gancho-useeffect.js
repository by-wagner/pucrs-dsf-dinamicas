import React, { useState, useEffect } from 'react';

function GanchoUseEffect() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        document.title = `Você clicou: ${count} vezes`;
    }, [count]);

    function handleIncrement() {
        setCount(count + 1);
    }

    return (
        <div className="container">
            <h1>Contador: {count}</h1>
            <button className="btn btn-primary" onClick={handleIncrement}>Incrementar</button>
        </div>
    );
}

export default GanchoUseEffect;