# 🚀 RecetaFácil API - Quick Start Guide

¡Bienvenido! Aquí está todo lo que necesitas para empezar a desarrollar con RecetaFácil API.

## ⚡ Inicio Rápido (5 minutos)

```bash
# 1. Instalar dependencias
npm install

# 2. Crear archivo .env
cp .env.example .env

# 3. Configurar Firebase (ver FIREBASE-SETUP.md)
# Necesitas:
#   - FIREBASE_PROJECT_ID
#   - FIREBASE_PRIVATE_KEY
#   - FIREBASE_CLIENT_EMAIL
#   - JWT_SECRET

# 4. Crear colección 'recetas' en Firestore (ver FIREBASE-SETUP.md)

# 5. Ejecutar servidor en desarrollo
npm run dev

# 6. Probar
curl http://localhost:3000/health
```

## 📁 Archivos Importantes

| Archivo                     | Propósito                                                |
| --------------------------- | -------------------------------------------------------- |
| `src/server.js`             | Punto de entrada de la aplicación                        |
| `src/config/firebase.js`    | Configuración de Firebase                                |
| `src/routes/*.js`           | Definición de endpoints                                  |
| `src/controllers/*.js`      | Lógica de negocio                                        |
| `src/models/Receta.js`      | Modelo de datos                                          |
| `.env`                      | **Tu configuración personal** (crear desde .env.example) |
| `README.md`                 | Documentación completa                                   |
| `FIREBASE-SETUP.md`         | Guía paso a paso de Firebase                             |
| `API-DOCUMENTATION.md`      | Referencia de endpoints                                  |
| `API-EXAMPLES.postman.json` | Ejemplos para Postman                                    |

## 🔌 Endpoints Principales

```
GET    /health                          Verificar que servidor está corriendo
GET    /api/recetas                     Obtener todas las recetas
GET    /api/recetas/:id                 Obtener receta específica
POST   /api/recetas                     Crear receta (⚠️ autenticación)
PUT    /api/recetas/:id                 Actualizar receta (⚠️ autenticación)
DELETE /api/recetas/:id                 Eliminar receta (⚠️ autenticación)

POST   /api/auth/verify                 Verificar token Firebase
POST   /api/auth/google                 Login con Google
POST   /api/auth/facebook               Login con Facebook
```

## 🔑 Autenticación

1. Autentica con Google/Facebook obteniendo un token
2. Envía el token a `/api/auth/verify`, `/api/auth/google` o `/api/auth/facebook`
3. Recibirás un `sessionToken` (JWT)
4. Usa este token en endpoints protegidos:
   ```
   Authorization: Bearer <sessionToken>
   ```

## 📚 Estructura del Proyecto

```
recetafacil/
├── src/
│   ├── config/              ← Configuración de Firebase
│   ├── controllers/         ← Lógica de negocio
│   ├── middleware/          ← Middleware (auth, errores)
│   ├── models/              ← Modelos de datos
│   ├── routes/              ← Definición de rutas
│   └── server.js            ← Entrada principal
├── .vscode/                 ← Configuración de desarrollo
├── .github/                 ← Instrucciones para Copilot
├── package.json             ← Dependencias
├── .env.example             ← Variables de entorno (plantilla)
├── README.md                ← Documentación completa
├── FIREBASE-SETUP.md        ← Guía de configuración Firebase
├── API-DOCUMENTATION.md     ← Referencia de endpoints
└── API-EXAMPLES.postman.json ← Ejemplos para Postman
```

## 🛠️ Desarrollo

### Modo desarrollo (con hot reload)

```bash
npm run dev
```

Servidor en `http://localhost:3000`

### Modo producción

```bash
npm start
```

### Revisar vulnerabilidades

```bash
npm audit
npm audit fix
```

## 🔒 Variables de Entorno Requeridas

Copia `.env.example` a `.env` y completa:

```env
PORT=3000
NODE_ENV=development

# Firebase (desde tu proyecto)
FIREBASE_PROJECT_ID=tu_project_id
FIREBASE_PRIVATE_KEY=tu_private_key
FIREBASE_CLIENT_EMAIL=tu_email

# Autenticación JWT local
JWT_SECRET=cambiar_esto_en_produccion

# Opcional
GOOGLE_CLIENT_ID=si_necesitas
FACEBOOK_APP_ID=si_necesitas
```

## 📖 Próximos Pasos

1. **Lee FIREBASE-SETUP.md** para configurar Firebase paso a paso
2. **Revisa API-DOCUMENTATION.md** para entender todos los endpoints
3. **Importa API-EXAMPLES.postman.json** en Postman para probar
4. **Abre src/server.js** para entender la estructura

## 🐛 Troubleshooting

### "No puedo conectarme a Firebase"

→ Verifica que `FIREBASE_PROJECT_ID`, `FIREBASE_PRIVATE_KEY` y `FIREBASE_CLIENT_EMAIL` estén correctos en `.env`

### "Puerto 3000 ya está en uso"

→ Cambia el puerto en `.env`: `PORT=3001`

### "Error: Colección recetas no encontrada"

→ Crea la colección `recetas` en Firestore (ver FIREBASE-SETUP.md)

### "Token inválido"

→ Asegúrate de:

- Usar `Authorization: Bearer <token>` en el header
- El token no esté expirado (7 días de vida)
- El `JWT_SECRET` sea el mismo

## 📝 Crear tu Primera Receta

```bash
# 1. Autentica (obtén sessionToken)
curl -X POST http://localhost:3000/api/auth/verify \
  -H "Content-Type: application/json" \
  -d '{"idToken":"tu_firebase_token"}'

# 2. Crea receta
curl -X POST http://localhost:3000/api/recetas \
  -H "Authorization: Bearer <sessionToken>" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Mi Primera Receta",
    "descripcion": "Una receta deliciosa",
    "imageUrl": "https://example.com/image.jpg",
    "tiempo": "30 min",
    "dificultad": "Fácil"
  }'
```

## 🆘 Ayuda

- 📖 **Leer documentación**: `README.md`, `Firebase-SETUP.md`, `API-DOCUMENTATION.md`
- 🧪 **Probar endpoints**: Importa `API-EXAMPLES.postman.json` en Postman
- 🔍 **Revisar código**: Los comentarios en los archivos explican qué hace cada parte
- 💬 **Copilot**: Usa `CMD+I` en VS Code para hacer preguntas sobre el código

## 🎯 Recuerda

✅ Firebase debe estar configurado correctamente
✅ La colección `recetas` debe existir en Firestore
✅ Variables de entorno en `.env`
✅ Servidor corriendo: `npm run dev`
✅ Probar endpoints con Postman o cURL

¡Feliz codificación! 🍽️
