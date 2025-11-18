import pool from '../database.js';

export default async function createSale(req, res) {
    try {
        const { amount, id_customer } = req.body;

        if (!amount || !id_customer) {
            return res.status(400).json({ message: 'Monto y el ID del cliente son necesarios' });
        }

        const customerCheck = await pool.query(
            'SELECT id FROM customers WHERE id = $1',
            [id_customer]
        );


        if (customerCheck.rows.length === 0) {
            return res.status(404).json({ message: 'Cliente no encontrado' });
        }
        const result = await pool.query(
            'INSERT INTO sales (amount, id_customer, created_at) VALUES ($1, $2, NOW()) RETURNING *',
            [amount, id_customer]
        );

        res.status(201).json({
            message: 'Venta creada exitósamente',
            sale: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Algo salió mal' });
    }
}
