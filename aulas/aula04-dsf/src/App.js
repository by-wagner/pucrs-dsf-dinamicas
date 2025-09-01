import {useState} from "react";
import {receita} from './data/receita';

export default function App() {
    const [receitas, setReceitas] = useState(structuredClone(receita));

    const handleChange = (id, campo, valor) => {
        const newReceitas = {...receitas};
        const ingrediente = newReceitas.ingredientes.find(i => i.id === id);
        ingrediente[campo] = parseFloat(valor) || 0;
        setReceitas(newReceitas);
    };

    const precoTotal = receitas.ingredientes.reduce(
        (total, item) => total + item.quantidade * item.precoUnitario,
        0
    );

    return (
        <div style={{
            maxWidth: '600px',
            margin: '0 auto',
            fontFamily: 'Arial, sans-serif',
            padding: '20px',
            lineHeight: '1.6',
            color: '#333'
        }}>
            <div name="titulo">
                <h1>Receita de: {receitas.nome}</h1>
                <p>Porções: {receitas.porcoes} </p>
                <p>Tempo de preparo: {receitas.tempoPreparo} </p>
            </div>
            <div name="ListaIngredientes">
                <h1>Lista de Ingredientes</h1>
                <p style={{fontStyle: "italic", color: "gray"}}>
                    *Preços dos produtos de acordo com o ano de 2025. Os valores podem ser alterados.
                </p>
                <ul>
                    {receitas.ingredientes.map((item) => (
                        <li key={item.id}>
                            <strong>{item.item}</strong> ({item.unidade})<br/>
                            Quantidade: {item.quantidade} {item.unidade}
                            <br/>
                            Preço unitário: R$
                            <input
                                type="number"
                                value={item.precoUnitario}
                                min="0"
                                step="any"
                                onChange={(e) => handleChange(item.id, 'precoUnitario', e.target.value)}
                            />
                            <br/>
                            <small style={{color: 'gray'}}>Você pode ajustar apenas o preço de acordo com sua
                                região.</small>
                            <br/>
                            Subtotal: R$ {(item.quantidade * item.precoUnitario).toFixed(2)}
                            <hr/>
                        </li>
                    ))}
                </ul>
                <h2>Preço total da receita: R$ {precoTotal.toFixed(2)}</h2>
            </div>

            <div name="PassoAPasso">
                <h1>Modo de Preparo</h1>
                <ol>
                    {receitas.preparo.map((passo) => (
                        <li key={passo.passo}>{passo.descricao}</li>
                    ))}
                </ol>
            </div>
        </div>
    );

}