# Projeto CRUD com Node.js, Express e Mongoose

## Sobre o Projeto

Este projeto foi desenvolvido para a disciplina de **Programação para Web** com o objetivo de demonstrar a utilização do **ORM Mongoose** para integração entre aplicações Node.js e o banco de dados **MongoDB**.

A aplicação implementa operações completas de **CRUD (Create, Read, Update e Delete)** utilizando:

- Node.js
- Express
- MongoDB
- Mongoose (Object Data Modeling - ODM)

O projeto apresenta duas abordagens:

- Scripts individuais para operações CRUD.
- API REST utilizando Express.

---

## Tecnologias Utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- JavaScript (ES6+)

---


## Configuração do Banco de Dados

O arquivo `db.js` é responsável pela conexão com o MongoDB utilizando o Mongoose:

```js
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/mongoose', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Conectado ao MongoDB!'))
  .catch(err => console.error('Erro ao conectar ao MongoDB', err));

module.exports = mongoose;
```

Ao executar o projeto, será realizada a conexão com o banco local.

---

## Modelagem com Mongoose (Schema)

O modelo `Usuario` foi definido utilizando Schema do Mongoose:

```js
const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  senha: { type: String, required: true, minlength: 6 }, 
  idade: { type: Number, min: 0, max: 120 }, 
  dataDeCriacao: { type: Date, default: Date.now }
});

const Usuario = mongoose.model('Usuario', usuarioSchema);

module.exports = Usuario;
```

### Validações implementadas:

- Campos obrigatórios (`required`)
- Email único (`unique`)
- Tamanho mínimo da senha
- Limite mínimo e máximo para idade
- Data automática de criação

---

## Operações CRUD com Scripts

Na pasta `crud` estão exemplos de operações diretas usando Mongoose.

### ✅ Insert (Create)

Arquivo: `insert.js`

```js
const mongoose = require('../db.js'); 
const Usuario = require('../usuario.js'); 

const novoUsuario = new Usuario({
  nome: '------',
  email: '----------',
  senha: '-------',
  idade: --
});

novoUsuario.save()
  .then(() => console.log('Usuário criado com sucesso!'))
  .catch(err => console.error('Erro ao criar usuário', err));
```

---

### Read (Busca)

Arquivo: `read.js`

```js
const mongoose = require('../db.js'); 
const Usuario = require('../usuario.js');

Usuario.findOne({ email: '------' })
  .then(usuario => {
    if (usuario) {
      console.log('Usuário encontrado:', usuario);
    } else {
      console.log('Usuário não encontrado');
    }
  })
  .catch(err => console.error('Erro ao buscar usuário', err));
```

---

### Update

Arquivo: `update.js`

```js
const mongoose = require('../db.js');
const Usuario = require('../usuario.js');

const idUsuario = 'ID DO USUARIO';

Usuario.findByIdAndUpdate(idUsuario, { idade: -- }, { new: true })
  .then(usuario => {
    if (usuario) {
      console.log('Usuário atualizado:', usuario);
    } else {
      console.log('Usuário não encontrado');
    }
  })
  .catch(err => console.error('Erro ao atualizar usuário', err));
```

---

### Delete

Arquivo: `delete.js`

```js
const mongoose = require('../db.js');
const Usuario = require('../usuario.js');

const idUsuario = 'ID DO USUÁRIO A SER DELETADO';

Usuario.findByIdAndDelete(idUsuario)
  .then(() => console.log('Usuário deletado com sucesso!'))
  .catch(err => console.error('Erro ao deletar usuário', err));
```

---

## API REST com Express

O arquivo `index.js` implementa uma API REST para manipulação dos usuários.

```js
const express = require('express');
const mongoose = require('./db.js');
const Usuario = require('./usuario.js');

const app = express();
app.use(express.json());

// CREATE
app.post('/usuarios', async (req, res) => {
  try {
    const usuario = new Usuario(req.body);
    await usuario.save();
    res.status(201).json(usuario);
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
});

// READ
app.get('/usuarios', async (req, res) => {
  const usuarios = await Usuario.find();
  res.json(usuarios);
});

// UPDATE
app.put('/usuarios/:id', async (req, res) => {
  try {
    const usuario = await Usuario.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!usuario) return res.status(404).json({ erro: 'Usuário não encontrado' });
    res.json(usuario);
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
});

// DELETE
app.delete('/usuarios/:id', async (req, res) => {
  try {
    await Usuario.findByIdAndDelete(req.params.id);
    res.json({ mensagem: 'Usuário deletado com sucesso!' });
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
```

---

## Executando o Projeto

Instale as dependências:

```
npm install express mongoose
```

Execute o servidor:

```
node index.js
```

Servidor disponível em:

```
http://localhost:3000
```

---

## Rotas Disponíveis

### Criar Usuário

```
POST /usuarios
```

Body JSON:

```
{
  "nome": "-------",
  "email": "-----------",
  "senha": "--------",
  "idade": --
}
```

---

### Listar Usuários

```
GET /usuarios
```

---

### Atualizar Usuário

```
PUT /usuarios/:id
```

---

### 🗑️ Deletar Usuário

```
DELETE /usuarios/:id
```

---

## Objetivos Acadêmicos

- Compreender o funcionamento do ORM Mongoose
- Criar Schemas e Models
- Aplicar validações de dados
- Executar operações CRUD no MongoDB
- Desenvolver API REST com Express
- Integrar backend Node.js com banco NoSQL

---

## Conceitos Demonstrados

- ODM (Object Data Modeling)
- Schemas e Models
- Promises e Async/Await
- Rotas RESTful
- Integração Express + MongoDB
- Validação de dados com Mongoose

---

Projeto desenvolvido para fins acadêmicos na disciplina de **Programação para Web**.
