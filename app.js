const express = require('express');
const path = require('path');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');

const indexRoute = require('./routes/index');
const mediaRoute = require('./routes/media');
const autorRoute = require('./routes/autor');

app.use('/', indexRoute);
app.use('/media', mediaRoute);
app.use('/autor', autorRoute);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(Servidor rodando em http://localhost:${PORT});
});