import './styles.css'

export default function Rodape() {
  const anoAtual = new Date().getFullYear()
  return (
    <div>
      <footer className='site-footer'>
        <div className='site-footer-content'>
        <p>
          &copy; { anoAtual } Todos os direitos reservados
        </p>
        <p>Distribuidora Dendê</p>
        </div>
      </footer>
    </div>
  )
}