import pool from '../database.js';

  const searchCustomersByCode = async (req, res) => {
    const { code } = req.query; 
    if (!code) {
        return res.status(400).json({ message: 'Se requiere parámetro del código' });
    }
    try {
        const query = 'SELECT id, name, address, phone, code FROM customers WHERE code = $1';
        const result = await pool.query(query, [code]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Cliente no encontrado' });
        }
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Error al buscar clientes por código:', error);
        res.status(500).json({ message: 'Error al buscar clientes por código', error: error.message });
    }
};

export default searchCustomersByCode;