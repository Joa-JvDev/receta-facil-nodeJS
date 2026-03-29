require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initializeFirebase } = require('./config/firebase');
const authRoutes = require('./routes/authRoutes');
const recetasRoutes = require('./routes/recetasRoutes');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Inicializar Firebase
initializeFirebase();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/recetas', recetasRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'RecetaFácil API is running' });
});

// Middleware de manejo de errores (debe ser el último)
app.use(errorHandler);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 RecetaFácil API corriendo en http://localhost:${PORT}`);
  console.log('📚 Documentación disponible en /api/docs');
});

module.exports = app;
