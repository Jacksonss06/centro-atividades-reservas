require('dotenv').config();

const path = require('path');
const express = require('express');
const sequelize = require('./config/sequelize');
const conectarMongoDB = require('./config/mongoose');
require('./models');

const equipamentoRoutes = require('./routes/equipamentoRoutes');
const reservaRoutes = require('./routes/reservaRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const povoamentoRoutes = require('./routes/povoamentoRoutes');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/bootstrap', express.static(path.join(__dirname, 'node_modules/bootstrap/dist')));

app.use('/', equipamentoRoutes);
app.use('/reservas', reservaRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/povoamento', povoamentoRoutes);

app.use((req, res) => res.status(404).render('erro', {
  titulo: 'Página não encontrada',
  mensagem: 'A página solicitada não existe.',
}));

app.use((erro, req, res, next) => {
  console.error(erro);
  res.status(500).render('erro', {
    titulo: 'Erro na aplicação',
    mensagem: erro.message || 'Não foi possível concluir a operação.',
  });
});

async function iniciar() {
  await sequelize.authenticate();
  await sequelize.sync();
  console.log('Banco relacional conectado.');
  await conectarMongoDB();

  const porta = Number(process.env.PORT) || 3000;
  app.listen(porta, () => console.log(`Aplicação em http://localhost:${porta}`));
}

iniciar().catch((erro) => {
  console.error('Falha ao iniciar:', erro);
  process.exit(1);
});
