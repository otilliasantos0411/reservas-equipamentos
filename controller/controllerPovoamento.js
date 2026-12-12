const { Participante, Espaco, Reserva } = require('../model/modelosRelacionais.js');
const Equipamento = require('../model/modelosNaoRelacionais.js');
const EMAIL_PARTICIPANTE = 'ana.martins@example.com';
exports.EMAIL_PARTICIPANTE = EMAIL_PARTICIPANTE;

exports.povoar = async function (req, res, next) {
  try {
    const participantes = [];
    for (const dados of [
      { nome: 'Ana Martins', email: EMAIL_PARTICIPANTE, telefone: '86999990001' },
      { nome: 'Bruno Silva', email: 'bruno.silva@example.com', telefone: '86999990002' },
      { nome: 'Carla Souza', email: 'carla.souza@example.com' }
    ]) { participantes.push(await Participante.create(dados)); }
    const espacos = [];
    for (const dados of [
      { nome: 'Auditório', localizacao: 'Térreo', capacidade_pessoas: 100 },
      { nome: 'Laboratório', localizacao: 'Primeiro andar', capacidade_pessoas: 30 },
      { nome: 'Sala de Reuniões', localizacao: 'Térreo', capacidade_pessoas: 15 }
    ]) { espacos.push(await Espaco.create(dados)); }
    const equipamentos = [];
    for (const dados of [
      { nome: 'Caixa de Som Portátil', categoria: 'AUDIO', quantidade_disponivel: 0, detalhes: { potencia: '100 W', conexao: 'Bluetooth' } },
      { nome: 'Computador Desktop', categoria: 'INFORMATICA', quantidade_disponivel: 3, detalhes: { processador: 'Intel Core i5', memoria: '16 GB', armazenamento: '512 GB SSD' } },
      { nome: 'Câmera de Vídeo', categoria: 'VIDEO', quantidade_disponivel: 4, detalhes: { resolucao: '4K', conexao: 'USB-C' } },
      { nome: 'Mesa de Som', categoria: 'AUDIO', quantidade_disponivel: 3, detalhes: { canais: 8, conexao: 'XLR' } },
      { nome: 'Microfone sem Fio', categoria: 'AUDIO', quantidade_disponivel: 2, detalhes: { tipo: 'Sem fio', frequencia: 'UHF' } },
      { nome: 'Monitor', categoria: 'INFORMATICA', quantidade_disponivel: 6, detalhes: { tela: '24 polegadas', conexao: 'HDMI' } },
      { nome: 'Notebook', categoria: 'INFORMATICA', quantidade_disponivel: 5, detalhes: { memoria: '8 GB', armazenamento: '256 GB SSD' } },
      { nome: 'Projetor Multimídia', categoria: 'VIDEO', quantidade_disponivel: 1, detalhes: { lumens: 3500, resolucao: 'Full HD' } },
      { nome: 'Tela de Projeção', categoria: 'VIDEO', quantidade_disponivel: 0, detalhes: { tamanho: '100 polegadas', tipo: 'Retrátil' } },
      { nome: 'Teclado', categoria: 'INFORMATICA', quantidade_disponivel: 2, detalhes: { layout: 'ABNT2', conexao: 'USB' } }
    ]) { equipamentos.push(await Equipamento.create(dados)); }
    // IDs obtidos dos registros efetivamente criados.
    const pessoa = email => participantes.find(p => p.email === email).id;
    const sala = nome => espacos.find(e => e.nome === nome).id;
    const equipamento = nome => equipamentos.find(e => e.nome === nome)._id.toString();
    for (const dados of [
        { data_uso: '2026-12-10', periodo: 'MANHA', quantidade: 1, status: 'PENDENTE', participante_id: pessoa(EMAIL_PARTICIPANTE), espaco_id: sala('Auditório'), equipamento_mongodb_id: equipamento('Microfone sem Fio') },
        { data_uso: '2026-12-11', periodo: 'TARDE', quantidade: 1, status: 'CONFIRMADA', participante_id: pessoa('bruno.silva@example.com'), espaco_id: sala('Sala de Reuniões'), equipamento_mongodb_id: equipamento('Mesa de Som') },
        { data_uso: '2026-12-12', periodo: 'NOITE', quantidade: 1, status: 'CANCELADA', participante_id: pessoa('carla.souza@example.com'), espaco_id: sala('Laboratório'), equipamento_mongodb_id: equipamento('Projetor Multimídia') }
    ]) { await Reserva.create(dados); }
    res.redirect('/');
  } catch (erro) { next(erro); }
};
