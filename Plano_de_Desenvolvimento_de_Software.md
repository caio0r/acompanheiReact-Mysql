# Plano de Desenvolvimento de Software - Automação de Processos de Credenciamento Médico

## 1. Visão Geral do Projeto
O objetivo deste projeto é desenvolver uma solução web para automatizar e otimizar o controle dos processos de inclusão de novos médicos (credenciamento). O sistema substitui o controle manual por planilhas, oferecendo rastreabilidade completa, mensuração de tempo por etapa (SLA) e uma interface familiar para os usuários.

### 1.1 Objetivo Principal
Substituir a gestão baseada em planilhas Excel por uma aplicação web robusta que mantenha a familiaridade visual (Data Grid) mas adicione inteligência, validação de dados e histórico auditável.

---

## 2. Status Atual do Desenvolvimento (O que já foi feito)

### 2.1 Infraestrutura e Arquitetura
- [x] **Setup do Projeto**: Estrutura inicial criada com Backend (Node.js/Express) e Frontend (React/Vite).
- [x] **Banco de Dados**: Configuração do MySQL com Sequelize ORM.
- [x] **Autenticação**: Sistema de login completo com JWT, criptografia de senhas (bcrypt) e proteção de rotas.

### 2.2 Backend (API)
- [x] **Modelagem de Dados**: Tabelas `Users`, `Providers`, `Processes`, `Stages` e `ProcessHistory` criadas.
- [x] **Controllers e Rotas**: Endpoints para criação (CRUD) de prestadores e processos.
- [x] **Adaptação para Planilha**: Banco de dados expandido para incluir todos os campos da planilha original (Unidade, Objeto, CRW, Vigência, etc.).

### 2.3 Frontend (Interface)
- [x] **Design Moderno**: Interface profissional com tema "Azul Corporativo", Sidebar e Topbar responsivas.
- [x] **Dashboard**: Visão geral com atalhos e indicadores.
- [x] **Data Grid (Visualização em Grade)**:
    - Implementação de grade de dados de alta performance (AG Grid).
    - Colunas espelhando exatamente a planilha Excel do usuário.
    - Campos calculados automáticos: "Status de Vencimento" (colorido automaticamente) e "Dias para Vencimento".
    - **Funcionalidade de Persistência**: Botão "Salvar Visualização" que memoriza a ordem e tamanho das colunas preferidas do usuário.

---

## 3. Próximos Passos (Roadmap)

Com a base sólida e a visualização de dados concluída, avançaremos para as funcionalidades de automação e inteligência.

### Fase 2: Gestão de Fluxo e Cadastro Detalhado (Curto Prazo)
- [ ] **Novo Cadastro de Médico**: Tela de formulário completa para cadastrar novos médicos, contendo todos os campos da planilha (Formações, status de etapas como "ARIBA - JURÍDICO", "EM NEGOCIAÇÃO", e status de contrato como "AGUARDANDO FORMALIZAÇÃO").
- [ ] **Motor de Regras de SLA**: Implementar contagem automática de tempo em cada etapa.
- [ ] **Movimentação de Processos**: Interface para atualizar dados e promover processos.
- [ ] **Histórico Visual**: Timeline mostrando quem aprovou e quando o processo mudou de fase.
- [ ] **Integração Google Chat**: Webhooks para avisar quando um novo processo é criado ou está atrasado.

### Fase 3: Automação e Notificações (Médio Prazo)
- [ ] **Relatórios Gerenciais**: Exportação de dados e análise de performance.

---

## 4. Tecnologias Utilizadas
- **Frontend**: React, Vite, Tailwind CSS, AG Grid.
- **Backend**: Node.js, Express.
- **Banco de Dados**: MySQL, Sequelize.
- **Autenticação**: JWT (JSON Web Tokens).

---

Este documento serve como guia vivo para o desenvolvimento e deve ser atualizado conforme novas entregas são realizadas.
