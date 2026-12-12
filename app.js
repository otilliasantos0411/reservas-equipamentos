const express = require('express');
const path = require('path');
const sequelize = require('./model/serverRelacional.js');
require('./model/modelosRelacionais.js');
const { conectarMongoDB } = require('./model/serverNaoRelacional.js');
const Equipamento = require('./model/modelosNaoRelacionais.js');

const app = express();
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');
app.use(express.urlencoded({ extended: false }));
// Bootstrap instalado via npm: servido localmente, sem CDN.
app.use('/bootstrap', express.static(path.join(__dirname, 'node_modules', 'bootstrap', 'dist')));
app.use('/', require('./routes/rotasIndex.js'));
app.use('/equipamentos', require('./routes/rotasEquipamento.js'));
app.use('/reservas', require('./routes/rotasReserva.js'));
app.use((req, res) => res.status(404).render('erro', { mensagem: 'Página não encontrada.' }));
app.use((erro, req, res, next) => {
  console.error(erro);
  if (res.headersSent) return next(erro);
  res.status(500).render('erro', { mensagem: 'Não foi possível concluir a operação. Consulte o terminal para mais informações.' });
});

async function iniciar() {
  await sequelize.authenticate();
  await sequelize.sync();
  await conectarMongoDB();
  await Equipamento.init(); // Aguarda a criação do índice de texto antes de atender pesquisas.
  const porta = process.env.PORT || 3000;
  app.listen(porta, () => console.log('Centro de Atividades: http://localhost:' + porta));
}

if (require.main === module) {
  iniciar().catch(erro => { console.error('Falha ao iniciar:', erro); process.exit(1); });
}
module.exports = app;
