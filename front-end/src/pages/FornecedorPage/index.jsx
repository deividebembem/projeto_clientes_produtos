import { useEffect, useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function FornecedorPage() {
  const [Fornecedores, setFornecedores] = useState([])

  useEffect(() => {
    async function fetchFornecedores() {
      try {
        const response = await api.get('/Fornecedores')
        setFornecedores(response.data)
      } catch (error) {
        console.error('Erro ao buscar Fornecedor:', error)
      }
    }

    fetchFornecedores()
  }, [])

  return (
    <div className='usuarios-page'>
      <div className='usuarios-heading'>
        <div>
          <span className='usuarios-eyebrow'>Distribuidora Dendê</span>
          <h1>Fornecedores</h1>
          <p>Consulte os Fornecedores cadastrados no sistema.</p>
        </div>
        <span className='usuarios-count'>{Fornecedores.length} {Fornecedores.length === 1 ? 'fornecedor' : 'fornecedores'}</span>
      </div>
      <ul className='usuarios-list'>
          {Fornecedores.map(Fornecedores => (
            <li className='usuario-card' key={Fornecedores.email}>
              <span className='usuario-avatar' aria-hidden='true'>
                {Fornecedores.nome?.charAt(0).toUpperCase()}
              </span>
              <div className='usuario-info'>
                <strong>{Fornecedores.nome}</strong>
                <a href={`mailto:${Fornecedores.email}`}>{Fornecedores.email}</a>
              </div>
              
              <a className='usuario-telefone'>
                {Fornecedores.endereco}
              </a>

              <a className='usuario-telefone'>
                {Fornecedores.inscricaoestadual}
              </a>
            </li>
          ))}
      </ul>
    </div>
  )
}