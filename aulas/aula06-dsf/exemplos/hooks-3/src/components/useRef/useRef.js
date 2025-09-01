import {useRef, useState, useEffect} from 'react';

function GanchoUseref() {
    const inputRef = useRef(null);
    const valueRef = useRef('');
    const [storedValues, setStoredValues] = useState([]);
    const [previousValue, setPreviousValue] = useState([]);


    useEffect(() => {
        console.log('Valores anteriores armazenados: ', storedValues);
    }, [storedValues]);

    function handleButtonClick() {
        const value = inputRef.current.value;
        valueRef.current = value;
        setStoredValues(prevValues => [...prevValues, valueRef.current]);
        setPreviousValue(prevValues => [...prevValues, valueRef.current]);
    }

    return (
        <div className="container mt-3">
            <div className="d-flex flex-column align-items-center" style={{ height: '100vh' }}>
                <h1>Contador: {valueRef.current}</h1>
                <input className="form-control mb-2" type="text" ref={inputRef} />
                <button className="btn btn-warning mb-3" onClick={handleButtonClick}>Armazenar valor</button>
                {storedValues.length > 0 && (
                    <div className="card w-100">
                        <div className="card-header">
                            <h4>Valores Armazenados</h4>
                        </div>
                        <ul className="list-group list-group-flush">
                            {storedValues.map((value, index) => (
                                <li className="list-group-item" key={index}>{value}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    )
}

export default GanchoUseref;
