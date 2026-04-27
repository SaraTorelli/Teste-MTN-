import { useContext } from 'react'
import AppContext from '../context/AppContext'

/**
 * Sidebar de navegacao - fixa à esquerda no desktop,
 * abre como drawer no mobile
 */
function Sidebar() {
  const { pagina, trocarPagina, sidebarAberta, fecharSidebar } = useContext(AppContext)

  const itens = [
    { id: 'dashboard', icone: 'fa-chart-pie', texto: 'Dashboard' },
    { id: 'cadastro', icone: 'fa-user-plus', texto: 'Cadastro' },
    { id: 'listagem', icone: 'fa-users', texto: 'Listagem' },
  ]

  return (
    <>
      <div
        className={sidebarAberta ? 'sidebar-overlay visivel' : 'sidebar-overlay'}
        onClick={fecharSidebar}
      />
      <aside
        className={sidebarAberta ? 'sidebar aberta' : 'sidebar'}
        role="navigation"
        aria-label="Menu principal"
      >
        <div className="sidebar-logo">
          <h2><span>CRUD</span> Usuarios</h2>
        </div>

        <nav className="sidebar-nav">
          <span className="sidebar-label">Menu</span>
          {itens.map(item => (
            <button
              key={item.id}
              className={`sidebar-item ${pagina === item.id ? 'active' : ''}`}
              onClick={() => trocarPagina(item.id)}
            >
              <i className={`fa-solid ${item.icone}`} />
              {item.texto}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          CRUD React + WordPress REST API
        </div>
      </aside>
    </>
  )
}

export default Sidebar