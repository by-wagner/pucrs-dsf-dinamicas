
import React, { useState } from 'react'
import { Button, Avatar, Divider, Dialog, DialogContent, DialogTitle } from '@mui/material'
import LinusPaulingDiagram from './linusPaulingDiagram'
import './tabelaPeriodica.css'

export default function Elemento({ atomicNumber, symbol, name, atomicMass, categoryClass='' }){
  const [open, setOpen] = useState(false)

  const handleClick = () => setOpen(true)
  const handleClose = () => setOpen(false)

  return (
    <>
      <div
        className={`elemento ${categoryClass}`}
        role="button"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={(e) => { if(e.key === 'Enter' || e.key === ' ') handleClick() }}
        title={`${name} (${symbol}) • Z=${atomicNumber} • ${atomicMass}`}
      >
        <div className="atomic-number">{atomicNumber}</div>
        <div className="symbol">{symbol}</div>
        <div className="name" title={name}>{name}</div>
        <div className="atomic-mass">{atomicMass}</div>
      </div>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle sx={{ textAlign:'center', fontWeight: 800, fontFamily:'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Arial, sans-serif' }}>Detalhes do Elemento</DialogTitle>
        <DialogContent>
          <div style={{display:'flex', alignItems:'center', gap:8}}>
            <Avatar>{symbol}</Avatar>
            <span style={{ fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Arial, sans-serif', fontWeight: 600 }}>{name}</span>
          </div>
          <Divider style={{ margin: '12px 0' }} />
          <LinusPaulingDiagram atomicNumber={atomicNumber} />
        </DialogContent>
        <Button onClick={handleClose}>Fechar</Button>
      </Dialog>
    </>
  )
}
