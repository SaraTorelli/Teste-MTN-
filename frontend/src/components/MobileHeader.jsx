import { useContext } from 'react'
import AppContext from '../context/AppContext'

/**
 * Header visivel apenas no mobile com botao hamburger
 */
function MobileHeader() {
  const { toggleSidebar } = useContext(AppContext)

  return (
    <header className="mobile-header">
      <button onClick={toggleSidebar} aria-label="Abrir menu">
        <i className="fa-solid fa-bars" />
      </button>
      <h2><span>CRUD</span> Usuarios</h2>
      <div style={{ width: 20 }} />
    </header>
  )
}

export default MobileHeader