# 📦 Pro-Training

Aplicação desenvolvida em **Next.js** com **Prisma**, **Tailwind CSS**, **Firebase** e outras ferramentas modernas para autenticação, banco de dados e interface de usuário.  

O sistema é voltado para o **controle de frequência em academias**, permitindo:  
- Registro e acompanhamento da presença dos alunos  
- Cadastro de metas e objetivos individuais  
- Monitoramento da evolução e resultados alcançados  
- Experiência interativa e moderna com gráficos.  

---

## 🚀 Tecnologias Utilizadas

- **Next.js** – Framework React para front-end e SSR  
- **React 19** – Biblioteca para construção de interfaces  
- **Prisma** – ORM para banco de dados  
- **Tailwind CSS** – Estilização utilitária  
- **Framer Motion** – Animações fluidas  
- **Lucide React** – Ícones  
- **Recharts** – Gráficos  
- **Firebase** – Integração de serviços na nuvem  
- **bcrypt / jsonwebtoken** – Autenticação e segurança  
- **Nodemailer** – Envio de emails  
- **ESLint + Prettier** – Padronização de código  

---

## ⚙️ Pré-requisitos

Antes de iniciar, você precisa ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) **v18+**
- [npm](https://www.npmjs.com/), [yarn](https://yarnpkg.com/) ou [pnpm](https://pnpm.io/)
- Banco de dados compatível com **Prisma** (ex.: PostgreSQL, MySQL, SQLite)

---

## 📥 Clonando o Projeto

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/pro-training.git

# Acesse a pasta
cd pro-training
```
🔧 Configuração do Ambiente
Instale as dependências:
```
npm install
```
# ou
```
yarn install
```
# ou
```
pnpm install
```
Configure as variáveis de ambiente

Crie um arquivo .env na raiz do projeto e adicione as variáveis necessárias (exemplo):
```
DATABASE_URL=""
NEXT_PUBLIC_FIREBASE_API_KEY=""
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=""
NEXT_PUBLIC_FIREBASE_PROJECT_ID=""
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=""
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=""
NEXT_PUBLIC_FIREBASE_APP_ID=""
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=""


#email
EMAIL_PORT=""
EMAIL_FROM=""
PASS=""
```

#Execute as migrações do Prisma:
```
npx prisma migrate dev
```

▶️ Como Iniciar o Projeto
Ambiente de Desenvolvimento
```
npm run dev
```
Acesse em: http://localhost:3000
npm run build
npm start


🧹 Comandos Úteis
Lint do código:
npm run lint

Gerar cliente Prisma:
npx prisma generate




#Diagrama BD

```mermaid
erDiagram
  usuarios {
    UUID id PK
    INT codigo
    STRING nome
    STRING email
    STRING senha
    BOOLEAN status
    BOOLEAN auth2F
    BOOLEAN deletado
    BOOLEAN reseta_senha
    INT tentativaSenha
    DATETIME bloqueadoAte
    BOOLEAN primeiro_acesso
    STRING resetToken
    DATETIME resetTokenExpiresAt
    DATETIME resetTokenRequestedAt
    STRING tokenLogin
    DATETIME tokenLoginExpiresAt
    DATETIME tokenLoginCreatedAt
    DATETIME createdAt
    DATETIME updatedAt
  }

  perfis_treino {
    UUID id PK
    UUID usuarioId FK
    STRING sexo
    INT idade
    FLOAT pesoAtual
    FLOAT alturaAtual
    FLOAT metaDePeso
    STRING objetivo
    TEXT grupoMuscularFoco
    STRING experienciaAcademia
    STRING qualidadeAcademia
    INT treinoNaSemana
    STRING restricaoAlimentar
    STRING lesoes
    BOOLEAN incluirCardio
    TEXT diasSemanasTreino
    STRING horarioTreino
    DATETIME createdAt
    DATETIME updatedAt
  }

  registros_treino {
    UUID id PK
    UUID usuarioId FK
    DATE dataTreino
    BOOLEAN realizado
    STRING diaSemana
    INT duracao
    STRING observacoes
    INT intensidade
    TEXT gruposMuscularesFeitos
    DATETIME createdAt
    DATETIME updatedAt
  }

  %% onDelete: Cascade em ambos os relacionamentos
  usuarios ||--|| perfis_treino : "1:1"
  usuarios ||--o{ registros_treino : "1:N"
```