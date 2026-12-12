const mongoose = require('mongoose');
const { Op } = require('sequelize');
const { Reserva, Participante, Espaco } = require('../model/modelosRelacionais.js');
const Equipamento = require('../model/modelosNaoRelacionais.js');
const { EMAIL_PARTICIPANTE } = require('./controllerPovoamento.js');
const periodos = ['MANHA', 'TARDE', 'NOITE'];
const statusValidos = ['PENDENTE', 'CONFIRMADA', 'CANCELADA'];

function formatarData(data) {
  if (!data) return '';
  // DATEONLY é uma data civil: não deve sofrer conversão de fuso horário.
  if (typeof data === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(data)) return data.split('-').reverse().join('/');
  return new Date(data).toLocaleDateString('pt-BR');
}

function dataValida(data) {
  if (typeof data !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data)) return false;
  const d = new Date(data + 'T00:00:00Z');
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === data;
}

async function buscarEquipamento(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  const equipamento = await Equipamento.findById(id, 'nome categoria quantidade_disponivel');
  if (!equipamento) return null;
  return {
    _id: equipamento._id.toString(),
    nome: equipamento.nome,
    categoria: equipamento.categoria,
    quantidade_disponivel: equipamento.quantidade_disponivel
  };
}

function naoEncontrado(res) {
  return res.status(404).render('erro', { mensagem: 'Equipamento não encontrado.' });
}

async function renderFormulario(res, equipamento, erro, dados = {}) {
  const espacos = await Espaco.findAll({ order: [['nome', 'ASC']] });
  res.status(erro ? 400 : 200).render('reserva', {
    titulo: 'Realização de Reserva', equipamento, espacos: espacos.map(e => ({ ...e.dataValues, selecionado: String(e.id) === String(dados.espaco_id) })),
    temEspacos: espacos.length > 0, disponivel: equipamento.quantidade_disponivel > 0,
    erro, data_uso: dados.data_uso, quantidade: dados.quantidade || 1,
    periodos: periodos.map(p => ({ valor: p, rotulo: { MANHA: 'Manhã', TARDE: 'Tarde', NOITE: 'Noite' }[p], selecionado: p === dados.periodo }))
  });
}

exports.formulario = async function (req, res, next) {
  try {
    const equipamento = await buscarEquipamento(req.params.id);
    if (!equipamento) return naoEncontrado(res);
    await renderFormulario(res, equipamento);
  } catch (erro) { next(erro); }
};

exports.criar = async function (req, res, next) {
  try {
    const equipamento = await buscarEquipamento(req.params.id);
    if (!equipamento) return naoEncontrado(res);
    const { data_uso, periodo, quantidade, espaco_id } = req.body;
    const q = Number(quantidade);
    if (!dataValida(data_uso) || !periodos.includes(periodo) || typeof quantidade !== 'string' || !Number.isSafeInteger(q) || q < 1 || q > equipamento.quantidade_disponivel) {
      return await renderFormulario(res, equipamento, 'Informe data, período e quantidade válida para a disponibilidade atual.', req.body);
    }
    const idEspaco = Number(espaco_id);
    const espaco = Number.isSafeInteger(idEspaco) && idEspaco > 0 ? await Espaco.findByPk(idEspaco) : null;
    if (!espaco) return await renderFormulario(res, equipamento, 'Selecione um espaço cadastrado.', req.body);
    const participante = await Participante.findOne({ where: { email: EMAIL_PARTICIPANTE } });
    if (!participante) return await renderFormulario(res, equipamento, 'Realize o povoamento inicial para cadastrar o participante.', req.body);
    const reserva = await Reserva.create({ data_uso, periodo, quantidade: q, status: 'PENDENTE', equipamento_mongodb_id: equipamento._id.toString(), participante_id: participante.id, espaco_id: espaco.id });
    res.render('confirmacao', { titulo: 'Reserva Realizada', participante: participante.nome, equipamento: equipamento.nome, espaco: espaco.nome, reserva: { ...reserva.dataValues, data_uso: formatarData(reserva.data_uso) } });
  } catch (erro) { next(erro); }
};

exports.listar = async function (req, res, next) {
  try {
    const reservas = await Reserva.findAll({
      where: { status: { [Op.in]: statusValidos } },
      order: [['criada_em', 'DESC'], ['id', 'DESC']]
    });
    const linhas = [];
    for (const reserva of reservas) {
      const r = reserva.dataValues;
      const participante = await reserva.getParticipante();
      const espaco = await reserva.getEspaco();
      const equipamento = await buscarEquipamento(r.equipamento_mongodb_id);
      linhas.push({
        id: r.id,
        participante: participante.dataValues,
        espaco: espaco.dataValues,
        equipamento: equipamento ? equipamento.nome : 'Equipamento não encontrado',
        criada_em: formatarData(r.criada_em),
        data_uso: formatarData(r.data_uso),
        periodo: r.periodo,
        quantidade: r.quantidade,
        status: r.status,
        atualizada_em: formatarData(r.atualizada_em)
      });
    }
    const espacos = await Espaco.findAll({ order: [['nome', 'ASC']] });
    const contagens = [];
    for (const espaco of espacos) {
      const total = await espaco.countReservas();
      contagens.push({ nome: espaco.dataValues.nome, total });
    }
    res.render('reservas', { titulo: 'Gerenciamento de Reservas', reservas: linhas, contagens });
  } catch (erro) { next(erro); }
};

exports.alterarStatus = async function (req, res, next) {
  try {
    const status = req.body.status;
    if (!statusValidos.includes(status)) return res.status(400).render('erro', { mensagem: 'Status inválido.' });
    const id = Number(req.params.id);
    const reserva = Number.isSafeInteger(id) && id > 0 ? await Reserva.findByPk(id) : null;
    if (!reserva) return res.status(404).render('erro', { mensagem: 'Reserva não encontrada.' });
    await Reserva.update({ status: status }, { where: { id: id } });
    res.redirect('/reservas');
  } catch (erro) { next(erro); }
};
