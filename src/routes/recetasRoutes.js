const express = require('express');
const router = express.Router();
const recetasController = require('../controllers/recetasController');
const { verificarAutenticacion } = require('../middleware/authMiddleware');

/**
 * @route   GET /api/recetas
 * @desc    Obtener todas las recetas
 * @access  Public
 */
router.get('/', recetasController.obtenerTodas);

/**
 * @route   GET /api/recetas/:id
 * @desc    Obtener receta por ID
 * @access  Public
 */
router.get('/:id', recetasController.obtenerPorId);

/**
 * @route   GET /api/recetas/dificultad/:dificultad
 * @desc    Obtener recetas por dificultad
 * @access  Public
 * @params  { dificultad: 'Fácil' | 'Medio' | 'Difícil' }
 */
router.get('/dificultad/:dificultad', recetasController.obtenerPorDificultad);

/**
 * @route   GET /api/recetas/buscar?q=termino
 * @desc    Buscar recetas por término
 * @access  Public
 * @query   { q: string }
 */
router.get('/buscar', recetasController.buscar);

/**
 * @route   POST /api/recetas
 * @desc    Crear nueva receta (requiere autenticación)
 * @access  Private
 * @body    { nombre, descripcion, imageUrl, tiempo, dificultad, ingredientes?, pasos?, porciones?, calorias? }
 */
router.post('/', verificarAutenticacion, recetasController.crear);

/**
 * @route   PUT /api/recetas/:id
 * @desc    Actualizar receta (requiere autenticación)
 * @access  Private
 * @params  { id: string }
 */
router.put('/:id', verificarAutenticacion, recetasController.actualizar);

/**
 * @route   DELETE /api/recetas/:id
 * @desc    Eliminar receta (requiere autenticación)
 * @access  Private
 * @params  { id: string }
 */
router.delete('/:id', verificarAutenticacion, recetasController.eliminar);

module.exports = router;
