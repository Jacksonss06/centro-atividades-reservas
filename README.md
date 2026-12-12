# Centro de Atividades - Reservas de Equipamentos

Aplicação da avaliação prática de Banco de Dados, construída com Node.js, Express, EJS, Bootstrap, Sequelize/MySQL e Mongoose/MongoDB.

## Preparação dos bancos

No MySQL, crie o schema e o usuário definidos na avaliação:

```sql
CREATE DATABASE reservas_equipamentos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'fullstack'@'localhost' IDENTIFIED BY 'senha_fullstack';
GRANT ALL PRIVILEGES ON reservas_equipamentos.* TO 'fullstack'@'localhost';
FLUSH PRIVILEGES;
```

O MongoDB deve estar ativo localmente. O banco `reservas_equipamentos` será criado automaticamente no primeiro uso.

## Execução

1. Copie `.env.example` para `.env` e ajuste somente se o ambiente for diferente.
2. Instale as dependências com `npm install`.
3. Inicie com `npm start`.
4. Acesse `http://localhost:3000/povoamento` e execute o povoamento uma única vez.
5. Use o menu superior para testar a tela principal, pesquisa, dashboard e reservas.

O Bootstrap está instalado como dependência e servido localmente, sem CDN.

## Estrutura

- `config/`: conexões Sequelize e Mongoose.
- `models/`: modelos relacionais, modelo MongoDB e relacionamentos.
- `controllers/`: regras de consulta, cadastro, alteração, dashboard e povoamento.
- `routes/`: rotas Express separadas por funcionalidade.
- `views/`: telas EJS com componentes Bootstrap.
