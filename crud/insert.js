const mongoose = require('../db.js'); 
const Usuario = require('../usuario.js'); 

const novoUsuario = new Usuario({
  nome: 'João Silva',
  email: 'joao@example.com',
  senha: 'senha123',
  idade: 30
});

novoUsuario.save()
  .then(() => console.log('Usuário criado com sucesso!'))
  .catch(err => console.error('Erro ao criar usuário', err));
  