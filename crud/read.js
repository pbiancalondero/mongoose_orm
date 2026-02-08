const mongoose = require('../db.js'); 
const Usuario = require('../usuario.js');

Usuario.findOne({ email: 'joao@example.com' })
  .then(usuario => {
    if (usuario) {
      console.log('Usuário encontrado:', usuario);
    } else {
      console.log('Usuário não encontrado');
    }
  })
  .catch(err => console.error('Erro ao buscar usuário', err));