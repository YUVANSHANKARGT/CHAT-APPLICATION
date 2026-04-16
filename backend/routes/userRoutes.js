const express = require('express');
const protectRoute = require('../middleware/protectRoute');
const { getUsersForSidebar, updateProfile } = require('../controllers/userController');

const router = express.Router();

router.get('/', protectRoute, getUsersForSidebar);
router.put('/profile', protectRoute, updateProfile);

module.exports = router;
