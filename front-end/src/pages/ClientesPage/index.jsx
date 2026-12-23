import { useEffect, useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function ClientesPage() {
  const [clientes, setClientes] = useState([])

  useEffect(() => {
    async function fetchClientes() {
      try {
        const response = await api.get('/clientes')
        setClientes(response.data)
      } catch (error) {
        console.error('Erro ao buscar clientes:', error)
      }
    }

    fetchClientes()
  }, [])

  return (
    <div className='clientes-page'>
      <div className='clientes-heading'>
        <div>
          <span className='clientes-eyebrow'>Distribuidora Dendê</span>
          <h1>Clientes</h1>
          <p>Consulte os clientes cadastrados no sistema.</p>
        </div>
        <span className='clientes-count'>{clientes.length} {clientes.length === 1 ? 'Clientes' : 'Clientes'}</span>
      </div>
      <ul className='clientes-list'>
          {clientes.map(cliente => (
            <li className='clientes-card' key={cliente.email}>
              <span className='cliente-avatar' aria-hidden='true'>
                {cliente.nome?.charAt(0).toUpperCase()}
              </span>
              <div className='clientes-info'>
                <strong>{cliente.nome}</strong>
                <a href={`mailto:${cliente.email}`}>{cliente.email}</a>
              </div>
              <a href={`cpf:${cliente.cpf}`}>{cliente.cpf}</a>
              <a href={`endereço:${cliente.endereco}`}>{cliente.endereco}</a>
            </li>
          ))}
      </ul>
    </div>
  )
}