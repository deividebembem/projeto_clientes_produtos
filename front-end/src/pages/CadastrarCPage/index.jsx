import './styles.css'
import { useState } from 'react'
import api from '../../services/api'

export default function CadastrarPage() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [cpf, setCpf] = useState('')
  const [endereco, setEndereco] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setMensagem('')
    setErro('')

    try {
      await api.post('/usuarios', { nome, email, telefone, cpf, endereco })
      setNome('')
      setEmail('')
      setCpf('')
      setEndereco('')
      setMensagem('Cliente cadastrado com sucesso.')
    } catch (error) {
      console.error('Erro ao cadastrar cliente:', error)
      setErro('Não foi possível cadastrar. Verifique se o servidor está em execução e tente novamente.')
    }
  }

  return (
    <section className='cadastroc-page'>
      <div className='cadastroc-heading'>
        <span className='cadastroc-eyebrow'>SENAI · BAHIA</span>
        <h1>Cadastrar Cliente</h1>
        <p>Preencha os dados abaixo para adicionar um cliente à lista.</p>
      </div>

      <form className='cadastro-form' onSubmit={handleSubmit}>
        <label htmlFor='nome'>Nome e sobrenome</label>
        <input
          autoComplete='name'
          id='nome'
          onChange={event => setNome(event.target.value)}
          placeholder='Ex.: Beatriz Ubaldina'
          required
          value={nome}
        />

        <label htmlFor='email'>E-mail</label>
        <input
          autoComplete='email'
          id='email'
          onChange={event => setEmail(event.target.value)}
          placeholder='nome@exemplo.com'
          required
          type='text'
          value={email}
        />

        <label htmlFor='cpf'>Cpf</label>
        <input
          autoComplete='off'
          id='cpf'
          inputMode="numeric"
          maxLength={11}
          onChange={event => setCpf(event.target.value)}
          placeholder='123.456.789-00'
          required
          type='number'
          value={cpf}
        />

        <label htmlFor='endereco'>Endereço</label>
        <input
          autoComplete='endereco'
          id='endereco'
          onChange={event => setEndereco(event.target.value)}
          placeholder='Rua Minha Casa n°1'
          required
          type='text'
          value={endereco}
        />
        <button type='submit'>Cadastrar cliente</button>

        {mensagem && <p aria-live='polite' className='cadastro-feedback sucesso'>{mensagem}</p>}
        {erro && <p aria-live='assertive' className='cadastro-feedback erro'>{erro}</p>}
      </form>
    </section>
  )
}