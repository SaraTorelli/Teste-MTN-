/**
 * Funcoes de validacao e formatacao
 * Separadas para reuso entre componentes
 */

export function mascaraCPF(valor) {
  const nums = valor.replace(/\D/g, '').slice(0, 11)
  if (nums.length <= 3) return nums
  if (nums.length <= 6) return nums.slice(0, 3) + '.' + nums.slice(3)
  if (nums.length <= 9) return nums.slice(0, 3) + '.' + nums.slice(3, 6) + '.' + nums.slice(6)
  return nums.slice(0, 3) + '.' + nums.slice(3, 6) + '.' + nums.slice(6, 9) + '-' + nums.slice(9)
}

export function validarCPF(cpf) {
  const nums = cpf.replace(/\D/g, '')
  if (nums.length !== 11) return false
  if (/^(\d)\1{10}$/.test(nums)) return false
  let soma = 0
  for (let i = 0; i < 9; i++) soma += parseInt(nums[i]) * (10 - i)
  let resto = (soma * 10) % 11
  if (resto === 10) resto = 0
  if (resto !== parseInt(nums[9])) return false
  soma = 0
  for (let i = 0; i < 10; i++) soma += parseInt(nums[i]) * (11 - i)
  resto = (soma * 10) % 11
  if (resto === 10) resto = 0
  if (resto !== parseInt(nums[10])) return false
  return true
}

export function validarEmail(email) {
  const regex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,10}$/
  if (!regex.test(email)) return false
  const partes = email.split('@')
  if (partes.length !== 2) return false
  const dominio = partes[1]
  const pontosDoDominio = dominio.split('.')
  if (pontosDoDominio.length < 2) return false
  const tld = pontosDoDominio[pontosDoDominio.length - 1]
  if (tld.length < 2) return false
  for (const parte of pontosDoDominio) {
    if (parte.length === 0) return false
  }
  return true
}

export function validarDataNascimento(dataISO) {
  if (!dataISO) return false
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dataISO)) return false
  const data = new Date(dataISO + 'T00:00:00')
  const hoje = new Date()
  hoje.setHours(0, 0, 0, 0)
  if (data > hoje) return false
  let idade = hoje.getFullYear() - data.getFullYear()
  const m = hoje.getMonth() - data.getMonth()
  if (m < 0 || (m === 0 && hoje.getDate() < data.getDate())) idade--
  return idade >= 1
}

export function bloquearNaoNumerosCPF(ev) {
  const permitidos = ['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight']
  if (permitidos.includes(ev.key) || ev.ctrlKey || ev.metaKey) return
  if (!/^\d$/.test(ev.key)) ev.preventDefault()
}

export function formatarDataBr(d) {
  if (!d) return '-'
  const p = d.split('-')
  return p[2] + '/' + p[1] + '/' + p[0]
}

export function getIniciais(nome) {
  return nome.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase()
}