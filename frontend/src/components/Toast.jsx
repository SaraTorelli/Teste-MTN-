import { useContext } from 'react'
import AppContext from '../context/AppContext'

/**
 * Notificacao toast - aparece no canto superior direito
 * Desaparece automaticamente apos 3 segundos
 */
function Toast() {
  const { toast } = useContext(AppContext)

  if (!toast) return null

  return (
    <div className="toast-container">
      <div className={`toast ${toast.tipo}`}>
        <i className={`fa-solid ${toast.tipo === 'success' ? 'fa-circle-check' : 'fa-circle-xmark'}`} />
        {toast.mensagem}
      </div>
    </div>
  )
}

export default Toast