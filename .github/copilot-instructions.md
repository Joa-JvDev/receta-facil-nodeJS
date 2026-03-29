<!-- Instrucciones personalizadas para RecetaFácil API -->

# RecetaFácil API - Instrucciones para Copilot

## Sobre este proyecto

RecetaFácil es una API REST para gestión de recetas de cocina construida con Node.js, Express y Firebase. Incluye autenticación con Google y Facebook, y utiliza Firestore para almacenamiento de datos.

## Convenciones del proyecto

- **Patrón MVC**: Controllers, Models, Routes separados
- **Manejo de errores**: Middleware centralizado en `errorHandler.js`
- **Autenticación**: JWT para sesiones locales, Firebase ID Tokens para verificación
- **Estructura**: Carpetas organizadas por responsabilidad (config, controllers, middleware, models, routes)
- **Nombramiento**: camelCase para archivos y funciones, PascalCase para clases

## Cómo empezar

1. **Instalar dependencias**: `npm install`
2. **Configurar `.env`**: Copiar `.env.example` a `.env` y completar credenciales de Firebase
3. **Crear colección en Firestore**: Colección `recetas` con documentos siguiendo la estructura en README.md
4. **Ejecutar en desarrollo**: `npm run dev`

## Variables de entorno requeridas

```
FIREBASE_PROJECT_ID
FIREBASE_PRIVATE_KEY
FIREBASE_CLIENT_EMAIL
JWT_SECRET
PORT (opcional, default: 3000)
```

## Estructura de una Receta

```javascript
{
  nombre: String,        // Requerido
  descripcion: String,   // Requerido
  imageUrl: String,      // Requerido
  tiempo: String,        // Requerido (ej: "30 min")
  dificultad: String,    // Requerido ("Fácil", "Medio", "Difícil")
  ingredientes: Array,   // Opcional
  pasos: Array,          // Opcional
  porciones: String,     // Opcional
  calorias: Number,      // Opcional
  createdAt: Timestamp,  // Automático
  updatedAt: Timestamp   // Automático
}
```

## Endpoint base

- **URL**: `http://localhost:3000`
- **Health check**: `GET /health`

## Rutas principales

- `GET /api/recetas` - Obtener todas
- `GET /api/recetas/:id` - Obtener por ID
- `GET /api/recetas/dificultad/:dificultad` - Filtrar por dificultad
- `GET /api/recetas/buscar?q=termino` - Buscar
- `POST /api/recetas` - Crear (requiere autenticación)
- `PUT /api/recetas/:id` - Actualizar (requiere autenticación)
- `DELETE /api/recetas/:id` - Eliminar (requiere autenticación)

- `POST /api/auth/verify` - Verificar token de Firebase
- `POST /api/auth/google` - Login con Google
- `POST /api/auth/facebook` - Login con Facebook

## Recomendaciones de desarrollo

- **Agregar validaciones**: Usa `express-validator` en controllers
- **Logging**: Implementa logger de Winston para mejor debugging
- **Tests**: Agrega tests con Jest para endpoints críticos
- **Rate limiting**: Considera agregarlo para proteger endpoints de autenticación
- **Documentación API**: Usa Swagger/OpenAPI para documentación automática

## Notas importantes

- Los endpoints protegidos requieren header `Authorization: Bearer <jwt_token>`
- JWT expira en 7 días
- Las imágenes se referencian por URL pública (no se almacenan en el servidor)
- Firestore maneja automáticamente timestamps de creación y actualización
