const mongoose = require('../db.js');
const Usuario = require('../usuario.js');

const idUsuario = 'ID DO USUARIO';

Usuario.findByIdAndUpdate(idUsuario, { idade: 31 }, { new: true })
  .then(usuario => {
    if (usuario) {
      console.log('Usuário atualizado:', usuario);
    } else {
      console.log('Usuário não encontrado');
    }
  })
  .catch(err => console.error('Erro ao atualizar usuário', err));