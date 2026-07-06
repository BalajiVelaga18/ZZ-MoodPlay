
const {Router} = require('express');
const AuthController = require('../controllers/auth.controller');   

const authMiddleware = require('../middlewares/auth.middleware');

const router = Router();

router.post('/register',AuthController.registerUser);

router.post('/login',AuthController.loginUser);

router.get("/get-me",authMiddleware.authUser,AuthController.getMe);

router.post("/logout",AuthController.logoutUser);

module.exports = router;