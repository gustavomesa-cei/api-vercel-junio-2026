const express = require('express');
const router = express.Router();
const authorization = require('../middlewares/authorization');
const { register, login, getUser } = require('../controllers/user-controllers');

router.post('/register', register);
router.post('/login', login);
router.get('/me', getUser);

module.exports = router;