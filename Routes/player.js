const express = require('express');
const router = express.Router();
const { Player } = require('../models');

router.post('/players', (req, res) => {
  Player.create(req.body)
    .then(player => res.status(201).json(player))
    .catch(err => res.status(400).json({ error: err.message }));
});

router.get('/players/:id', (req, res) => {
  Player.findByPk(req.params.id)
    .then(player => {
      if (!player) return res.status(404).json({ error: 'Player not found' });
      res.json(player);
    })
    .catch(err => res.status(500).json({ error: err.message }));
});

module.exports = router;

