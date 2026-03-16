import express from 'express';
import { engine } from 'express-handlebars';
import bodyParser from 'body-parser';

const PASTES_URL = '/pastes';

let n = 0;
let pastes: string[] = [];

const app = express();

app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './views');

app.use(express.static('public'));

app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index', {
    num: n,
  });
  n++;
});

app.get(`${PASTES_URL}/:id`, (req, res) => {
  const pasteId = +req.params.id;
  if (!pastes[pasteId]) {
    res.status(404).render('404');
    return;
  }

  res.render('paste', { content: pastes[pasteId] });
});

app.post(PASTES_URL, (req, res) => {
  if (!req.body.content) {
    res.status(400).send('Bad request');
    return;
  }

  pastes.push(req.body.content);
  const newPasteId = pastes.length - 1;
  res.redirect(301, `${PASTES_URL}/${newPasteId}`);
});

app.use(function(req, res) {
  res.status(404).render('404');
});

app.listen(3000, () => {
  console.log('Server running');
});
