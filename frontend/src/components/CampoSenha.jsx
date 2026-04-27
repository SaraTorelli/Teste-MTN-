import { useState } from 'react'

/**
 * Campo de senha com botao para mostrar/ocultar
 * Aceita estados de erro e acerto para feedback visual
 */
function CampoSenha({ id, label, placeholder, valor, aoMudar, erro, acerto, dica }) {
  const [visivel, setVisivel] = useState(false)

  let classe = 'form-group'
  if (erro) classe += ' com-erro'
  else if (acerto) classe += ' com-acerto'

  return (
    <div className={classe}>
      <label htmlFor={id}>
        {label}
        {dica && <span style={{ fontWeight: 300, fontSize: 11 }}> {dica}</span>}
      </label>
      <div className="senha-input-wrapper">
        <input
          id={id}
          type={visivel ? 'text' : 'password'}
          placeholder={placeholder}
          value={valor}
          onChange={e => aoMudar(e.target.value)}
          autoComplete={visivel ? 'off' : 'new-password'}
        />
        <button
          type="button"
          className="btn-olho"
          onClick={() => setVisivel(!visivel)}
          aria-label={visivel ? 'Ocultar senha' : 'Mostrar senha'}
          title={visivel ? 'Ocultar senha' : 'Mostrar senha'}
        >
          <i className={`fa-solid ${visivel ? 'fa-eye-slash' : 'fa-eye'}`} />
        </button>
      </div>
      <span className="erro">{erro}</span>
      <span className="acerto">{acerto}</span>
    </div>
  )
}

export default CampoSenha