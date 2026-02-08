const mongoose = require('../db.js');
const Usuario = require('../usuario.js');

const idUsuario = 'ID DO USUÁRIO A SER DELETADO';

Usuario.findByIdAndDelete(idUsuario)
  .then(() => console.log('Usuário deletado com sucesso!'))
  .catch(err => console.error('Erro ao deletar usuário', err));