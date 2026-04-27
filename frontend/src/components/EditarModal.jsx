import { useState } from 'react'
import { useContext } from 'react'
import AppContext from '../context/AppContext'
import FormularioUsuario from './FormularioUsuario'
import { atualizarUsuario } from '../services/api'

/**
 * Modal de edicao de usuario
 * Reutiliza o FormularioUsuario com dados preenchidos
 */
function EditarModal({ usuario, onFechar }) {
  const { mostrarToast } = useContext(AppContext)
  const [carregando, setCarregando] = useState(false)

  async function salvar(dados) {
    setCarregando(true)
    try {
      await atualizarUsuario(usuario.id, dados)
      mostrarToast('Usuario atualizado com sucesso!', 'success')
      onFechar(true) // true indica que precisa recarregar
    } catch (erro) {
      mostrarToast(erro.message || 'Erro ao atualizar.', 'danger')
    } finally {
      setCarregando(false)
    }
  }

  function fechar(e) {
    if (e.target === e.currentTarget) onFechar(false)
  }

  return (
    <div className="modal-overlay" onClick={fechar}>
      <div className="modal-box" role="dialog" aria-label="Editar usuario">
        <div className="modal-header">
          <h2>Editar Usuario</h2>
          <button className="modal-close" onClick={() => onFechar(false)} aria-label="Fechar">
            <i className="fa-solid fa-xmark" />
          </button>
        </div>
        <div className="modal-body">
          <FormularioUsuario
            dadosIniciais={usuario}
            aoSalvar={salvar}
            botaoTexto="ATUALIZAR"
            carregando={carregando}
          />
        </div>
      </div>
    </div>
  )
}

export default EditarModal