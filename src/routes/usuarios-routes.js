import { Router } from 'express';
import {
  obtenerUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
} from '../controllers/usuarios-controller.js';

const router = Router();

// Definición de rutas siguiendo el estándar de la guía

// GET - Consultar todos los usuarios
router.get('/usuarios', obtenerUsuarios);

// POST - Crear un nuevo usuario
router.post('/usuarios', crearUsuario);

// PUT - Actualizar un usuario existente por su ID
router.put('/usuarios/:id', actualizarUsuario);

// DELETE - Eliminar un usuario por su ID
router.delete('/usuarios/:id', eliminarUsuario);

export default router;
