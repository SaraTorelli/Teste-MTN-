import { useState, useContext } from 'react'
import AppContext from '../context/AppContext'
import FormularioUsuario from './FormularioUsuario'
import { criarUsuario } from '../services/api'

function Cadastro() {
  const { trocarPagina, mostrarToast } = useContext(AppContext)
  const [carregando, setCarregando] = useState(false)

  async function salvar(dados) {
    console.log('[Cadastro] Dados do formulario:', dados)
    setCarregando(true)
    try {
      const resultado = await criarUsuario(dados)
      console.log('[Cadastro] Resultado:', resultado)
      mostrarToast('Usuario cadastrado com sucesso!', 'success')
      trocarPagina('listagem')
    } catch (erro) {
      console.error('[Cadastro] Erro:', erro)
      mostrarToast(erro.message || 'Erro ao cadastrar.', 'danger')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="page-animate">
      <div className="page-title">
        <h1>Tela de Cadastro</h1>
        <p>Preencha os dados abaixo para cadastrar um novo usuario</p>
      </div>
      <div className="form-card">
        <h2>Novo Usuario</h2>
        <FormularioUsuario
          aoSalvar={salvar}
          botaoTexto="CADASTRAR"
          carregando={carregando}
        />
      </div>
    </div>
  )
}

export default Cadastro