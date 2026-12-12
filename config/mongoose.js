const mongoose = require('mongoose');

async function conectarMongoDB() {
  await mongoose.connect(
    process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/reservas_equipamentos',
  );
  console.log('MongoDB conectado.');
}

module.exports = conectarMongoDB;
