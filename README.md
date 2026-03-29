# 🍽 RecetaFácil API - Node.js

API REST para una aplicación de recetas de cocina con autenticación Firebase (Google + Facebook) e integración con Firestore.

## 📋 Características

- ✅ Autenticación con Firebase (Google y Facebook)
- ✅ API REST con Express.js
- ✅ Base de datos Firestore
- ✅ Gestión de recetas (CRUD)
- ✅ Búsqueda y filtrado de recetas
- ✅ JWT para autenticación local
- ✅ CORS habilitado
- ✅ Manejo de errores robusto

## 📁 Estructura del Proyecto

```
recetafacil/
├── src/
│   ├── config/
│   │   └── firebase.js              ← Configuración de Firebase
│   ├── controllers/
│   │   ├── authController.js        ← Lógica de autenticación
│   │   └── recetasController.js     ← Lógica de recetas
│   ├── middleware/
│   │   ├── authMiddleware.js        ← Verificación de JWT
│   │   └── errorHandler.js          ← Manejo centralizado de errores
│   ├── models/
│   │   └── Receta.js                ← Modelo de datos
│   ├── routes/
│   │   ├── authRoutes.js            ← Rutas de autenticación
│   │   └── recetasRoutes.js         ← Rutas de recetas
│   └── server.js                     ← Punto de entrada
├── .env.example                      ← Variables de entorno (ejemplo)
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
cd recetafacil
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar Firebase

#### Crear proyecto en Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com)
2. Crea un nuevo proyecto
3. Agrega una app Android/Web con package: `com.recetafacil`
4. En Autenticación, habilita:
   - Google
   - Facebook
5. Descarga `serviceAccountKey.json` desde Configuración del Proyecto → Cuentas de servicio

#### Configurar variables de entorno

1. Copia `.env.example` a `.env`:

```bash
cp .env.example .env
```

2. Completa `.env` con tus credenciales de Firebase:

```
FIREBASE_PROJECT_ID=tu_project_id
FIREBASE_PRIVATE_KEY=tu_private_key
FIREBASE_CLIENT_EMAIL=tu_client_email
JWT_SECRET=tu_jwt_secret_aleatorio
```

### 4. Crear colección en Firestore

En Firebase Console, crea una colección llamada `recetas` con documentos:

```javascript
{
  nombre: "Tacos de pollo",
  descripcion: "Receta fácil y rápida con pollo a la plancha y especias",
  imageUrl: "https://url-publica-de-la-imagen.com/foto.jpg",
  tiempo: "30 min",
  dificultad: "Fácil",
  ingredientes: ["pollo", "tortillas", "cilantro"],
  pasos: ["Cocina el pollo", "Prepara las tortillas", "Sirve"],
  porciones: "4",
  calorias: 250
}
```

## 🎯 Endpoints

### Autenticación

```bash
# Verificar token de Firebase
POST /api/auth/verify
Body: { "idToken": "firebase_id_token" }

# Login con Google
POST /api/auth/google
Body: { "googleToken": "google_token" }

# Login con Facebook
POST /api/auth/facebook
Body: { "facebookToken": "facebook_token" }

# Logout
POST /api/auth/logout
```

### Recetas

```bash
# Obtener todas las recetas
GET /api/recetas

# Obtener receta por ID
GET /api/recetas/:id

# Obtener recetas por dificultad
GET /api/recetas/dificultad/:dificultad
# dificultad: "Fácil", "Medio" o "Difícil"

# Buscar recetas
GET /api/recetas/buscar?q=termino

# Crear nueva receta (requiere autenticación)
POST /api/recetas
Headers: { "Authorization": "Bearer token_jwt" }
Body: {
  "nombre": "Pasta Carbonara",
  "descripcion": "Pasta italiana clásica",
  "imageUrl": "https://...",
  "tiempo": "20 min",
  "dificultad": "Medio"
}

# Actualizar receta (requiere autenticación)
PUT /api/recetas/:id
Headers: { "Authorization": "Bearer token_jwt" }

# Eliminar receta (requiere autenticación)
DELETE /api/recetas/:id
Headers: { "Authorization": "Bearer token_jwt" }
```

## 🔧 Desarrollo

### Ejecutar servidor en modo desarrollo

```bash
npm run dev
```

El servidor estará disponible en `http://localhost:3000`

### Ejecutar servidor en producción

```bash
npm start
```

## ✅ Checklist de Configuración

- [ ] Crear proyecto en Firebase Console
- [ ] Descargar `serviceAccountKey.json`
- [ ] Copiar `.env.example` a `.env`
- [ ] Configurar variables de entorno
- [ ] Instalar dependencias: `npm install`
- [ ] Crear colección `recetas` en Firestore
- [ ] Ejecutar servidor: `npm run dev`
- [ ] Probar endpoints en Postman o REST Client

## 📚 Documentación de Receta

### Estructura de documento en Firestore

```javascript
{
  nombre: String,              // Requerido
  descripcion: String,         // Requerido
  imageUrl: String,            // Requerido - URL pública de la imagen
  tiempo: String,              // Requerido - ej: "30 min"
  dificultad: String,          // Requerido - "Fácil", "Medio", "Difícil"
  ingredientes: Array,         // Opcional - lista de ingredientes
  pasos: Array,                // Opcional - pasos de la receta
  porciones: String,           // Opcional - cantidad de porciones
  calorias: Number,            // Opcional - calorías por porción
  createdAt: Timestamp,        // Automático
  updatedAt: Timestamp         // Automático
}
```

## 🔒 Seguridad

- Los endpoints de creación, actualización y eliminación requieren autenticación JWT
- Los tokens JWT expiran en 7 días
- Usa HTTPS en producción
- Cambia `JWT_SECRET` en producción

## 🐛 Troubleshooting

### Error: "Firebase no está inicializado"

- Verifica que todas las variables de entorno están configuradas en `.env`
- Asegúrate que `FIREBASE_PRIVATE_KEY` tenga saltos de línea correctos

### Error: "Token inválido"

- Verifica que estés enviando el token en el header `Authorization: Bearer token`
- Comprueba que `JWT_SECRET` es correcto

### Error: "Colección recetas no encontrada"

- Crea la colección `recetas` en Firestore
- Agrega al menos un documento de prueba

## 📦 Dependencias

- **express**: Framework web
- **firebase-admin**: SDK de Firebase
- **cors**: Manejo de CORS
- **dotenv**: Manejo de variables de entorno
- **jsonwebtoken**: Generación de JWT
- **express-validator**: Validación de datos

## 📝 License

MIT

## 👨‍💻 Autor

Creado con ❤️ para recetas deliciosas
