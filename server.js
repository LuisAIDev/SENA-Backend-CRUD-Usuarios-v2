import express from 'express';
import dotenv from 'dotenv'; // Importante para la seguridad
import usuarioRoutes from './src/routes/usuarios-routes.js';

// Inicializar variables de entorno
dotenv.config();

const app = express();

// Middleware para procesar JSON
app.use(express.json());

// Definición de rutas con el prefijo /api
app.use('/api', usuarioRoutes);

// Uso de variables para el puerto (camelCase como pide la guía)
const serverPort = process.env.PORT || 3000;

app.listen(serverPort, () => {
  console.log(`Servidor ejecutándose en http://localhost:${serverPort}`);
});
