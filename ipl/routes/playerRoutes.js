const express = require('express');
const router = express.Router();
const playerController = require('../controllers/playerController');

// Player CRUD routes
router.get('/', playerController.getAllPlayers);
router.post('/', playerController.createPlayer);

router.get('/:id', playerController.getSinglePlayer);
router.put('/:id', playerController.updatePlayer);
router.delete('/:id', playerController.deletePlayer);

module.exports = router;
