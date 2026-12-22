import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Cabecalho from './components/Cabecalho'
import Rodape from './components/Rodape'
import HomePage from './pages/HomePage'
import UsuariosPage from './pages/UsuariosPage'
import CadastrarPage from './pages/CadastrarPage'
import FornecedorPage from './pages/FornecedorPage'
import CadastrarFonecedorPage from './pages/CadastrarFornecedorPage'
import CadastrarProduto from './pages/CadastrarProduto'
import ProdutosPage from './pages/ProdutosPage'
import CadastrarCPage from './pages/CadastrarCPage'
import ClientesPage from './pages/ClientesPage'

function App() {
  return (
    <>
      <BrowserRouter>
        <Cabecalho />
        <main>
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/lista-usuarios' element={<UsuariosPage />} />
            <Route path='/cadastrar' element={<CadastrarPage />} />
            <Route path='/lista-fornecedores' element={<FornecedorPage />} />
            <Route path='/cadastrar-fornecedores' element={<CadastrarFonecedorPage />} />
            <Route path='/cadastrar-produtos' element={<CadastrarProduto />} />
            <Route path='/lista-produtos' element={<ProdutosPage />} />
            <Route path='/cadastrar-clientes' element={<CadastrarCPage />} />
            <Route path='/lista-clientes' element={<ClientesPage />} />
          </Routes>
        </main>
        <Rodape />
      </BrowserRouter>
    </>
  )
}

export default App
