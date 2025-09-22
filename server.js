const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(bodyParser.json());

// Sample unique data: superheroes
let heroes = [
  { id: 1, name: 'Photon Girl', power: 'Light Manipulation', universe: 'Neo Earth' },
  { id: 2, name: 'Aqua Blade', power: 'Water Mastery', universe: 'Neo Earth' },
  { id: 3, name: 'Thunder Hawk', power: 'Electric Flight', universe: 'Neo Earth' }
];

// GET all heroes
app.get('/heroes', (req, res) => {
  res.json(heroes);
});

// GET hero by ID
app.get('/heroes/:id', (req, res) => {
  const hero = heroes.find(h => h.id === parseInt(req.params.id));
  if (!hero) return res.status(404).send('Hero not found');
  res.json(hero);
});

// POST new hero
app.post('/heroes', (req, res) => {
  const newHero = {
    id: heroes.length + 1,
    name: req.body.name,
    power: req.body.power,
    universe: req.body.universe
  };
  heroes.push(newHero);
  res.status(201).json(newHero);
});

// PUT to update a hero
app.put('/heroes/:id', (req, res) => {
  const hero = heroes.find(h => h.id === parseInt(req.params.id));
  if (!hero) return res.status(404).send('Hero not found');

  hero.name = req.body.name !== undefined ? req.body.name : hero.name;
  hero.power = req.body.power !== undefined ? req.body.power : hero.power;
  hero.universe = req.body.universe !== undefined ? req.body.universe : hero.universe;

  res.json(hero);
});

// DELETE a hero
app.delete('/heroes/:id', (req, res) => {
  const index = heroes.findIndex(h => h.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).send('Hero not found');

  const deletedHero = heroes.splice(index, 1);
  res.json(deletedHero[0]);
});

// Start server
app.listen(port, () => {
  console.log(`Unique API running on port ${port}`);
});
