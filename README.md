```markdown
# CRUD de Usuários — React + WordPress REST API


## Resumo

Sistema CRUD completo com frontend em React (Vite) e backend em WordPress via REST API, tudo containerizado com Docker. Optei por essa arquitetura porque atende exatamente o que foi pedido: React no frontend, WordPress como endpoint no backend, e Docker para executar com um único comando.

## Tecnologias

- **Frontend:** React 18 + Vite
- **Estilo:** CSS puro separado por responsabilidade (6 arquivos, sem Tailwind nem Bootstrap)
- **Backend:** WordPress 6.4 + PHP 8.2
- **Banco:** MySQL 8.0
- **Containers:** Docker + Docker Compose (arquivo único)

## Como rodar

### Requisito único

Ter o Docker Desktop instalado e rodando (ícone da baleia verde na bandeja do sistema).

### Passo a passo

```bash
# 1. Descompacte o projeto e entre na pasta
cd crud-projeto

# 2. Suba tudo com um único comando
docker compose up --build
```

Aguarde cerca de 2 a 3 minutos no primeiro build. Quando aparecer no terminal que o WordPress subiu, siga os passos abaixo.

### Configuração inicial do WordPress (só na primeira vez)

1. Abra **http://localhost:8080/wp-admin** no navegador
2. Crie uma conta de administrador (qualquer nome e senha)
3. Faça login
4. No menu lateral, clique em **Plugins** e ative **"CRUD Usuarios"**
5. Vá em **Configurações → Links Permanentes**, selecione **"Nome do post"** e clique em **Salvar**

Esse último passo (Links Permanentes) é necessário para que a REST API do WordPress funcione corretamente.

### Acesse a aplicação

Abra **http://localhost:3000** — é o frontend React.

## O que você vai encontrar

### Dashboard (página inicial)
- 4 cards de estatísticas: total de usuários, cadastros do mês, com avatar, sem avatar
- Lista dos 5 últimos cadastros
- 3 usuários de exemplo já inseridos automaticamente

### Tela de Cadastro
- Campo de avatar com upload e preview
- Nome, email, CPF (com máscara automática), senhas (com botão mostrar/ocultar), data de nascimento
- Validação em tempo real: email inválido é sinalizado enquanto digita, confirmação de senha mostra "conferem" ou "não são iguais" instantaneamente
- CPF validado com algoritmo oficial de dígitos verificadores

### Tela de Listagem
- Tabela com foto, nome, email, CPF e data de nascimento
- Busca por nome, email ou CPF (filtra instantaneamente)
- Botões de editar (abre modal) e deletar (abre modal de confirmação)
- No mobile a tabela se adapta e esconde colunas menos importantes

### Animações
- Avatares pulsam e aumentam ao passar o mouse
- Cards de estatística sobem ao hover
- Botões têm efeito de elevação
- Transições suaves em todos os elementos interativos

## A API REST

Os endpoints ficam acessíveis diretamente no navegador, o que facilita testar:

| Método | URL | Descrição |
|--------|-----|-----------|
| GET | http://localhost:8080/wp-json/crud/v1/usuarios | Listar todos |
| POST | http://localhost:8080/wp-json/crud/v1/usuarios | Criar novo |
| PUT | http://localhost:8080/wp-json/crud/v1/usuarios/{id} | Atualizar |
| DELETE | http://localhost:8080/wp-json/crud/v1/usuarios/{id} | Deletar |

### Exemplo de teste via curl

```bash
# Listar
curl http://localhost:8080/wp-json/crud/v1/usuarios

# Criar
curl -X POST http://localhost:8080/wp-json/crud/v1/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nome":"Teste da Vaga","email":"teste@vaga.com","senha":"123456","cpf":"529.982.247-25","dataNascimento":"1995-05-20","avatar":""}'

