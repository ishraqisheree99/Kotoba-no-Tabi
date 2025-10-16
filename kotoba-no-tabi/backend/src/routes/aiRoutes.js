const express = require('express');
const router = express.Router();
const aiCtrl = require('../controllers/aiController');

router.post('/generate', aiCtrl.generate);

module.exports = router;
