const Receta = require('../models/Receta');

// Obtener todas las recetas
const obtenerTodas = async (req, res, next) => {
  try {
    const recetas = await Receta.obtenerTodas();
    
    res.json({
      success: true,
      message: 'Recetas obtenidas correctamente',
      data: recetas,
      total: recetas.length,
    });
  } catch (error) {
    next(error);
  }
};

// Obtener receta por ID
const obtenerPorId = async (req, res, next) => {
  try {
    const { id } = req.params;
    const receta = await Receta.obtenerPorId(id);

    if (!receta) {
      return res.status(404).json({
        success: false,
        message: 'Receta no encontrada',
      });
    }

    res.json({
      success: true,
      message: 'Receta obtenida correctamente',
      data: receta,
    });
  } catch (error) {
    next(error);
  }
};

// Crear nueva receta
const crear = async (req, res, next) => {
  try {
    const { nombre, descripcion, imageUrl, tiempo, dificultad, ingredientes, pasos, porciones, calorias } = req.body;

    // Validar campos requeridos
    if (!nombre || !descripcion || !imageUrl || !tiempo || !dificultad) {
      return res.status(400).json({
        success: false,
        message: 'Faltan campos requeridos: nombre, descripcion, imageUrl, tiempo, dificultad',
      });
    }

    const recetaData = {
      nombre,
      descripcion,
      imageUrl,
      tiempo,
      dificultad,
      ingredientes,
      pasos,
      porciones,
      calorias,
    };

    const nuevaReceta = await Receta.crear(recetaData);

    res.status(201).json({
      success: true,
      message: 'Receta creada correctamente',
      data: nuevaReceta,
    });
  } catch (error) {
    next(error);
  }
};

// Actualizar receta
const actualizar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, imageUrl, tiempo, dificultad, ingredientes, pasos, porciones, calorias } = req.body;

    // Verificar que la receta exista
    const recetaExistente = await Receta.obtenerPorId(id);
    if (!recetaExistente) {
      return res.status(404).json({
        success: false,
        message: 'Receta no encontrada',
      });
    }

    const recetaActualizada = {
      ...(nombre && { nombre }),
      ...(descripcion && { descripcion }),
      ...(imageUrl && { imageUrl }),
      ...(tiempo && { tiempo }),
      ...(dificultad && { dificultad }),
      ...(ingredientes && { ingredientes }),
      ...(pasos && { pasos }),
      ...(porciones && { porciones }),
      ...(calorias && { calorias }),
    };

    const receta = await Receta.actualizar(id, recetaActualizada);

    res.json({
      success: true,
      message: 'Receta actualizada correctamente',
      data: receta,
    });
  } catch (error) {
    next(error);
  }
};

// Eliminar receta
const eliminar = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Verificar que la receta exista
    const recetaExistente = await Receta.obtenerPorId(id);
    if (!recetaExistente) {
      return res.status(404).json({
        success: false,
        message: 'Receta no encontrada',
      });
    }

    await Receta.eliminar(id);

    res.json({
      success: true,
      message: 'Receta eliminada correctamente',
    });
  } catch (error) {
    next(error);
  }
};

// Obtener recetas por dificultad
const obtenerPorDificultad = async (req, res, next) => {
  try {
    const { dificultad } = req.params;
    const dificultadesValidas = ['Fácil', 'Medio', 'Difícil'];

    if (!dificultadesValidas.includes(dificultad)) {
      return res.status(400).json({
        success: false,
        message: `Dificultad inválida. Debe ser: ${dificultadesValidas.join(', ')}`,
      });
    }

    const recetas = await Receta.obtenerPorDificultad(dificultad);

    res.json({
      success: true,
      message: `Recetas con dificultad "${dificultad}" obtenidas`,
      data: recetas,
      total: recetas.length,
    });
  } catch (error) {
    next(error);
  }
};

// Buscar recetas
const buscar = async (req, res, next) => {
  try {
    const { q } = req.query;

    if (!q || q.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Debe proporcionar un término de búsqueda',
      });
    }

    const recetas = await Receta.buscar(q.trim());

    res.json({
      success: true,
      message: `Búsqueda completada para "${q}"`,
      data: recetas,
      total: recetas.length,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  obtenerTodas,
  obtenerPorId,
  crear,
  actualizar,
  eliminar,
  obtenerPorDificultad,
  buscar,
};
