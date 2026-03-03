const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let students = [];
let idCounter = 1;

app.get('/students', (req, res) => res.json(students));

app.get('/students/:id', (req, res) => {
  const s = students.find(x => x.id === Number(req.params.id));
  if (!s) return res.status(404).json({ message: 'Not found' });
  res.json(s);
});

app.post('/students', (req, res) => {
  const { name, email, age } = req.body;
  if (!name || !email) return res.status(400).json({ message: 'name & email required' });

  const student = { id: idCounter++, name, email, age: Number(age) || 0 };
  students.push(student);
  res.status(201).json(student);
});

app.put('/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = students.findIndex(x => x.id === id);
  if (idx === -1) return res.status(404).json({ message: 'Not found' });

  students[idx] = { ...students[idx], ...req.body, id };
  res.json(students[idx]);
});

app.delete('/students/:id', (req, res) => {
  const id = Number(req.params.id);
  students = students.filter(x => x.id !== id);
  res.status(204).send();
});

app.listen(3000, () => console.log('✅ API running: http://localhost:3000/students'));