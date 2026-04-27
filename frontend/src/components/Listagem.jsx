import { useState, useEffect, useContext } from 'react'
import AppContext from '../context/AppContext'
import { listarUsuarios } from '../services/api'
import { formatarDataBr, getIniciais } from '../utils/validacoes'
import EditarModal from './EditarModal'
import DeletarModal from './DeletarModal'

/**
 * Pagina de listagem com busca, tabela e acoes de editar/deletar
 * Todos os dados vêm da API WordPress
 */
function Listagem() {
  const { trocarPagina } = useContext(AppContext)
  const [usuarios, setUsuarios] = useState([])
  const [busca, setBusca] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [editando, setEditando] = useState(null)
  const [deletando, setDeletando] = useState(null)

  // Carrega usuarios da API
  async function carregarUsuarios() {
    setCarregando(true)
    try {
      const dados = await listarUsuarios()
      setUsuarios(dados)
    } catch {
      setUsuarios([])
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    carregarUsuarios()
  }, [])

  // Fecha modal e recarrega se necessario
  function fecharModal(setter, recarregar) {
    setter(null)
    if (recarregar) carregarUsuarios()
  }

  // Filtra usuarios pela busca
  const filtrados = usuarios.filter(u => {
    const termo = busca.toLowerCase()
    return (
      u.nome.toLowerCase().includes(termo) ||
      u.email.toLowerCase().includes(termo) ||
      u.cpf.includes(termo)
    )
  })

  if (carregando) {
    return (
      <div className="loading-state">
        <div className="loading-spinner" />
        <span>Carregando usuarios...</span>
      </div>
    )
  }

  return (
    <div className="page-animate">
      <div className="page-title">
        <h1>Listagem de Usuarios</h1>
        <p>{usuarios.length} usuario{usuarios.length !== 1 ? 's' : ''} cadastrado{usuarios.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="search-bar">
        <div className="search-input-wrapper">
          <i className="fa-solid fa-magnifying-glass" />
          <input
            type="text"
            placeholder="Buscar por nome, email ou CPF..."
            value={busca}
            onChange={e => setBusca(e.target.value)}
            aria-label="Buscar usuarios"
          />
        </div>
        <button className="btn btn-primary" onClick={() => trocarPagina('cadastro')}>
          <i className="fa-solid fa-plus" /> Novo Cadastro
        </button>
      </div>

      <div className="table-card">
        {filtrados.length === 0 ? (
          <div className="empty-state">
            <i className="fa-solid fa-users-slash" />
            <h3>{busca ? 'Nenhum resultado encontrado' : 'Nenhum usuario cadastrado'}</h3>
            <p>{busca ? 'Tente buscar com outros termos' : 'Clique em "Novo Cadastro" para comecar'}</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Foto</th>
                  <th>Nome</th>
                  <th>Email</th>
                  <th className="col-hide-mobile">CPF</th>
                  <th className="col-hide-mobile">Nascimento</th>
                  <th>Acoes</th>
                </tr>
              </thead>
              <tbody>
                {filtrados.map(u => (
                  <tr key={u.id}>
                    <td>
                      {u.avatar
                        ? <img src={u.avatar} alt={`Foto de ${u.nome}`} className="table-avatar" />
                        : <div className="table-avatar-placeholder">{getIniciais(u.nome)}</div>
                      }
                    </td>
                    <td style={{ fontWeight: 500 }}>{u.nome}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{u.email}</td>
                    <td className="col-hide-mobile">{u.cpf}</td>
                    <td className="col-hide-mobile">{formatarDataBr(u.dataNascimento)}</td>
                    <td>
                      <div className="table-actions">
                        <button className="btn-editar" onClick={() => setEditando(u)} title="Editar">
                          <i className="fa-solid fa-pen-to-square" />
                        </button>
                        <button className="btn-deletar" onClick={() => setDeletando(u)} title="Excluir">
                          <i className="fa-solid fa-trash-can" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {editando && (
        <EditarModal usuario={editando} onFechar={recarregar => fecharModal(setEditando, recarregar)} />
      )}
      {deletando && (
        <DeletarModal usuario={deletando} onFechar={recarregar => fecharModal(setDeletando, recarregar)} />
      )}
    </div>
  )
}

export default Listagem