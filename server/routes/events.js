const express = require('express');
const eventsController = require('../controllers/events');

const router = express.Router();

router.get('/', eventsController.getEvents);
router.post('/', eventsController.createEvent);

module.exports = router;
