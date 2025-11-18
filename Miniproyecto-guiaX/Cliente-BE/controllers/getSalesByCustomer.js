import pool from '../database.js';

export default function getSalesByCustomer(req, res) {
  const query = `
    SELECT 
      c.name AS customer_name,
      SUM(s.amount) AS total_sales
    FROM sales s
    JOIN customers c ON s.id_customer = c.id
    GROUP BY c.name
    ORDER BY total_sales DESC
  `;
  
  pool.query(query, (error, results) => {
    if (error) {
      console.error(error); 
      return res.status(500).json({ message: 'Error al recuperar ventas por cliente' });
    }
    res.status(200).json(results.rows);
  });
}
