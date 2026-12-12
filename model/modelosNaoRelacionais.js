const { mongoose } = require('./serverNaoRelacional.js');

const EquipamentoSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  categoria: { type: String, required: true, enum: ['AUDIO', 'VIDEO', 'INFORMATICA'] },
  quantidade_disponivel: { type: Number, required: true, min: 0 },
  detalhes: { type: mongoose.Schema.Types.Mixed }
}, { collection: 'equipamento', timestamps: { createdAt: 'criada_em', updatedAt: 'atualizada_em' } });

EquipamentoSchema.index({ nome: 'text' }, { default_language: 'portuguese' });

const Equipamento = mongoose.model('Equipamento', EquipamentoSchema);

module.exports = Equipamento;
