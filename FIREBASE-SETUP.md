# Guía de Configuración de Firebase para RecetaFácil

## 📋 Paso a paso

### 1. Crear Proyecto en Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com)
2. Haz clic en **"Crear Proyecto"**
3. Ingresa el nombre: `RecetaFacil`
4. Acepta los términos y crea el proyecto

### 2. Crear Aplicación Android

1. En el proyecto, haz clic en **"Agregar aplicación"**
2. Selecciona **"Android"**
3. Completa:
   - Nombre del paquete: `com.recetafacil`
   - Nombre para mostrar: `RecetaFácil`
4. Descarga el archivo `google-services.json`
5. Haz clic en **"Siguiente"** y completa los pasos

### 3. Configurar Autenticación

1. En el menú lateral, ve a **Compilation → Autenticación**
2. Haz clic en **"Comenzar"**
3. Selecciona **"Google"**
   - Ingresa tu email en "Email de soporte del proyecto"
   - Haz clic en "Habilitar"
4. Selecciona **"Facebook"**
   - Ingresa el ID de app y el secreto de la app de Facebook
   - Haz clic en "Habilitar"

### 4. Crear Firestore Database

1. En el menú lateral, ve a **Compilation → Firestore Database**
2. Haz clic en **"Crear base de datos"**
   - Selecciona **"Comenzar en modo de producción"**
   - Selecciona tu ubicación: `us-central1` o la más cercana
3. Haz clic en **"Crear"**

### 5. Crear Colección "recetas"

1. En Firestore, haz clic en **"Crear colección"**
2. Nombre: `recetas`
3. Haz clic en **"Siguiente"**
4. Crea el primer documento with ID: `auto`

Estructura del documento:

```json
{
  "nombre": "Tacos de pollo",
  "descripcion": "Receta fácil y rápida con pollo a la plancha y especias",
  "imageUrl": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400",
  "tiempo": "30 min",
  "dificultad": "Fácil",
  "ingredientes": ["pollo", "tortillas", "cilantro", "limón"],
  "pasos": [
    "Cocina el pollo en la plancha",
    "Calienta las tortillas",
    "Arma los tacos",
    "Sirve con cilantro y limón"
  ],
  "porciones": "4",
  "calorias": 250
}
```

5. Agrega más documentos con otras recetas

### 6. Obtener Credenciales de Servicio

1. Ve a **Configuración del Proyecto** (ícono de engranaje)
2. Pestaña **"Cuentas de servicio"**
3. Selecciona **Java** en "SDK de administrador"
4. Haz clic en **"Generar nueva clave privada"**
5. Se descargará un archivo JSON (guárdalo)

### 7. Configurar .env

En tu archivo `.env` (copiar desde `.env.example`):

```
PORT=3000
FIREBASE_PROJECT_ID=recetafacil-XXXXX
FIREBASE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\nMIIEvQIB...\n-----END PRIVATE KEY-----\n
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@recetafacil-xxxxx.iam.gserviceaccount.com
JWT_SECRET=tu_jwt_secret_super_seguro_aqui_cambiar_en_produccion
```

**Nota**: La `FIREBASE_PRIVATE_KEY` del archivo JSON descargado debe reemplazar `\n` con saltos de línea literales en el .env.

### 8. Obtener Web Client ID (para Google OAuth)

1. Ve a **Configuración del Proyecto**
2. Pestaña **"General"**
3. En "Tu aplicación Android", verás el `Web Client ID`
4. Guárdalo para usar en el cliente (Android/Web)

### 9. Obtener Credenciales de Facebook

1. Ve a [Facebook Developers](https://developers.facebook.com)
2. Crea una app o usa una existente
3. Ve a **Settings → Basic**
4. Copia: `App ID` y `App Secret`
5. Agregálos a tu `.env` y a Firebase Authentication

### 10. Probar la API

Después de configurar todo:

```bash
# Instalar dependencias
npm install

# Iniciar desarrollo
npm run dev
```

Ve a `http://localhost:3000/health` para verificar que funciona

## 🔒 Variables de Entorno

```env
# Puerto
PORT=3000

# Firebase (desde el archivo JSON descargado)
FIREBASE_PROJECT_ID=tu_project_id
FIREBASE_PRIVATE_KEY=tu_private_key
FIREBASE_CLIENT_EMAIL=tu_email
JWT_SECRET=tu_secreto_jwt

# Opcional
NODE_ENV=development
```

## ✅ Checklist

- [ ] Crear proyecto en Firebase
- [ ] Crear app Android con package `com.recetafacil`
- [ ] Descargar `google-services.json`
- [ ] Habilitar Google Authentication
- [ ] Habilitar Facebook Authentication
- [ ] Crear Firestore Database
- [ ] Crear colección `recetas`
- [ ] Agregar documentos de prueba
- [ ] Obtener credenciales de servicio (JSON)
- [ ] Crear archivo `.env` con credenciales
- [ ] Ejecutar `npm install`
- [ ] Ejecutar `npm run dev`
- [ ] Probar endpoints

## 🆘 Troubleshooting

### "Firebase no está inicializado"

- Verifica que todas las variables de entorno están en `.env`
- Asegúrate que `FIREBASE_PRIVATE_KEY` tiene los saltos de línea correctos

### "Colección recetas no encontrada"

- Ve a Firestore Database en Firebase Console
- Crea la colección `recetas` manualmente

### "Token inválido"

- Verifica que estés usando los tokens correctos de Firebase
- Los tokens expiran después de 1 hora

## 📚 Referencias

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Database](https://firebase.google.com/docs/firestore)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [Firebase Admin SDK](https://firebase.google.com/docs/admin/setup)
