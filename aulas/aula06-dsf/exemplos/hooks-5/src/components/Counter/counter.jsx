import React from "react";
import useCounter from "../../hooks/useCounter";
import useStorage from "../../hooks/useStorage";
import './counter.css'

function Counter() {
  const [count, increment, decrement] = useCounter(0);
  const [value, setValue] = useStorage("count", count);

    return (
        <div className="counter-container">
            <div className="counter-box">
                <div className="counter-title">Contador</div>
                <div className="counter-value">{count}</div>
                <div className="counter-buttons">
                    <button className="increment" onClick={increment}>Incrementar</button>
                    <button className="decrement" onClick={decrement}>Decrementar</button>
                    <button className="save" onClick={() => setValue(count)}>Salvar no armazenamento</button>
                </div>
            </div>
        </div>
    );
}

export default Counter;
