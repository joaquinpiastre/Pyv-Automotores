# P&V Automotores - Sitio Web

Sitio web moderno para P&V Automotores construido con Node.js, Express y EJS.

## 🚀 Características

- ✨ Diseño moderno y responsive
- 🎨 Interfaz mejorada con animaciones suaves
- 📱 Totalmente adaptable a dispositivos móviles
- 🖼️ Slider de imágenes con Swiper.js
- 🗺️ Integración con Google Maps
- ⚡ Servidor Express rápido y eficiente
- 🔧 Arquitectura modular con EJS partials

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (versión 14 o superior)
- [npm](https://www.npmjs.com/) (viene incluido con Node.js)

## 🔧 Instalación

1. **Instala las dependencias:**
   ```bash
   npm install
   ```

   Esto instalará:
   - `express` - Framework web para Node.js
   - `ejs` - Motor de plantillas
   - `nodemon` - Herramienta de desarrollo (reinicio automático)

## ▶️ Ejecución

### Modo Desarrollo (con reinicio automático)
```bash
npm run dev
```

### Modo Producción
```bash
npm start
```

El servidor se iniciará en: **http://localhost:3000**

## 📁 Estructura del Proyecto

```
Nilo/
├── app.js                 # Archivo principal del servidor
├── package.json           # Dependencias y scripts
├── views/                 # Plantillas EJS
│   ├── partials/         # Componentes reutilizables
│   │   ├── header.ejs    # Header del sitio
│   │   └── footer.ejs    # Footer del sitio
│   ├── index.ejs         # Página de inicio
│   ├── nosotros.ejs      # Página "Sobre Nosotros"
│   └── ubicacion.ejs     # Página de ubicación
├── public/               # Archivos estáticos
│   ├── css/
│   │   └── styles.css    # Estilos principales
│   ├── imagenes/         # Imágenes del sitio
│   └── js/              # Scripts JavaScript (si aplica)
└── README.md            # Este archivo
```

## 🌐 Rutas Disponibles

- `/` - Página de inicio con hero section y slider
- `/nosotros` - Información sobre la empresa
- `/ubicacion` - Ubicación y mapa de Google Maps

## 🎨 Mejoras Implementadas

1. **Estética:**
   - Diseño moderno con gradientes y sombras
   - Animaciones suaves en elementos interactivos
   - Mejor tipografía y espaciado
   - Colores consistentes usando variables CSS

2. **Funcionalidad:**
   - Slider de imágenes funcional en la página de inicio
   - Navegación activa (resalta la página actual)
   - Enlaces mejorados (WhatsApp, teléfono, email)
   - Mapa de Google Maps integrado

3. **Responsive:**
   - Diseño adaptable a móviles, tablets y desktop
   - Menú de navegación optimizado para móviles
   - Imágenes y contenido que se ajustan al tamaño de pantalla

4. **Errores Corregidos:**
   - Rutas de imágenes unificadas (usando `/imagenes/...`)
   - Enlaces de navegación corregidos
   - Slider agregado correctamente en index
   - Footer consistente en todas las páginas

## 🛠️ Tecnologías Utilizadas

- **Backend:** Node.js, Express.js
- **Frontend:** EJS, HTML5, CSS3, JavaScript
- **Librerías:** Swiper.js (para el slider)

## 📝 Notas

- El servidor por defecto corre en el puerto 3000
- Puedes cambiar el puerto usando la variable de entorno `PORT`
- Las imágenes deben estar en la carpeta `public/imagenes/`
- El CSS está en `public/css/styles.css`

## 🤝 Soporte

Para cualquier consulta o problema, contacta a:
- Email: info@pyvautomotores.com
- Teléfono: +54 260 4587784

## 📄 Licencia

Este proyecto es privado y de uso exclusivo para P&V Automotores.




"# Pyv-Automotores" 
