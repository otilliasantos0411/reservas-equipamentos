const Equipamento = require('../model/modelosNaoRelacionais.js');
const controllerPovoamento = require('./controllerPovoamento.js');
// Projeção e opções de consulta conforme a aula 5.4.
const campos = { _id: 1, nome: 1, categoria: 1, quantidade_disponivel: 1 };

exports.get_tela_principal = async function (req, res, next) {
  try {
    const equipamentos = await Equipamento.find(
      {},
      campos,
      { sort: { nome: 1 }, limit: 6 }
    );
    res.render('index', { equipamentos: equipamentos.map(equipamento => ({
      _id: equipamento._id.toString(),
      nome: equipamento.nome,
      categoria: equipamento.categoria,
      quantidade_disponivel: equipamento.quantidade_disponivel
    })) });
  } catch (erro) { next(erro); }
};

exports.pesquisa = async function (req, res, next) {
  try {
    const termo = typeof req.query.nome === 'string' ? req.query.nome.trim() : '';
    if (!termo) return res.redirect('/');
    const equipamentos = await Equipamento.find(
      { $text: { $search: termo } },
      campos,
      { sort: { nome: 1 }, limit: 6 }
    );
    res.render('index', { equipamentos: equipamentos.map(equipamento => ({
      _id: equipamento._id.toString(),
      nome: equipamento.nome,
      categoria: equipamento.categoria,
      quantidade_disponivel: equipamento.quantidade_disponivel
    })), termo, titulo: 'Resultados para ' + termo });
  } catch (erro) { next(erro); }
};

exports.dashboard = async function (req, res, next) {
  try {
    const total = await Equipamento.countDocuments({});
    const indisponiveis = await Equipamento.countDocuments({ quantidade_disponivel: 0 });
    const baixa = await Equipamento.countDocuments({ quantidade_disponivel: { $gt: 0, $lt: 3 } });
    const alta = await Equipamento.countDocuments({ quantidade_disponivel: { $gte: 3 } });
    const audio = await Equipamento.countDocuments({ categoria: 'AUDIO' });
    const video = await Equipamento.countDocuments({ categoria: 'VIDEO' });
    const informatica = await Equipamento.countDocuments({ categoria: 'INFORMATICA' });
    res.render('dashboard', { total, indisponiveis, baixa, alta, audio, video, informatica, titulo: 'Dashboard de Equipamentos' });
  } catch (erro) { next(erro); }
};

exports.povoamento = controllerPovoamento.povoar;
