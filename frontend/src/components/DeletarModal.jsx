import { useState, useContext } from 'react'
import AppContext from '../context/AppContext'
import { deletarUsuario } from '../services/api'

/**
 * Modal de confirmacao de exclusao
 */
function DeletarModal({ usuario, onFechar }) {
  const { mostrarToast } = useContext(AppContext)
  const [carregando, setCarregando] = useState(false)

  async function confirmar() {
    setCarregando(true)
    try {
      await deletarUsuario(usuario.id)
      mostrarToast('Usuario removido com sucesso!', 'danger')
      onFechar(true) // true indica que precisa recarregar
    } catch (erro) {
      mostrarToast(erro.message || 'Erro ao remover.', 'danger')
    } finally {
      setCarregando(false)
    }
  }

  function fechar(e) {
    if (e.target === e.currentTarget) onFechar(false)
  }

  return (
    <div className="modal-overlay" onClick={fechar}>
      <div className="modal-box" role="dialog" aria-label="Confirmar exclusao">
        <div className="modal-header">
          <h2>Confirmar Exclusao</h2>
          <button className="modal-close" onClick={() => onFechar(false)} aria-label="Fechar">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>
        <div className="modal-body">
          <div className="delete-warning">
            <i className="fa-solid fa-triangle-exclamation" />
            <p>Tem certeza que deseja excluir o usuario <strong>{usuario.nome}</strong>? Esta acao nao pode ser desfeita.</p>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-outline" onClick={() => onFechar(false)} disabled={carregando}>
            Cancelar
          </button>
          <button className="btn btn-danger" onClick={confirmar} disabled={carregando}>
            <i className="fa-solid fa-trash" />
            {carregando ? 'Aguarde...' : ' Sim, Excluir'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeletarModal