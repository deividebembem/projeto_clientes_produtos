import { useEffect, useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function ProdutosPage() {
  const [produtos, setProdutos] = useState([])

  useEffect(() => {
    async function fetchProdutos() {
      try {
        const response = await api.get('/produtos')
        setProdutos(response.data)
      } catch (error) {
        console.error('Erro ao buscar produtos:', error)
      }
    }

    fetchProdutos()
  }, [])

  return (
    <div className='usuarios-page'>
      <div className='usuarios-heading'>
        <div>
          <span className='usuarios-eyebrow'>Distribuidora Dendê</span>
          <h1>Produtos</h1>
          <p>Consulte os produtos cadastrados no sistema.</p>
        </div>
        <span className='usuarios-count'>{produtos.length} {produtos.length === 1 ? 'produtos' : 'produtos'}</span>
      </div>
      <ul className='usuarios-list'>
          {produtos.map(produtos => (
            <li className='usuario-card' key={produtos.lote}>
              <span className='usuario-avatar' aria-hidden='true'>
                {produtos.nome?.charAt(0).toUpperCase()}
              </span>
              <div className='usuario-info'>
                <strong>{produtos.nome}</strong>
                <a href={`mailto:${produtos.quantidade}`}>{produtos.quantidade}</a>
              </div>
              <a className='usuario-telefone'>
                {produtos.precounitario}
              </a>
              <a className='usuario-telefone'>
                {produtos.lote}
              </a>
            </li>
          ))}
      </ul>
    </div>
  )
}