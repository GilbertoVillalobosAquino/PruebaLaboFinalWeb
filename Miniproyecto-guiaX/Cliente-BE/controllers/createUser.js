import pool from '../database.js';
import bcrypt from 'bcrypt';

export default async function createUser(req, res) {
    try {
      const { name, email, password } = req.body;
  
      if (!name || !email || !password) {
        return res.status(400).json({ message: 'Nombre, correo y contraseña son requeridos' });
      }
  
      const existingUserResult = await pool.query(
        'SELECT * FROM users WHERE email = $1',
        [email]
      );
  
      if (existingUserResult.rows.length > 0) {
        return res.status(400).json({ message: 'El usuario ya existe' });
      }
  
      const hashedPassword = await bcrypt.hash(password, 10);
  
      const result = await pool.query(
        'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
        [name, email, hashedPassword]
      );
  
      console.log('Usuario creado:', result.rows[0]);
      res.status(201).json({
        message: 'Usuario creado exitósamente',
        user: result.rows[0]
      });
  
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Algo ha salido mal' });
    }
  }