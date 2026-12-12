# FinanTrack

Aplicação web de controle financeiro pessoal: registre receitas e despesas, acompanhe o saldo e veja para onde o dinheiro vai.

## Tecnologias

**Back-end**
- Java 17
- Spring Boot (Web, Data JPA, Security, Validation)
- MySQL
- JWT (jjwt)
- Springdoc OpenAPI (Swagger)
- Maven

**Front-end**
- React (JavaScript) com Vite
- React Router
- Axios
- Lucide (ícones)

## Funcionalidades

- Cadastro e login com JWT e senha criptografada (BCrypt)
- Perfis de acesso: `USER` e `ADMIN`
- Dashboard: saldo, resumo do mês, gastos por categoria e movimentações recentes
- Movimentações: listagem, filtros por tipo, mês e período, totais, criação, edição e exclusão
- Categorias de receita e despesa (leitura para todos, gerenciamento só para ADMIN)
- Perfil: alterar nome, e-mail e senha
- Layout responsivo (desktop e celular)
- Respostas de erro padronizadas

## Acesso

O sistema só pode ser usado por usuários autenticados. Crie uma conta na tela de cadastro e entre com seu e-mail e senha. Cada usuário enxerga e altera apenas as próprias movimentações.

Contas com perfil de administrador também gerenciam as categorias (criar, editar, ativar e desativar) pela API.

## Estrutura

```
FinanTrack/
├── backend/    API em Spring Boot
└── frontend/   Interface em React
```

## Como rodar

### Pré-requisitos

- Java 17
- MySQL em execução na porta 3306
- Node.js (versão LTS recente)

### 1. Back-end

O banco `finantrack` é criado automaticamente na primeira execução, e as categorias iniciais são inseridas pelo `data.sql`.

Variáveis de ambiente:

| Variável | Obrigatória | Descrição |
|---|---|---|
| `DB_PASSWORD` | Sim* | Senha do usuário `root` do MySQL |
| `JWT_SECRET` | Sim | Chave usada para assinar os tokens (mínimo 32 caracteres) |

\* Existe um valor padrão genérico apenas para desenvolvimento. Defina a sua.

Para gerar uma chave segura no PowerShell:

```powershell
$b = New-Object byte[] 48; (New-Object Security.Cryptography.RNGCryptoServiceProvider).GetBytes($b); [Convert]::ToBase64String($b)
```

Executando:

```bash
cd backend
./mvnw spring-boot:run
```

No Windows, use `mvnw.cmd spring-boot:run`. A API sobe em `http://localhost:8080`, e a documentação interativa fica em `http://localhost:8080/swagger-ui.html`.

### 2. Front-end

Crie o arquivo `frontend/.env` com o endereço da API (se ele ainda não existir):

```
VITE_API_URL=http://localhost:8080
```

Depois:

```bash
cd frontend
npm install
npm run dev
```

O site abre em `http://localhost:5173`, que é o único endereço liberado no CORS do back-end.

### Criando um administrador

Todo cadastro entra como `USER`. Para promover alguém a ADMIN, execute no MySQL:

```sql
UPDATE usuario SET role = 'ADMIN' WHERE email = 'seu@email.com';
```

Depois faça login de novo para receber um token com o perfil atualizado.

## Endpoints

Todas as rotas, exceto `/auth/**` e o Swagger, exigem o cabeçalho `Authorization: Bearer <token>`.

### Autenticação

| Método | Rota | Descrição |
|---|---|---|
| POST | `/auth/cadastro` | Cria uma conta |
| POST | `/auth/login` | Retorna o token e os dados do usuário |

### Categorias

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| GET | `/categorias?tipo=DESPESA` | Logado | Categorias ativas do tipo informado (`RECEITA` ou `DESPESA`) |
| GET | `/categorias/todas` | ADMIN | Todas as categorias, ativas e inativas |
| POST | `/categorias` | ADMIN | Cria categoria |
| PUT | `/categorias/{id}` | ADMIN | Edita categoria |
| PATCH | `/categorias/{id}/ativa?valor=true` | ADMIN | Ativa ou desativa |
| DELETE | `/categorias/{id}` | ADMIN | Desativa (exclusão lógica) |

### Movimentações

| Método | Rota | Descrição |
|---|---|---|
| POST | `/transacoes` | Cria movimentação |
| GET | `/transacoes` | Lista, com filtros opcionais: `tipo`, `mes` (`yyyy-MM`), `dataInicial` e `dataFinal` (`yyyy-MM-dd`) |
| GET | `/transacoes/{id}` | Busca uma movimentação |
| PUT | `/transacoes/{id}` | Edita |
| DELETE | `/transacoes/{id}` | Exclui |
| GET | `/transacoes/resumo` | Quantidade e totais de receitas e despesas (mesmos filtros de período) |

### Dashboard

| Método | Rota | Descrição |
|---|---|---|
| GET | `/dashboard?mes=2026-12` | Resumo geral, do mês, gastos por categoria e recentes (mês opcional) |

### Perfil

| Método | Rota | Descrição |
|---|---|---|
| GET | `/perfil` | Dados do usuário logado |
| PUT | `/perfil` | Altera o nome |
| PUT | `/perfil/email` | Altera o e-mail (exige a senha atual) |
| PUT | `/perfil/senha` | Altera a senha (exige a senha atual) |

## Formato de erro

```json
{
  "timestamp": "2026-12-07T10:20:00.456",
  "status": 400,
  "mensagem": "Dados inválidos",
  "campos": {
    "senha": "A senha deve ter no mínimo 8 caracteres"
  }
}
```

O campo `campos` aparece apenas em erros de validação.