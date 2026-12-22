import { Link, NavLink } from 'react-router-dom'
import './styles.css'

export default function Cabecalho() {
  return (
    <div className='site-header'>
      <header>
        <Link className='site-brand' to='/'>Gestão SENAI</Link>
        <nav>
          <NavLink to='/lista-usuarios'>Usuários</NavLink>
          <NavLink to='/cadastrar'>Cadastrar</NavLink>
          <NavLink to='/lista-clientes'>Clientes</NavLink>
          <NavLink to='/cadastrar-clientes'>Cadastrar Clientes</NavLink>
          <NavLink to='/lista-produtos'>Produtos</NavLink>
          <NavLink to='/cadastrar-produtos'>Cadastrar Produtos</NavLink>
          <NavLink to='/lista-fornecedores'>Cadastrar Fornecedores</NavLink>
          <NavLink to='/cadastrar-fornecedores'>Cadastrar Fornecedores</NavLink>
        </nav>
      </header>
    </div>
  )
}