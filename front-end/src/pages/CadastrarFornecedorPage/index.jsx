import { useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function CadastrarFonecedorPage() {
  const [nome, setNome] = useState('')
  const [cnpj, setCnpj] = useState('')
  const [endereco, setEndereco] = useState('')
  const [inscricaoestadual, setEstadual] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setMensagem('')
    setErro('')

    try {
      await api.post('/Fornecedores', { nome, cnpj, endereco, inscricaoestadual })
      setNome('')
      setCnpj('')
      setEndereco('')
      setEstadual('')
      setMensagem('Fornecedor cadastrado com sucesso.')
    } catch (error) {
      console.error('Erro ao cadastrar fornecedor:', error)
      setErro('Não foi possível cadastrar. Verifique se o servidor está em execução e tente novamente.')
    }
  }

  return (
    <section className='cadastro-page'>
      <div className='cadastro-heading'>
        <span className='cadastro-eyebrow'>SENAI · BAHIA</span>
        <h1>Cadastrar Fornecedor</h1>
        <p>Preencha os dados abaixo para adicionar um Fornecedor à lista.</p>
      </div>

      <form className='cadastro-form' onSubmit={handleSubmit}>
        <label htmlFor='nome'>Nome completo</label>
        <input
          autoComplete='name'
          id='nome'
          onChange={event => setNome(event.target.value)}
          placeholder='Ex.: Ana Silva'
          required
          value={nome}
        />

        <label htmlFor='cnpj'>Cnpj</label>
        <input
          autoComplete='cnpj'
          id='cnpj'
          onChange={event => setCnpj(event.target.value)}
          placeholder='11222333000181'
          required
          type='number'
          value={cnpj}
        />

        <label htmlFor='endereco'>Endereço</label>
        <input
          autoComplete='end'
          id='endereco'
          onChange={event => setEndereco(event.target.value)}
          placeholder='Travessa Contorno/131'
          required
          type='text'
          value={endereco}
        />
        
        <label htmlFor='inscricaoestadual'>Inscricao Estadual</label>
        <input
          autoComplete='insc'
          id='inscricaoestadual'
          onChange={event => setEstadual(event.target.value)}
          placeholder='110.042.490.0111'
          required
          type='number'
          value={inscricaoestadual}
        />

        <button type='submit'>Cadastrar Fornecedor</button>

        {mensagem && <p aria-live='polite' className='cadastro-feedback sucesso'>{mensagem}</p>}
        {erro && <p aria-live='assertive' className='cadastro-feedback erro'>{erro}</p>}
      </form>
    </section>
  )
}