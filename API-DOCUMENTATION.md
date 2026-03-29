# RecetaFácil API - Documentación de Endpoints

## Base URL

```
http://localhost:3000
```

## Health Check

### GET /health

Verifica que el servidor está corriendo

**Response (200 OK)**

```json
{
  "status": "OK",
  "message": "RecetaFácil API is running"
}
```

---

## Autenticación

### POST /api/auth/verify

Verifica un token de Firebase ID

**Request**

```json
{
  "idToken": "firebase_id_token"
}
```

**Response (200 OK)**

```json
{
  "success": true,
  "message": "Token verificado correctamente",
  "sessionToken": "jwt_token_for_api",
  "user": {
    "uid": "firebase_uid",
    "email": "user@email.com",
    "name": "User Name",
    "picture": "https://..."
  }
}
```

### POST /api/auth/google

Login mediante Google OAuth

**Request**

```json
{
  "googleToken": "google_oauth_token"
}
```

**Response (200 OK)**

```json
{
  "success": true,
  "message": "Google login verificado",
  "sessionToken": "jwt_token_for_api",
  "user": {
    "uid": "firebase_uid",
    "email": "user@email.com",
    "name": "User Name",
    "picture": "https://...",
    "provider": "google"
  }
}
```

### POST /api/auth/facebook

Login mediante Facebook

**Request**

```json
{
  "facebookToken": "facebook_token"
}
```

**Response (200 OK)**

```json
{
  "success": true,
  "message": "Facebook login verificado",
  "sessionToken": "jwt_token_for_api",
  "user": {
    "uid": "firebase_uid",
    "email": "user@email.com",
    "name": "User Name",
    "picture": "https://...",
    "provider": "facebook"
  }
}
```

### POST /api/auth/logout

Cerrar sesión

**Response (200 OK)**

```json
{
  "success": true,
  "message": "Sesión cerrada correctamente"
}
```

---

## Recetas (CRUD)

### GET /api/recetas

Obtener todas las recetas

**Response (200 OK)**

```json
{
  "success": true,
  "message": "Recetas obtenidas correctamente",
  "data": [
    {
      "id": "doc_id_1",
      "nombre": "Tacos de pollo",
      "descripcion": "Receta fácil y rápida",
      "imageUrl": "https://...",
      "tiempo": "30 min",
      "dificultad": "Fácil",
      "ingredientes": ["pollo", "tortillas"],
      "pasos": ["Cocina el pollo", "Sirve"],
      "porciones": "4",
      "calorias": 250,
      "createdAt": "2024-03-29T...",
      "updatedAt": "2024-03-29T..."
    }
  ],
  "total": 1
}
```

### GET /api/recetas/:id

Obtener una receta específica

**URL Parameters**

- `id` (string) - ID del documento en Firestore

**Response (200 OK)**

```json
{
  "success": true,
  "message": "Receta obtenida correctamente",
  "data": {
    "id": "doc_id_1",
    "nombre": "Tacos de pollo",
    "descripcion": "Receta fácil y rápida",
    "imageUrl": "https://...",
    "tiempo": "30 min",
    "dificultad": "Fácil",
    "ingredientes": ["pollo", "tortillas"],
    "pasos": ["Cocina el pollo", "Sirve"],
    "porciones": "4",
    "calorias": 250,
    "createdAt": "2024-03-29T...",
    "updatedAt": "2024-03-29T..."
  }
}
```

**Response (404 Not Found)**

```json
{
  "success": false,
  "message": "Receta no encontrada"
}
```

### GET /api/recetas/dificultad/:dificultad

Obtener recetas por nivel de dificultad

**URL Parameters**

- `dificultad` (string) - "Fácil", "Medio" o "Difícil"

**Response (200 OK)**

```json
{
  "success": true,
  "message": "Recetas con dificultad \"Fácil\" obtenidas",
  "data": [...],
  "total": 5
}
```

### GET /api/recetas/buscar?q=termino

Buscar recetas por término

**Query Parameters**

- `q` (string) - Término de búsqueda

**Response (200 OK)**

```json
{
  "success": true,
  "message": "Búsqueda completada para \"pollo\"",
  "data": [...],
  "total": 3
}
```

### POST /api/recetas

