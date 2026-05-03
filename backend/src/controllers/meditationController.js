const pool = require('../config/db');

exports.obtenerMeditaciones = async (req, res) => {
  try {
    const resultado = await pool.query('SELECT * FROM meditaciones');
    res.json(resultado.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener las meditaciones.' });
  }
};

exports.registrarSesion = async (req, res) => {
  const { meditacion_id, duracion_segundos } = req.body;
  const usuario_id = req.usuarioId; 

  if (!meditacion_id || !duracion_segundos) {
    return res.status(400).json({ error: 'Faltan datos de la sesión (meditacion_id, duracion_segundos).' });
  }

  try {
    const nuevaSesion = await pool.query(
      'INSERT INTO sesiones (usuario_id, meditacion_id, duracion_segundos) VALUES ($1, $2, $3) RETURNING *',
      [usuario_id, meditacion_id, duracion_segundos]
    );
    res.status(201).json(nuevaSesion.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al registrar la sesión.' });
  }
};
