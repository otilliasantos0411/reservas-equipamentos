const mongoose = require('mongoose');

function conectarMongoDB() {
    return mongoose.connect('mongodb://127.0.0.1:27017/reservas_equipamentos');
}

module.exports = { mongoose, conectarMongoDB };
