const express = require('express');
const router = express.Router();
const questCtrl = require('../controllers/questController');

router.get('/', questCtrl.list);
router.get('/:id', questCtrl.get);

module.exports = router;
