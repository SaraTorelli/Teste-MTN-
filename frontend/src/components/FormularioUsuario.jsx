import { useState } from 'react'
import AvatarUpload from './AvatarUpload'
import CampoSenha from './CampoSenha'
import { mascaraCPF, validarCPF, validarEmail, validarDataNascimento, bloquearNaoNumerosCPF } from '../utils/validacoes'

/**
 * Formulario completo de usuario - reutilizado em cadastro e edicao
 * Quando dadosIniciais é fornecido, entra no modo edicao
 */
function FormularioUsuario({ dadosIniciais, aoSalvar, botaoTexto, carregando }) {
  const [form, setForm] = useState({
    nome: dadosIniciais?.nome || '',
    email: dadosIniciais?.email || '',
    senha: dadosIniciais?.senha || '',
    confirmarSenha: dadosIniciais?.confirmarSenha || '',
    cpf: dadosIniciais?.cpf || '',
    dataNascimento: dadosIniciais?.dataNascimento || '',
    avatar: dadosIniciais?.avatar || '',
  })
  const [erros, setErros] = useState({})

  function mudarCampo(campo, valor) {
    setForm(prev => ({ ...prev, [campo]: valor }))
    if (erros[campo]) setErros(prev => ({ ...prev, [campo]: '' }))
  }

  function validar() {
    const e = {}

    if (!form.nome.trim()) e.nome = 'Nome e obrigatorio'
    else if (form.nome.trim().length < 3) e.nome = 'Nome deve ter pelo menos 3 caracteres'

    if (!form.email.trim()) e.email = 'Email e obrigatorio'
    else if (!validarEmail(form.email.trim())) e.email = 'Email invalido'

    const editando = !!dadosIniciais
    if (!editando || form.senha) {
      if (!form.senha) e.senha = 'Senha e obrigatoria'
      else if (form.senha.length < 6) e.senha = 'Minimo 6 caracteres'
      if (!form.confirmarSenha) e.confirmarSenha = 'Confirme a senha'
      else if (form.senha !== form.confirmarSenha) e.confirmarSenha = 'As senhas nao sao iguais'
    }

    if (!form.cpf.trim()) e.cpf = 'CPF e obrigatorio'
    else if (form.cpf.replace(/\D/g, '').length !== 11) e.cpf = 'CPF deve ter 11 numeros'
    else if (!validarCPF(form.cpf)) e.cpf = 'CPF invalido'

    if (!form.dataNascimento) e.dataNascimento = 'Data e obrigatoria'
    else if (!validarDataNascimento(form.dataNascimento)) e.dataNascimento = 'Data invalida ou futura'

    setErros(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(ev) {
    ev.preventDefault()
    if (!validar()) return
    const dados = {
      nome: form.nome.trim(),
      email: form.email.trim(),
      cpf: form.cpf,
      dataNascimento: form.dataNascimento,
      avatar: form.avatar,
    }
    if (form.senha) dados.senha = form.senha
    aoSalvar(dados)
  }

  // Validacao em tempo real do confirmar senha
  function estadoConfirmarSenha() {
    if (!form.confirmarSenha) return { erro: null, acerto: null }
    if (!form.senha) return { erro: null, acerto: null }
    if (form.senha !== form.confirmarSenha) return { erro: 'As senhas nao sao iguais', acerto: null }
    return { erro: null, acerto: 'As senhas conferem' }
  }

  // Validacao em tempo real do email
  function estadoEmail() {
    if (!form.email.trim()) return null
    if (!validarEmail(form.email.trim())) return 'Email invalido'
    return null
  }

  const confirmacao = estadoConfirmarSenha()
  const emailErroTempoReal = estadoEmail()

  return (
    <form onSubmit={handleSubmit} noValidate>
      <AvatarUpload valor={form.avatar} aoMudar={img => mudarCampo('avatar', img)} />

      <div className={`form-group ${erros.nome ? 'com-erro' : ''}`}>
        <label htmlFor="nome">Nome Completo</label>
        <input id="nome" type="text" placeholder="Digite seu nome completo" value={form.nome} onChange={e => mudarCampo('nome', e.target.value)} maxLength={120} />
        <span className="erro">{erros.nome}</span>
      </div>

      <div className={`form-group ${(erros.email || emailErroTempoReal) ? 'com-erro' : ''}`}>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" placeholder="exemplo@gmail.com" value={form.email} onChange={e => mudarCampo('email', e.target.value)} maxLength={100} />
        <span className="erro">{erros.email || emailErroTempoReal}</span>
      </div>

      <CampoSenha
        id="senha" label="Senha" placeholder="Minimo 6 caracteres"
        valor={form.senha} aoMudar={v => mudarCampo('senha', v)}
        erro={erros.senha} dica={dadosIniciais ? '(deixe vazio para manter)' : null}
      />

      <CampoSenha
        id="confirmarSenha" label="Confirmar Senha" placeholder="Repita a senha"
        valor={form.confirmarSenha} aoMudar={v => mudarCampo('confirmarSenha', v)}
        erro={erros.confirmarSenha || confirmacao.erro}
        acerto={confirmacao.acerto}
      />

      <div className={`form-group ${erros.cpf ? 'com-erro' : ''}`}>
        <label htmlFor="cpf">CPF</label>
        <input id="cpf" type="text" placeholder="000.000.000-00" value={form.cpf} onChange={e => mudarCampo('cpf', mascaraCPF(e.target.value))} onKeyDown={bloquearNaoNumerosCPF} maxLength={14} inputMode="numeric" />
        <span className="erro">{erros.cpf}</span>
      </div>

      <div className={`form-group ${erros.dataNascimento ? 'com-erro' : ''}`}>
        <label htmlFor="dataNascimento">Data de Nascimento</label>
        <input id="dataNascimento" type="date" value={form.dataNascimento} onChange={e => mudarCampo('dataNascimento', e.target.value)} max={new Date().toISOString().split('T')[0]} />
        <span className="erro">{erros.dataNascimento}</span>
      </div>

      <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: 8 }} disabled={carregando}>
        {carregando ? 'Processando...' : (botaoTexto || 'CADASTRAR')}
      </button>
    </form>
  )
}

export default FormularioUsuario