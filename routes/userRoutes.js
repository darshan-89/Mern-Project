const express = require('express');
const { loginController, registerController, authCtrl } = require('../controllers/userCtrl');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/register', registerController);
router.post('/login', loginController);
router.get('/getUserData', authMiddleware, authCtrl);

module.exports = router;
