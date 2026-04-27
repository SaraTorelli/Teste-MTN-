import { useState } from 'react'
import AppContext from './context/AppContext'
import Sidebar from './components/Sidebar'
import MobileHeader from './components/MobileHeader'
import Toast from './components/Toast'
import Dashboard from './components/Dashboard'
import Cadastro from './components/Cadastro'
import Listagem from './components/Listagem'

/**
 * Componente raiz - gerencia roteamento simples por estado
 * e fornece o contexto global para toda a aplicacao
 */
function App() {
  const [pagina, setPagina] = useState('dashboard')
  const [toast, setToast] = useState(null)
  const [sidebarAberta, setSidebarAberta] = useState(false)

  function mostrarToast(mensagem, tipo) {
    setToast({ mensagem, tipo })
    setTimeout(() => setToast(null), 3000)
  }

  function trocarPagina(pag) {
    setPagina(pag)
    setSidebarAberta(false)
  }

  function toggleSidebar() {
    setSidebarAberta(prev => !prev)
  }

  function fecharSidebar() {
    setSidebarAberta(false)
  }

  function renderizarPagina() {
    switch (pagina) {
      case 'dashboard': return <Dashboard />
      case 'cadastro': return <Cadastro />
      case 'listagem': return <Listagem />
      default: return <Dashboard />
    }
  }

  return (
    <AppContext.Provider value={{
      pagina, toast, sidebarAberta,
      trocarPagina, mostrarToast, toggleSidebar, fecharSidebar
    }}>
      <div className="app-layout">
        <Sidebar />
        <MobileHeader />
        <main className="main-area">
          <div className="main-content">
            {renderizarPagina()}
          </div>
        </main>
        <Toast />
      </div>
    </AppContext.Provider>
  )
}

export default App