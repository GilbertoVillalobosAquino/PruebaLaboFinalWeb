import pool from '../database.js';

export default function getSales(req, res) {
  pool.query('SELECT * FROM sales ORDER BY id ASC', (error, results) => {
    if (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error al recuperar las ventas' });
    }
    res.status(200).json(results.rows);
  });
}