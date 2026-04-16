const express = require('express');
const { getMessages, sendMessage, editMessage } = require('../controllers/messageController');
const protectRoute = require('../middleware/protectRoute');

const router = express.Router();

router.get('/:id', protectRoute, getMessages);
router.post('/send/:id', protectRoute, sendMessage);
router.put('/edit/:id', protectRoute, editMessage);

module.exports = router;
