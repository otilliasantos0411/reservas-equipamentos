const mongoose = require('mongoose');
const Equipamento = require('../model/modelosNaoRelacionais.js');
const campos = 'nome categoria quantidade_disponivel';

async function buscarEquipamento(id, selecao) {
  if (!mongoose.isValidObjectId(id)) return null;
  const equipamento = await Equipamento.findById(id, selecao);
  if (!equipamento) return null;
  return {
    _id: equipamento._id.toString(),
    nome: equipamento.nome,
    categoria: equipamento.categoria,
    quantidade_disponivel: equipamento.quantidade_disponivel,
    detalhes: equipamento.detalhes
  };
}

function naoEncontrado(res) {
  return res.status(404).render('erro', { titulo: 'Equipamento não encontrado', mensagem: 'O equipamento informado não existe.' });
}

exports.detalhar = async function (req, res, next) {
  try {
    const equipamento = await buscarEquipamento(req.params.id);
    if (!equipamento) return naoEncontrado(res);
    const detalhes = Object.entries(equipamento.detalhes || {}).map(([chave, valor]) => ({ chave, valor: typeof valor === 'object' ? JSON.stringify(valor) : String(valor) }));
    res.render('detalhes', { equipamento, detalhes, titulo: 'Detalhes do Equipamento' });
  } catch (erro) { next(erro); }
};

exports.formQuantidade = async function (req, res, next) {
  try {
    const equipamento = await buscarEquipamento(req.params.id, campos);
    if (!equipamento) return naoEncontrado(res);
    res.render('quantidade', { equipamento, titulo: 'Alteração de Quantidade Disponível' });
  } catch (erro) { next(erro); }
};

exports.alterarQuantidade = async function (req, res, next) {
  try {
    const equipamento = await buscarEquipamento(req.params.id, campos);
    if (!equipamento) return naoEncontrado(res);
    const valor = req.body.quantidade_disponivel;
    const quantidade = Number(valor);
    if (typeof valor !== 'string' || valor.trim() === '' || !Number.isSafeInteger(quantidade) || quantidade < 0) {
      return res.status(400).render('quantidade', { equipamento, erro: 'Informe uma quantidade inteira maior ou igual a zero.' });
    }
    await Equipamento.updateOne({ _id: equipamento._id }, { quantidade_disponivel: quantidade }, { runValidators: true });
    res.redirect('/equipamentos/' + equipamento._id);
  } catch (erro) { next(erro); }
};

