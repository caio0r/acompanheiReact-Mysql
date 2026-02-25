# Acompanhei (Medical Credentialing)

Este é um sistema completo para automação do processo de credenciamento médico, composto por um backend em Node.js e um frontend em React. 

## Arquitetura do Projeto

O projeto adota uma arquitetura cliente-servidor tradicional, dividida em duas pastas principais:

### 1. Backend (`/backend`)
API RESTful que gerencia as regras de negócio e acesso ao banco de dados.
- **Tecnologias:** Node.js, Express.js, Sequelize ORM, JWT (Autenticação), bcryptjs (Criptografia).
- **Banco de Dados:** MySQL.
- **Estrutura de Pastas:**
  - `/src/config`: Configurações do banco de dados (`db.js`).
  - `/src/controllers`: Lógica de cada rota (Ex: validação de dados, salvar no banco).
  - `/src/middleware`: Interceptadores de requisição (Ex: `auth.middleware.js` para validar token JWT).
  - `/src/models`: Definição das tabelas do banco de dados (User, Provider, Process, ProcessHistory, Stage) usando Sequelize.
  - `/src/routes`: Definição dos endpoints da API (`/api/processes`, `/api/auth`, etc).
  - `server.js`: Ponto de entrada (Entrypoint) do servidor backend.

### 2. Frontend (`/frontend`)
Aplicação Single Page Application (SPA) que serve como interface do usuário (Dashboard).
- **Tecnologias:** React.js, Vite, Tailwind CSS (Estilização), Axios (Requisições HTTP), AG Grid (Tabela de dados avançada).
- **Estrutura de Pastas:**
  - `/src/components`: Componentes reutilizáveis (Layouts, Barra Lateral, Tabela de Processos).
  - `/src/context`: Gerenciamento de estado global (Ex: `AuthContext` para dados de login do usuário logado).
  - `/src/pages`: Telas completas da aplicação (Login, Dashboard, ProcessList, NewProcess).
  - `/src/services`: Configuração do Axios (`api.js`) com um interceptador que anexa automaticamente o token JWT nas requisições e faz logout em caso de token expirado.

---

## Como Configurar e Rodar o Projeto em um Novo Computador

Siga os passos abaixo para rodar a aplicação em um novo desktop (Assumindo que o Node.js e o MySQL já estão instalados na máquina).

### Passo 1: Configurar o Banco de Dados (MySQL)
1. Certifique-se de que o serviço do MySQL Server está rodando na máquina.
2. Crie um banco de dados vazio para o projeto. No seu terminal ou interface do MySQL (como DBeaver ou MySQL Workbench), rode:
   ```sql
   CREATE DATABASE medical_credentialing;
   ```

### Passo 2: Configurar o Backend
1. Abra um terminal e navegue até a pasta do backend:
   ```bash
   cd path/to/Acompanhei/backend
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Crie um arquivo chamado `.env` na raiz da pasta `backend` e preencha com as credenciais do seu banco de dados local:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=seu_usuario_do_mysql (ex: root)
   DB_PASSWORD=sua_senha_do_mysql
   DB_NAME=medical_credentialing
   JWT_SECRET=umasenhamuitoseguraaqui
   ```
4. Sincronize o banco de dados e as tabelas rodando o servidor. O projeto utiliza `sequelize.sync({ alter: true })`, o que significa que ele vai gerar as tabelas automaticamente quando o servidor rodar.
5. Inicie o backend:
   ```bash
   npm start
   ```

### Passo 3: Criar um Usuário Administrador Inicial (Seed)
*(Se é a primeira vez rodando o backend)*
Abra outro terminal na pasta `backend` e rode o script de seed para criar o usuário de teste e as etapas do processo:
```bash
node src/seed.js
```
*(Isso vai criar o login "admin@medcred.com" com a senha "admin123")*

### Passo 4: Configurar o Frontend
1. Abra um terminal e navegue até a pasta do frontend:
   ```bash
   cd path/to/Acompanhei/frontend
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o ambiente de desenvolvimento do Vite:
   ```bash
   npm run dev
   ```
4. O frontend estará disponível em `http://localhost:5173`. Você já pode fazer login com as credenciais do administrador.

---

## Dependências Relevantes

### Backend CLI
- `node` versão 16+

### Frontend CLI
- `npm` ou `yarn` para gerenciamento de pacotes frontend.
