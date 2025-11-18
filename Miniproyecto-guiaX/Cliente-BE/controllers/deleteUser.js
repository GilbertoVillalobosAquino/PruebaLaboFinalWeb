import pool from '../database.js';

export default function deleteUser(request, response) {
  const id = parseInt(request.params.id)

  pool.query('DELETE FROM users WHERE id = $1', [id], (error, results) => {
    if (error) {
      throw error
    }
    response.status(200).send(`Usuario eliminado con ID: ${id}`)
  })
}
