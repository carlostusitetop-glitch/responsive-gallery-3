# Contratos de API y Funcionalidades - TruckGallery

## 📋 Resumen de Funcionalidades Implementadas

### ✅ Frontend Completado
1. **Sistema de Idiomas**: Español y Portugués (Brasil)
2. **Sistema de Autenticación**: Admin/Usuario con roles
3. **Categorías por Marcas**: Scania, Volvo, Mercedes Benz, Volkswagen, Iveco, DAF, Kia, Sin Categoría
4. **Subcategorías**: Cada marca tiene sus propias subcategorías (Series, Modelos)
5. **Modal de Fotos**: Visualización detallada con metadata
6. **Navegación por Categorías**: Páginas dedicadas por marca
7. **Upload Restringido**: Solo administradores pueden subir

### 🎯 Funcionalidades Clave Implementadas

#### 1. Navegación Completa
- **Página Principal**: Hero section, estadísticas, características
- **Galería**: Vista por categorías y fotos individuales
- **Página de Categoría**: Vista detallada por marca con subcarpetas
- **Álbumes**: Organización temática
- **Upload**: Solo para administradores

#### 2. Sistema de Categorías y Subcategorías
```javascript
// Estructura de categorías implementada
mockCategories = [
  {
    key: 'scania',
    name: 'Scania',
    subcategories: ['R Series', 'S Series', 'P Series', 'G Series', 'XT Series']
  },
  // ... más marcas
]
```

#### 3. Modal de Fotos Funcional
- Clic en cualquier foto abre modal detallado
- Acciones: Like, Download, Share
- Metadata: categoría, subcategoría, tags, fecha
- Navegación completa entre fotos

#### 4. Sistema de Autenticación
- Credenciales de demo: admin/admin123
- Roles: admin (upload) vs usuario (solo vista)
- Persistencia en localStorage

## 🔄 Datos Mock Actuales

### Fotos Mock Utilizadas
```javascript
mockPhotos = [
  {
    category: 'scania', // Clave de categoría
    subcategory: 'R Series', // Subcarpeta
    title: 'Scania R Series 2024',
    tags: ['scania', 'r-series', '2024', 'heavy-duty']
  }
  // 8 fotos de ejemplo con diferentes marcas
]
```

### Categorías y Subcarpetas
- **Scania**: R Series, S Series, P Series, G Series, XT Series
- **Volvo**: FH Series, FM Series, FMX Series, FL Series, VNL Series
- **Mercedes Benz**: Actros, Arocs, Atego, Antos, Econic
- **Volkswagen**: Constellation, Delivery, Worker, Meteor, Robust
- **Iveco**: Daily, Eurocargo, Stralis, Trakker, S-Way
- **DAF**: XF Series, CF Series, LF Series, XG Series, XD Series
- **Kia**: Bongo, K2500, K2700, PU, Frontier
- **Sin Categoría**: Para fotos sin clasificar

## 🎨 Flujo de Usuario Implementado

### Usuario Regular (Solo Vista)
1. Navega a la galería
2. Ve categorías por marcas de camiones
3. Hace clic en una marca → entra a página de categoría
4. Ve subcarpetas (subcategorías) de esa marca
5. Hace clic en foto → se abre modal detallado
6. Puede dar like, pero no subir fotos

### Usuario Administrador
1. Todo lo anterior +
2. Acceso a página de upload
3. Drag & drop de múltiples archivos
4. Asignación de categoría y subcategoría
5. Upload funcional (simulado)

## 🚀 Para el Backend (Próximos Pasos)

### APIs Necesarias
```
GET /api/categories - Lista todas las marcas y subcategorías
GET /api/photos - Lista todas las fotos con filtros
GET /api/photos/:categoryKey - Fotos de una marca específica
GET /api/albums - Lista álbumes del usuario
POST /api/photos/upload - Upload de archivos (solo admin)
POST /api/auth/login - Autenticación de usuarios
```

### Base de Datos MongoDB
```javascript
// Colección: photos
{
  _id: ObjectId,
  title: String,
  filename: String,
  url: String,
  category: String, // clave de marca
  subcategory: String, // subcarpeta
  tags: [String],
  uploadedBy: ObjectId, // referencia a usuario
  dateUploaded: Date,
  metadata: {
    size: Number,
    format: String,
    resolution: String
  }
}

// Colección: categories
{
  _id: ObjectId,
  key: String, // 'scania', 'volvo', etc.
  name: String,
  color: String,
  subcategories: [String],
  count: Number // calculado
}
```

### Integración Frontend-Backend
- Reemplazar `mockData.js` con llamadas a API reales
- Mantener misma estructura de datos
- Implementar upload real de archivos
- Sistema de autenticación JWT
- Almacenamiento de archivos en servidor/cloud

## ✨ Funcionalidades Adicionales Listas
- **Responsive Design**: Funciona perfecto en móviles
- **Sistema de Idiomas**: Completamente traducido ES/PT
- **Búsqueda y Filtros**: Por título, tags, categorías
- **Vistas**: Grid y lista
- **Estados**: Loading, error, empty states
- **Accesibilidad**: Keyboard navigation, ARIA labels

La aplicación está lista para integración con backend real manteniendo toda la funcionalidad actual.