# Deletar
curl -X DELETE http://localhost:8080/wp-json/crud/v1/usuarios/4
```

## Estrutura de pastas

```
crud-projeto/
├── docker-compose.yml                          # Arquivo único que sobe tudo
├── README.md                                   # Este arquivo
│
├── backend/
│   ├── Dockerfile                              # Imagem WordPress + WP-CLI
│   └── wp-content/
│       └── plugins/
│           └── crud-usuarios/
│               └── crud-usuarios.php           # Plugin com API REST + CORS + dados de exemplo
│
└── frontend/
    ├── Dockerfile                              # Build React (Vite) + serve com Nginx
    ├── nginx.conf                              # SPA routing
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx                            # Ponto de entrada
        ├── App.jsx                             # Layout e roteamento
        ├── context/
        │   └── AppContext.jsx                  # Estado global
        ├── services/
        │   └── api.js                          # Chamadas HTTP (endpoint centralizado)
        ├── utils/
        │   └── validacoes.js                   # CPF, email, data, máscara
        ├── styles/
        │   ├── global.css                      # Reset, variáveis CSS, animações
        │   ├── layout.css                      # Sidebar, header, grid principal
        │   ├── components.css                  # Botões, inputs, avatar, stats
        │   ├── table.css                       # Tabela, busca, cards de usuário
        │   ├── modal.css                       # Modais de editar e deletar
        │   └── toast.css                       # Notificações temporárias
        └── components/
            ├── Sidebar.jsx                     # Navegação lateral
            ├── MobileHeader.jsx                # Header mobile com hamburger
            ├── Toast.jsx                       # Notificação de sucesso/erro
            ├── AvatarUpload.jsx                # Upload de foto com preview
            ├── CampoSenha.jsx                  // Input de senha com olhinho
            ├── FormularioUsuario.jsx           # Formulário reutilizado (cadastro e edição)
            ├── EditarModal.jsx                 # Modal de edição
            ├── DeletarModal.jsx                # Modal de confirmação de exclusão
            ├── Dashboard.jsx                   # Página inicial com estatísticas
            ├── Cadastro.jsx                    # Página de cadastro
            └── Listagem.jsx                    # Página de listagem com busca
```

## Decisões técnicas que tomei

**Por que CSS separado em vez de Tailwind?**
O aviso pedia HTML+CSS separados se não fosse Vue. Mesmo usando React, mantive a separação total: 6 arquivos CSS, nenhum estilo inline. Isso demonstra domínio de CSS puro, variáveis, animações e responsividade sem depender de framework.

**Por que `post_meta` direto em vez de ACF?**
O ACF é instalado automaticamente para visualização no painel admin, mas a API REST funciona sem ele. Usei `update_post_meta` e `get_post_meta` diretamente porque é mais simples, mais rápido e elimina uma dependência crítica — se o ACF falhar, a API continua funcionando.

**Por que o frontend chama o WordPress diretamente (localhost:8080) em vez de proxy?**
Testei com proxy nginx (`/api/` → WordPress) mas o WSL2 no Windows apresentou problemas de resolução DNS entre containers. A chamada direta com CORS habilitado no plugin PHP funciona de forma 100% confiável em qualquer ambiente. Em produção usaria proxy, mas para avaliação a confiabilidade é prioridade.

**Por que dados de exemplo são inseridos pelo plugin?**
Para que o avaliador abra o projeto e já veja algo funcionando, sem precisar cadastrar manualmente. A inserção acontece uma única vez (verifica se já existem registros antes de inserir).

**Senhas são armazenadas com hash?**
Sim, uso `wp_hash_password()` do WordPress. Nunca fica em texto puro no banco.

## Parar o projeto

```bash
# Para os containers (preserva dados)
docker compose down

# Para e apaga tudo (zera banco, começa do zero)
docker compose down -v
```

## Se der algum problema

| Situação | Solução |
|----------|---------|
| Docker não inicia | PowerShell Admin → `wsl --shutdown` → abra Docker Desktop de novo |
| API retorna 404 | wp-admin → Configurações → Links Permanentes → "Nome do post" → Salvar |
| Plugin causa erro crítico | Desative pelo wp-admin, verifique se o PHP tem `\r` (o Dockerfile já corrige) |
| Frontend não carrega | Espere o build terminar (~1 min). Se der "exited with code 1", o `package.json` está com dependência errada |
| Cadastro não salva | Abra F12 → Console e veja o erro. Provável: API não pronta ou passo 5 (Links Permanentes) não foi feito |

---

Obrigada pela oportunidade. Qualquer dúvida, estou à disposição.
```