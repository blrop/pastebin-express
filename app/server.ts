import express from 'express';
import { engine } from 'express-handlebars';
import bodyParser from 'body-parser';
import { DB_PATH, PASTES_URL, PORT } from './constants.ts';
import { Db } from './db.ts';

const db = new Db(DB_PATH);

const app = express();

app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './views');

app.use(express.static('public'));

app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index');
});

app.get(`${PASTES_URL}/:id`, (req, res) => {
  const pasteId = +req.params.id;
  const paste = db.getPaste(pasteId);

  if (!paste) {
    res.status(404).render('404');
    return;
  }

  res.render('paste', { content: paste.text });
});

app.post(PASTES_URL, (req, res) => {
  if (!req.body.content) {
    res.status(400).send('Bad request');
    return;
  }

  const newPasteId = db.insertPaste(req.body.content);

  res.redirect(301, `${PASTES_URL}/${newPasteId}`);
});

app.use(function(req, res) {
  res.status(404).render('404');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
