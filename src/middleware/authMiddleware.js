const jwt = require('jsonwebtoken');

const verificarAutenticacion = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'No autorizado. Token no proporcionado',
      });
    }

    const token = authHeader.substring(7); // Remover "Bearer "

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expirado',
      });
    }

    res.status(401).json({
      success: false,
      message: 'Token inválido',
      error: error.message,
    });
  }
};

module.exports = {
  verificarAutenticacion,
};
