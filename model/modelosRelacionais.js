const { DataTypes, Model } = require('sequelize');
const sequelize = require('./serverRelacional.js');

class Participante extends Model { }

Participante.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
  nome: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
  telefone: { type: DataTypes.STRING, allowNull: true }
}, {
    sequelize,
    freezeTableName: true,
    createdAt: 'criada_em',
    updatedAt: 'atualizada_em'
});

class Espaco extends Model { }

Espaco.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
  nome: { type: DataTypes.STRING, allowNull: false },
  localizacao: { type: DataTypes.STRING, allowNull: false },
  capacidade_pessoas: { type: DataTypes.INTEGER, allowNull: false }
}, {
    sequelize,
    freezeTableName: true,
    createdAt: 'criada_em',
    updatedAt: 'atualizada_em'
});

class Reserva extends Model { }

Reserva.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
  data_uso: { type: DataTypes.DATEONLY, allowNull: false },
  periodo: { type: DataTypes.STRING, allowNull: false, validate: { isIn: [['MANHA', 'TARDE', 'NOITE']] } },
  quantidade: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1 } },
  status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'PENDENTE', validate: { isIn: [['PENDENTE', 'CONFIRMADA', 'CANCELADA']] } },
  equipamento_mongodb_id: { type: DataTypes.STRING, allowNull: false },
}, {
    sequelize,
    freezeTableName: true,
    createdAt: 'criada_em',
    updatedAt: 'atualizada_em'
});

// Relacionamentos definidos após os modelos, nos dois sentidos.
Participante.hasMany(Reserva, {
    as: 'reservas',
    foreignKey: { name: 'participante_id', allowNull: false }
});
Reserva.belongsTo(Participante, {
    foreignKey: { name: 'participante_id', allowNull: false }
});

Espaco.hasMany(Reserva, {
    as: 'reservas',
    foreignKey: { name: 'espaco_id', allowNull: false }
});
Reserva.belongsTo(Espaco, {
    foreignKey: { name: 'espaco_id', allowNull: false }
});

module.exports = { Participante, Espaco, Reserva };
