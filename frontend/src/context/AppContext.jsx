import { createContext } from 'react'

/**
 * Contexto global da aplicacao
 * Injetado pelo App.jsx e consumido por todos os componentes filhos
 */
const AppContext = createContext()

export default AppContext