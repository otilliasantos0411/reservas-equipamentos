
# Centro de Atividades — Reservas de Equipamentos

## Avaliação Prática 02 — Banco de Dados

- Curso: Pós-graduação em Desenvolvimento Fullstack
- Disciplina: Desenvolvimento Backend I
- Professor: Rossini Pena Abrantes
- Aluna: Otília de Sousa Santos

## Descrição

Aplicação web para gerenciamento de reservas de equipamentos de um Centro de Atividades, utilizando bancos de dados relacionais e não relacionais.

O projeto foi desenvolvido com base nos conteúdos das aulas 5.1, 5.2, 5.3 e 5.4 da disciplina.

## Tecnologias utilizadas

- Node.js
- Express
- Handlebars
- Bootstrap (instalação local)
- MySQL
- Sequelize
- MongoDB
- Mongoose

## Funcionalidades

- Povoamento inicial dos bancos de dados.
- Listagem e pesquisa de equipamentos.
- Consulta dos detalhes dos equipamentos.
- Alteração da quantidade disponível.
- Realização e confirmação de reservas.
- Gerenciamento dos status das reservas.
- Contagem de reservas por espaço.
- Dashboard de equipamentos.

## Modelagem dos dados

### Banco relacional — MySQL

- Participante
- Espaco
- Reserva

Os modelos Participante e Espaco possuem relacionamentos 1:N com Reserva.

### Banco não relacional — MongoDB

- Equipamento

Os detalhes dos equipamentos são armazenados em um campo do tipo Mixed, permitindo diferentes estruturas de dados.

A integração entre os bancos ocorre por meio do campo equipamento_mongodb_id, armazenado no modelo Reserva.

## Estrutura do projeto

    model/       - Conexões e modelos de dados
    controller/  - Processamento e regras de negócio
    routes/      - Rotas da aplicação
    views/       - Templates Handlebars
    sql/         - Script de configuração do MySQL
    app.js       - Inicialização da aplicação

## Configuração dos bancos de dados

### MySQL

- Schema: reservas_equipamentos
- Usuário: fullstack
- Senha: senha_fullstack
- Porta: 3306

Execute o arquivo sql/criar_banco.sql utilizando uma conta administrativa do MySQL.

As tabelas são criadas automaticamente pelo Sequelize.

### MongoDB

- Banco: reservas_equipamentos
- Porta: 27017
- Conexão: mongodb://127.0.0.1:27017/reservas_equipamentos

## Instalação e execução

Pré-requisitos:

- Node.js e NPM (testado com Node.js 24.15.0).
- MySQL Server em execução.
- MongoDB Server em execução.

Instalar as dependências:

    npm install

Executar a aplicação:

    npm start

No Windows, também é possível utilizar npm.cmd install e npm.cmd start.

Acessar no navegador:

    http://localhost:3000

## Povoamento inicial

Com os bancos inicialmente vazios, acessar a opção Povoamento inicial no menu da aplicação.

Serão cadastrados:

- 3 participantes;
- 3 espaços;
- 10 equipamentos;
- 3 reservas.

O povoamento deve ser executado apenas uma vez.

## Regras de negócio

- As reservas são inicialmente cadastradas com status PENDENTE.
- Os status permitidos são PENDENTE, CONFIRMADA e CANCELADA.
- Equipamentos indisponíveis não podem ser reservados.
- Criar ou alterar o status de uma reserva não modifica a quantidade disponível do equipamento.
- O participante é localizado por e-mail, simulando um usuário autenticado.

## Segurança e finalidade

Projeto desenvolvido para fins acadêmicos e execução em ambiente local.

As dependências foram revisadas com npm audit. Permanecem alertas de segurança em dependências, cuja resolução requer avaliação de compatibilidade.

A aplicação não é destinada ao uso em produção.

## Autora

Otília de Sousa Santos
