export default function displayHome(req, res) {
  res.status(200).json({ message: 'Bienvenido a la API de usuarios', status: 'running' });
}