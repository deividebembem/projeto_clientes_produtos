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
          <span className='clientes-eyebrow'>SENAI · BAHIA</span>
          <h1>Usuários</h1>
          <p>Consulte os clientes cadastrados no sistema.</p>
        </div>
        <span className='clientes-count'>{clientes.length} {clientes.length === 1 ? 'Clientes' : 'Clientes'}</span>
      </div>
      <ul className='clientes-list'>
          {clientes.map(cliente => (
            <li className='clientes-card' key={cliente.email}>
              <span className='cliente-avatar' aria-hidden='true'>
                {clientes.nome?.charAt(0).toUpperCase()}
              </span>
              <div className='clientes-info'>
                <strong>{clientes.nome}</strong>
                <a href={`mailto:${clientes.email}`}>{clientes.email}</a>
              </div>
              <a className='usuario-telefone' href={`tel:${usuario.telefone?.replace(/[^\d+]/g, '')}`}>
                {clientes.telefone}
              </a>
              <a href={`cpf:${clientes.cpf}`}>{clientes.cpf}</a>
              <a href={`endereço:${clientes.endereco}`}>{clientes.endereco}</a>
            </li>
          ))}
      </ul>
    </div>
  )
}