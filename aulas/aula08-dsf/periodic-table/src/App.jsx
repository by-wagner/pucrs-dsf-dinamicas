
import React from 'react'
import TabelaPeriodica from './components/tabelaPeriodica'

export default function App () {
  return (
    <div style={{fontFamily:'system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,Cantarell,Noto Sans,Arial,sans-serif'}}>
      <h1 style={{textAlign:'center', fontSize:'1.5rem', margin:'12px 0'}}>Tabela Periódica — Explorer</h1>
      <TabelaPeriodica />
    </div>
  )
}
