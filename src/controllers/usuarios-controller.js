import { DatabaseService } from '../config/db.js';

// GET - obtenerUsuarios
export const obtenerUsuarios = async (req, res) => {
  try {
    const result = await DatabaseService.query(
      'SELECT * FROM usuarios ORDER BY id ASC',
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST - crearUsuario (Ajustado a tu tabla real)
export const crearUsuario = async (req, res) => {
  const { nombre, email, password, rol_id } = req.body; // Coinciden con tu tabla
  try {
    await DatabaseService.query(
      'INSERT INTO usuarios (nombre, email, password, rol_id) VALUES ($1, $2, $3, $4)',
      [nombre, email, password, rol_id],
    );
    res.json({ message: 'Usuario creado con éxito' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PUT - actualizarUsuario (Ajustado)
export const actualizarUsuario = async (req, res) => {
  const { id } = req.params;
  const { nombre, email, password, rol_id } = req.body;
  try {
    await DatabaseService.query(
      'UPDATE usuarios SET nombre = $1, email = $2, password = $3, rol_id = $4 WHERE id = $5',
      [nombre, email, password, rol_id, id],
    );
    res.json({ message: 'Usuario actualizado con éxito' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// El DELETE se mantiene igual ya que solo usa el ID
export const eliminarUsuario = async (req, res) => {
  const { id } = req.params;
  try {
    await DatabaseService.query('DELETE FROM usuarios WHERE id = $1', [id]);
    res.json({ message: 'Usuario eliminado con éxito' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
