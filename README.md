# BackNodeEstruturado

API para gerenciamento de casas para aluguel, reservas e usuários, construída com Node.js, Express e MongoDB.

## Funcionalidades

- Cadastro e autenticação de usuários
- Cadastro, listagem, atualização e remoção de casas
- Upload de imagens para casas
- Reservas de casas por usuários
- Dashboard do usuário com suas casas
- Listagem e cancelamento de reservas

## Estrutura do Projeto

```
src/
  app.js                # Configuração principal do app Express
  server.js             # Inicialização do servidor
  routes.js             # Rotas da aplicação
  config/
    upload.js           # Configuração do Multer para upload de arquivos
  controllers/
    DashboardController.js
    HouseController.js
    ReserveController.js
    SessionController.js
  models/
    House.js
    Reserve.js
    User.js
uploads/                # Imagens enviadas das casas
```

## Instalação

1. Clone o repositório:

   ```sh
   git clone https://github.com/GabrielGuerreir0/BackNode.git
   cd BackNodeEstruturado
   ```

2. Instale as dependências:

   Usando **npm**:

   ```sh
   npm install
   ```

   Ou usando **yarn**:

   ```sh
   yarn
   ```

3. Configure o arquivo `.env` com sua string de conexão MongoDB:

   ```
   MONGO_URI="sua_string_de_conexao"
   ```

4. Inicie o servidor em modo desenvolvimento:

   Usando **npm**:

   ```sh
   npm run dev
   ```

   Ou usando **yarn**:

   ```sh
   yarn dev
   ```

## Rotas Principais

- `POST   /session` — Cria uma sessão de usuário
- `POST   /house` — Cadastra uma nova casa (com upload de imagem)
- `GET    /house` — Lista casas (pode filtrar por status)
- `PUT    /house/:house_id` — Atualiza uma casa
- `DELETE /house` — Remove uma casa
- `GET    /dashboard` — Lista casas do usuário logado
- `POST   /houses/:house_id/reserve` — Cria uma reserva para uma casa
- `GET    /reserve` — Lista reservas do usuário
- `DELETE /reserve` — Cancela uma reserva

## Observações

- As imagens das casas são servidas em `/files/<nome-do-arquivo>`.
- O campo `user_id` deve ser enviado nos headers das requisições protegidas.

## Licença

MIT
