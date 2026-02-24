const express = require('express');
const path = require('path');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

// Deshabilitar X-Powered-By header por seguridad
app.disable('x-powered-by');

// Configurar rate limiting para prevenir abuso
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 100, // máximo 100 requests por ventana de tiempo
    message: 'Demasiadas solicitudes desde esta IP, por favor intenta más tarde.',
    standardHeaders: true,
    legacyHeaders: false,
});

// Aplicar rate limiting a todas las rutas
app.use(limiter);

// Configurar EJS como motor de plantillas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware para archivos estáticos (CSS, imágenes, JS)
app.use(express.static(path.join(__dirname, 'public')));

// Rutas
app.get('/', (req, res) => {
    res.render('index', { 
        title: 'PYV Automotores',
        page: 'inicio'
    });
});

app.get('/nosotros', (req, res) => {
    res.render('nosotros', { 
        title: 'Nosotros - PYV Automotores',
        page: 'nosotros'
    });
});

app.get('/ubicacion', (req, res) => {
    res.render('ubicacion', { 
        title: 'Ubicación - PYV Automotores',
        page: 'ubicacion'
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚗 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📁 Visita http://localhost:${PORT} para ver el sitio`);
});

