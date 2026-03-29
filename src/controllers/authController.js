const { getAuth } = require('../config/firebase');
const jwt = require('jsonwebtoken');

// Verificar token de Firebase
const verificarToken = async (req, res) => {
  try {
    const { idToken } = req.body;

    if (!idToken) {
      return res.status(400).json({
        success: false,
        message: 'idToken es requerido',
      });
    }

    const auth = getAuth();
    const decodedToken = await auth.verifyIdToken(idToken);

    // Crear token JWT local para sesión
    const sessionToken = jwt.sign(
      {
        uid: decodedToken.uid,
        email: decodedToken.email,
        name: decodedToken.name || '',
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      message: 'Token verificado correctamente',
      sessionToken,
      user: {
        uid: decodedToken.uid,
        email: decodedToken.email,
        name: decodedToken.name || '',
        picture: decodedToken.picture || '',
      },
    });
  } catch (error) {
    console.error('Error verificando token:', error.message);
    res.status(401).json({
      success: false,
      message: 'Token inválido o expirado',
      error: error.message,
    });
  }
};

// Verificar Google Login (token de Google OAuth)
const verificarGoogleLogin = async (req, res) => {
  try {
    const { googleToken } = req.body;

    if (!googleToken) {
      return res.status(400).json({
        success: false,
        message: 'googleToken es requerido',
      });
    }

    const auth = getAuth();
    const decodedToken = await auth.verifyIdToken(googleToken);

    const sessionToken = jwt.sign(
      {
        uid: decodedToken.uid,
        email: decodedToken.email,
        name: decodedToken.name || '',
        provider: 'google',
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      message: 'Google login verificado',
      sessionToken,
      user: {
        uid: decodedToken.uid,
        email: decodedToken.email,
        name: decodedToken.name || '',
        picture: decodedToken.picture || '',
        provider: 'google',
      },
    });
  } catch (error) {
    console.error('Error verificando Google login:', error.message);
    res.status(401).json({
      success: false,
      message: 'Google token inválido',
      error: error.message,
    });
  }
};

// Verificar Facebook Login
const verificarFacebookLogin = async (req, res) => {
  try {
    const { facebookToken } = req.body;

    if (!facebookToken) {
      return res.status(400).json({
        success: false,
        message: 'facebookToken es requerido',
      });
    }

    const auth = getAuth();
    const decodedToken = await auth.verifyIdToken(facebookToken);

    const sessionToken = jwt.sign(
      {
        uid: decodedToken.uid,
        email: decodedToken.email,
        name: decodedToken.name || '',
        provider: 'facebook',
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      message: 'Facebook login verificado',
      sessionToken,
      user: {
        uid: decodedToken.uid,
        email: decodedToken.email,
        name: decodedToken.name || '',
        picture: decodedToken.picture || '',
        provider: 'facebook',
      },
    });
  } catch (error) {
    console.error('Error verificando Facebook login:', error.message);
    res.status(401).json({
      success: false,
      message: 'Facebook token inválido',
      error: error.message,
    });
  }
};

// Logout
const logout = (req, res) => {
  res.json({
    success: true,
    message: 'Sesión cerrada correctamente',
  });
};

module.exports = {
  verificarToken,
  verificarGoogleLogin,
  verificarFacebookLogin,
  logout,
};
