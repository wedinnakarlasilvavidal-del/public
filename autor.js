const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {

  const formacoes = [
    {
      curso: 'Informática para Internet',
      instituicao: 'IFCE',
      ano: '2026'
    }
  ];

  const experiencias = [
    {
      funcao: 'Estudante',
      empresa: 'IFCE',
      ano: '2026'
    },
    {
      funcao: 'Desenvolvedora iniciante',
      empresa: 'Projetos acadêmicos',
      ano: '2026'
    }
  ];

  res.render('autor', {
    nome: 'SEU NOME',
    formacoes,
    experiencias
  });
});

module.exports = router;