Crear nueva receta ⚠️ **Requiere autenticación**

**Headers**

```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body**

```json
{
  "nombre": "Pasta Carbonara",
  "descripcion": "Pasta italiana clásica",
  "imageUrl": "https://example.com/image.jpg",
  "tiempo": "20 min",
  "dificultad": "Medio",
  "ingredientes": ["pasta", "huevo", "panceta", "queso"],
  "pasos": ["Cocina la pasta", "Prepara la salsa", "Mezcla"],
  "porciones": "4",
  "calorias": 400
}
```

**Response (201 Created)**

```json
{
  "success": true,
  "message": "Receta creada correctamente",
  "data": {
    "id": "new_doc_id",
    "nombre": "Pasta Carbonara",
    "... todos los campos ..."
  }
}
```

### PUT /api/recetas/:id

Actualizar receta ⚠️ **Requiere autenticación**

**Headers**

```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**URL Parameters**

- `id` (string) - ID del documento

**Request Body** (todos los campos son opcionales)

```json
{
  "nombre": "Pasta Carbonara Mejorada",
  "tiempo": "25 min"
}
```

**Response (200 OK)**

```json
{
  "success": true,
  "message": "Receta actualizada correctamente",
  "data": {
    "id": "doc_id",
    "... con los datos actualizados ..."
  }
}
```

### DELETE /api/recetas/:id

Eliminar receta ⚠️ **Requiere autenticación**

**Headers**

```
Authorization: Bearer <jwt_token>
```

**URL Parameters**

- `id` (string) - ID del documento

**Response (200 OK)**

```json
{
  "success": true,
  "message": "Receta eliminada correctamente"
}
```

---

## Códigos de Error

| Código | Mensaje               | Descripción                     |
| ------ | --------------------- | ------------------------------- |
| 200    | OK                    | Solicitud exitosa               |
| 201    | Created               | Recurso creado exitosamente     |
| 400    | Bad Request           | Faltan campos o datos inválidos |
| 401    | Unauthorized          | No autenticado o token inválido |
| 404    | Not Found             | Recurso no encontrado           |
| 500    | Internal Server Error | Error interno del servidor      |

---

## Autenticación para Endpoints Protegidos

Los endpoints de creación, actualización y eliminación requieren un token JWT válido.

**Obtener token:**

1. Autentica usando `/api/auth/verify`, `/api/auth/google` o `/api/auth/facebook`
2. Recibirás un `sessionToken` en la respuesta
3. Incluye este token en el header de tus solicitudes protegidas

**Enviar token:**

```
Authorization: Bearer <your_jwt_token_here>
```

**Duración:** 7 días

---

## Estructura de Receta

Todos los campos que una receta puede tener:

```javascript
{
  id: String,                    // Generado automáticamente
  nombre: String,                // Requerido: nombre de la receta
  descripcion: String,           // Requerido: descripción corta
  imageUrl: String,              // Requerido: URL pública de la imagen
  tiempo: String,                // Requerido: tiempo de preparación (ej: "30 min")
  dificultad: String,            // Requerido: "Fácil", "Medio" o "Difícil"
  ingredientes: Array<String>,   // Opcional: lista de ingredientes
  pasos: Array<String>,          // Opcional: pasos para preparar
  porciones: String,             // Opcional: número de porciones
  calorias: Number,              // Opcional: calorías por porción
  createdAt: Timestamp,          // Automático: fecha de creación
  updatedAt: Timestamp           // Automático: fecha de última actualización
}
```

---

## Ejemplos con cURL

### Obtener todas las recetas

```bash
curl -X GET http://localhost:3000/api/recetas
```

### Crear receta (con autenticación)

```bash
curl -X POST http://localhost:3000/api/recetas \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Tacos",
    "descripcion": "Tacos deliciosos",
    "imageUrl": "https://...",
    "tiempo": "30 min",
    "dificultad": "Fácil"
  }'
```

### Actualizar receta

```bash
curl -X PUT http://localhost:3000/api/recetas/RECIPE_ID \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"tiempo": "25 min"}'
```

### Eliminar receta

```bash
curl -X DELETE http://localhost:3000/api/recetas/RECIPE_ID \
  -H "Authorization: Bearer YOUR_TOKEN"
```
