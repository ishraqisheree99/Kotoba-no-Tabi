const express = require('express');
const router = express.Router();
const userCtrl = require('../controllers/userController');

router.get('/:id', userCtrl.getProfile);
router.get('/', userCtrl.getProfile); // current user if no id

module.exports = router;
