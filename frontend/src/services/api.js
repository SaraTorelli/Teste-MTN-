const API_BASE = 'http://localhost:8080/wp-json/crud/v1'

async function requisicao(endpoint, opcoes = {}) {
  const url = `${API_BASE}${endpoint}`

  const config = {
    headers: { 'Content-Type': 'application/json' },
    ...opcoes,
  }

  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body)
  }

  console.log('[API]', config.method || 'GET', url)

  const resposta = await fetch(url, config)
  console.log('[API] Status:', resposta.status)

  const texto = await resposta.text()

  let dados
  try {
    dados = JSON.parse(texto)
  } catch {
    console.error('[API] Nao e JSON:', texto.substring(0, 300))
    throw new Error('Resposta invalida do servidor.')
  }

  if (!resposta.ok) {
    const msg = dados.message || dados.erro || 'Erro'
    throw new Error(Array.isArray(msg) ? msg.join(' ') : msg)
  }

  return dados
}

export async function listarUsuarios() {
  return requisicao('/usuarios')
}

export async function criarUsuario(dados) {
  return requisicao('/usuarios', { method: 'POST', body: dados })
}

export async function atualizarUsuario(id, dados) {
  return requisicao(`/usuarios/${id}`, { method: 'PUT', body: dados })
}

export async function deletarUsuario(id) {
  return requisicao(`/usuarios/${id}`, { method: 'DELETE' })
}