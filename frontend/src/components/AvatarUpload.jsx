import { useRef } from 'react'

/**
 * Componente de upload de avatar
 * Exibe preview circular e aceita clique para selecionar imagem
 */
function AvatarUpload({ valor, aoMudar }) {
  const inputRef = useRef(null)

  function handleClick() {
    inputRef.current.click()
  }

  function handleChange(e) {
    const arquivo = e.target.files[0]
    if (!arquivo) return
    if (!arquivo.type.startsWith('image/')) {
      alert('Selecione uma imagem valida.')
      return
    }
    const leitor = new FileReader()
    leitor.onload = ev => aoMudar(ev.target.result)
    leitor.readAsDataURL(arquivo)
  }

  return (
    <div className="avatar-upload-area" onClick={handleClick}>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        style={{ display: 'none' }}
        aria-label="Selecionar foto de perfil"
      />
      {valor
        ? <img src={valor} alt="Preview do avatar" className="avatar-preview" />
        : <div className="avatar-preview-placeholder"><i className="fa-solid fa-camera" /></div>
      }
      <p className="avatar-upload-text"><strong>Clique para enviar</strong> uma foto de perfil</p>
      <p className="avatar-upload-text" style={{ fontSize: 11, opacity: 0.6 }}>PNG, JPG ate 2MB</p>
    </div>
  )
}

export default AvatarUpload