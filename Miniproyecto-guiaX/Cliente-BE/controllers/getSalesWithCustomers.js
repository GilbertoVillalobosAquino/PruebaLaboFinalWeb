import pool from '../database.js';

export default function getSalesWithCustomers(req, res) {
  const query = `
    SELECT 
      s.id,
      s.amount,
      s.created_at,
      c.name as customer_name
    FROM sales s
    INNER JOIN customers c ON s.id_customer = c.id
    ORDER BY s.id ASC
  `;
  
  pool.query(query, (error, results) => {
    if (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error al recuperar ventas con los clientes' });
    }
    res.status(200).json(results.rows);
  });
}
