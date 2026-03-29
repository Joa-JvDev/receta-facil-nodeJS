const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

/**
 * @route   POST /api/auth/verify
 * @desc    Verificar token de Firebase
 * @access  Public
 * @body    { idToken: string }
 */
router.post('/verify', authController.verificarToken);

/**
 * @route   POST /api/auth/google
 * @desc    Verificar login con Google
 * @access  Public
 * @body    { googleToken: string }
 */
router.post('/google', authController.verificarGoogleLogin);

/**
 * @route   POST /api/auth/facebook
 * @desc    Verificar login con Facebook
 * @access  Public
 * @body    { facebookToken: string }
 */
router.post('/facebook', authController.verificarFacebookLogin);

/**
 * @route   POST /api/auth/logout
 * @desc    Cerrar sesión
 * @access  Public
 */
router.post('/logout', authController.logout);

module.exports = router;
