const pool = require('../config/db');

exports.obtenerEstadisticas = async (req, res) => {
  const usuario_id = req.usuarioId;

  try {
    const totalResult = await pool.query(
      'SELECT SUM(duracion_segundos) as tiempo_total FROM sesiones WHERE usuario_id = $1',
      [usuario_id]
    );
    const tiempoTotal = totalResult.rows[0].tiempo_total || 0;

    const porDiaResult = await pool.query(`
      SELECT DATE(fecha) as dia, COUNT(*) as cantidad, SUM(duracion_segundos) as duracion
      FROM sesiones
      WHERE usuario_id = $1 AND fecha >= NOW() - INTERVAL '7 days'
      GROUP BY DATE(fecha)
      ORDER BY dia ASC
    `, [usuario_id]);

    const fechasResult = await pool.query(`
      SELECT DISTINCT DATE(fecha) as dia 
      FROM sesiones 
      WHERE usuario_id = $1 
      ORDER BY dia DESC
    `, [usuario_id]);
    
    let racha = 0;
    let fechaActual = new Date();
    fechaActual.setHours(0, 0, 0, 0);

    for (let i = 0; i < fechasResult.rows.length; i++) {
      const fechaSesion = new Date(fechasResult.rows[i].dia);
      fechaSesion.setHours(0, 0, 0, 0);
      
      const diffTime = Math.abs(fechaActual - fechaSesion);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
      
      if (i === 0 && diffDays > 1) {
        break; 
      }
      
      if (i > 0) {
        const fechaAnterior = new Date(fechasResult.rows[i-1].dia);
        fechaAnterior.setHours(0,0,0,0);
        const diffAnterior = Math.ceil(Math.abs(fechaAnterior - fechaSesion) / (1000 * 60 * 60 * 24));
        if (diffAnterior > 1) break; 
      }
      racha++;
    }

    res.json({
      tiempoTotal,
      racha,
      sesionesPorDia: porDiaResult.rows
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener estadísticas.' });
  }
};
