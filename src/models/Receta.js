const { getFirestore } = require('../config/firebase');

class Receta {
  constructor(data) {
    this.nombre = data.nombre;
    this.descripcion = data.descripcion;
    this.imageUrl = data.imageUrl;
    this.tiempo = data.tiempo;
    this.dificultad = data.dificultad;
    this.ingredientes = data.ingredientes || [];
    this.pasos = data.pasos || [];
    this.porciones = data.porciones || '';
    this.calorias = data.calorias || null;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  static async crear(recetaData) {
    const db = getFirestore();
    const receta = new Receta(recetaData);
    
    try {
      const docRef = await db.collection('recetas').add({
        ...receta,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      });
      
      return {
        id: docRef.id,
        ...receta,
      };
    } catch (error) {
      throw new Error(`Error al crear receta: ${error.message}`);
    }
  }

  static async obtenerTodas() {
    const db = getFirestore();
    
    try {
      const snapshot = await db.collection('recetas').orderBy('createdAt', 'desc').get();
      const recetas = [];
      
      snapshot.forEach(doc => {
        recetas.push({
          id: doc.id,
          ...doc.data(),
        });
      });
      
      return recetas;
    } catch (error) {
      throw new Error(`Error al obtener recetas: ${error.message}`);
    }
  }

  static async obtenerPorId(id) {
    const db = getFirestore();
    
    try {
      const doc = await db.collection('recetas').doc(id).get();
      
      if (!doc.exists) {
        return null;
      }
      
      return {
        id: doc.id,
        ...doc.data(),
      };
    } catch (error) {
      throw new Error(`Error al obtener receta: ${error.message}`);
    }
  }

  static async actualizar(id, recetaData) {
    const db = getFirestore();
    
    try {
      await db.collection('recetas').doc(id).update({
        ...recetaData,
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      });
      
      return await this.obtenerPorId(id);
    } catch (error) {
      throw new Error(`Error al actualizar receta: ${error.message}`);
    }
  }

  static async eliminar(id) {
    const db = getFirestore();
    
    try {
      await db.collection('recetas').doc(id).delete();
      return true;
    } catch (error) {
      throw new Error(`Error al eliminar receta: ${error.message}`);
    }
  }

  static async obtenerPorDificultad(dificultad) {
    const db = getFirestore();
    
    try {
      const snapshot = await db
        .collection('recetas')
        .where('dificultad', '==', dificultad)
        .orderBy('createdAt', 'desc')
        .get();
      
      const recetas = [];
      snapshot.forEach(doc => {
        recetas.push({
          id: doc.id,
          ...doc.data(),
        });
      });
      
      return recetas;
    } catch (error) {
      throw new Error(`Error al obtener recetas por dificultad: ${error.message}`);
    }
  }

  static async buscar(termino) {
    const db = getFirestore();
    
    try {
      const snapshot = await db
        .collection('recetas')
        .orderBy('nombre')
        .startAt(termino)
        .endAt(termino + '\uf8ff')
        .get();
      
      const recetas = [];
      snapshot.forEach(doc => {
        recetas.push({
          id: doc.id,
          ...doc.data(),
        });
      });
      
      return recetas;
    } catch (error) {
      throw new Error(`Error al buscar recetas: ${error.message}`);
    }
  }
}

module.exports = Receta;
