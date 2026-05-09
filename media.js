const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {

  const nome = req.body.nome;

  const nota1 = Number(req.body.nota1);
  const nota2 = Number(req.body.nota2);
  const nota3 = Number(req.body.nota3);

  const media = (nota1 + nota2 + nota3) / 3;

  let situacao = '';

  if (media >= 7) {
    situacao = 'Aprovado';
  } else {
    situacao = 'Reprovado';
  }

  const conta = (${nota1} + ${nota2} + ${nota3}) / 3;

  res.render('resultado', {
    nome,
    nota1,
    nota2,
    nota3,
    media,
    situacao,
    conta
  });
});

module.exports = router;