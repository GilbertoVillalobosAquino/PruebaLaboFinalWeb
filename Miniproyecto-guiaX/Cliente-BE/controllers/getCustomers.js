import pool from '../database.js';

export default function getCustomers(req, res) {
  pool.query('SELECT * FROM customers ORDER BY id ASC', (error, results) => {
    if (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error al tratar de recuperar los clientes' });
    }
    res.status(200).json(results.rows);
  });
}
