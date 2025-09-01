
import React from 'react'
import Elemento from './elemento'
import periodicTableData from '../periodicTableData.json'
import { getElementType } from '../util/elementosDefinitions'
import './tabelaPeriodica.css'

export default function TabelaPeriodica(){
  return (
    <div className="tabela-periodica">
      {periodicTableData.map((el) => (
        <Elemento
          key={el.atomicNumber}
          atomicNumber={el.atomicNumber}
          symbol={el.symbol}
          name={el.name}
          atomicMass={el.atomicMass}
          categoryClass={getElementType(el)}
        />
      ))}
    </div>
  )
}
