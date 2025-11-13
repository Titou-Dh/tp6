const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let tasks = [
  { id: 1, title: 'Apprendre Express.js', completed: false },
  { id: 2, title: 'Créer une API REST', completed: false }
];

const DEVELOPER_NAME = 'Abderrahim Dhehibi';

app.get('/', (req, res) => {
  res.render('index', { developerName: DEVELOPER_NAME });
});

app.get('/tasks', (req, res) => {
  res.render('tasks', { tasks: tasks, totalTasks: tasks.length });
});

app.get('/about', (req, res) => {
  res.render('about', { developerName: DEVELOPER_NAME });
});

app.get('/contact', (req, res) => {
  res.render('contact', { developerName: DEVELOPER_NAME });
});

app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
  if (!req.body.title || req.body.title.trim() === '') {
    return res.status(400).json({ 
      error: 'Le titre est obligatoire' 
    });
  }

  const newTask = {
    id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
    title: req.body.title.trim(),
    completed: false
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.get('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) {
    return res.status(404).json({ error: 'Tâche non trouvée' });
  }
  res.json(task);
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});

