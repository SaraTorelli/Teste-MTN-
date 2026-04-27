import { useState, useEffect, useContext } from 'react'
import AppContext from '../context/AppContext'
import { listarUsuarios } from '../services/api'
import { formatarDataBr } from '../utils/validacoes'

/**
 * Pagina Dashboard - visao geral com estatisticas
 * e lista dos ultimos cadastros vindos da API
 */
function Dashboard() {
  const { trocarPagina } = useContext(AppContext)
  const [usuarios, setUsuarios] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await listarUsuarios()
        setUsuarios(dados)
      } catch {
        setUsuarios([])
      } finally {
        setCarregando(false)
      }
    }
    carregar()
  }, [])

  const mesAtual = new Date().toLocaleDateString('pt-BR', { month: '2-digit', year: '2-digit' })
  const cadastrosMes = usuarios.filter(u => u.criadoEm && u.criadoEm.includes(mesAtual)).length
  const ultimos = usuarios.slice(0, 5)

  if (carregando) {
    return (
      <div className="loading-state">
        <div className="loading-spinner" />
        <span>Carregando dados...</span>
      </div>
    )
  }

  return (
    <div className="page-animate">
      <div className="page-title">
        <h1>Dashboard</h1>
        <p>Visao geral dos usuarios cadastrados</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon green"><i className="fa-solid fa-users" /></div>
          <div className="stat-info"><h3>{usuarios.length}</h3><p>Total de Usuarios</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon amber"><i className="fa-solid fa-user-plus" /></div>
          <div className="stat-info"><h3>{cadastrosMes}</h3><p>Cadastros no Mes</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon blue"><i className="fa-solid fa-image" /></div>
          <div className="stat-info"><h3>{usuarios.filter(u => u.avatar).length}</h3><p>Com Avatar</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon red"><i className="fa-solid fa-image" /></div>
          <div className="stat-info"><h3>{usuarios.filter(u => !u.avatar).length}</h3><p>Sem Avatar</p></div>
        </div>
      </div>

      <div className="recent-card">
        <div className="recent-header">
          <h3>Ultimos Cadastros</h3>
          <button className="btn btn-outline btn-sm" onClick={() => trocarPagina('listagem')}>
            Ver Todos
          </button>
        </div>
        {ultimos.length === 0 ? (
          <div className="empty-state">
            <i className="fa-solid fa-inbox" />
            <h3>Nenhum usuario cadastrado</h3>
            <p>Comece cadastrando o primeiro usuario</p>
          </div>
        ) : (
          <ul className="recent-list">
            {ultimos.map(u => (
              <li key={u.id} className="recent-item">
                {u.avatar
                  ? <img src={u.avatar} alt={`Foto de ${u.nome}`} className="recent-item-avatar" />
                  : <div className="recent-item-avatar-placeholder"><i className="fa-solid fa-user" /></div>
                }
                <div className="recent-item-info">
                  <h4>{u.nome}</h4>
                  <p>{u.email}</p>
                </div>
                <span className="recent-item-date">{u.criadoEm}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default Dashboard