import express from "express"
import cors from "cors"
import bodyParser from "body-parser"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

import userRoutes from "./routes/user.routes.js"
import verifyToken from "./middlewares/verifyToken.js"
import pool from "./database.js"

const app = express()
const PORT = 5000
const JWT_SECRET = "your_jwt_secret"

app.use(cors());
app.use(bodyParser.json());
app.use('/', userRoutes);

// Función para contraseña hasheada //
const generateHashedPassword = async (password = "123456!") => {
    const saltRounds = 10;
  
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    console.log(`Contraseña original: ${password}`);
    console.log(`Hashed password: ${hashedPassword}`);
    return hashedPassword;
  }

app.get("/", (req, res) => {
    res.send("Bienvenido a la API de usuarios 🧪")
})

app.post("/signin", async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ message: "Se requiere correo y contraseña" });
      }
      const userResult = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
      if (userResult.rows.length === 0) {
        return res.status(404).json({ message: "Usuario no encontrado" });
      }
  
      const user = userResult.rows[0];
      const isPasswordValid = await bcrypt.compare(password, user.password);
  
      if (!isPasswordValid) {
        return res.status(400).json({ message: "Credenciales inválidas" });
      }
  
      const token = jwt.sign(
        { id: user.id, email: user.email },
        JWT_SECRET,
        { expiresIn: "1h" }
      );
  
      res.status(200).json({ token });
  
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Algo ha salido mal" });
    }
});
  
app.post("/api/video", verifyToken, async (req, res) => {
    try {
      const { title, url } = req.body;
  
      if (!title || !url) {
        return res.status(400).json({ message: "Título y URL requeridas" });
      }
  
      const newVideo = {
        id: Date.now(),
        title: title,
        url: url,
        ownerId: req.user.id,
      };
  
      console.log("Nuevo video creado:", newVideo);
  
      res.status(201).json({ message: "Video creado exitósamente", video: newVideo });
  
    } catch (error) {
      res.status(500).json({ message: "Algo ha salido mal" });
    }
});
  
app.get("/generate-hash", async (req, res) => {
    try {
      await generateHashedPassword();
      res.status(200).json({ message: "Revisar la consola para contraseña hasheada" });
    } catch (error) {
      res.status(500).json({ message: "Error al generar el hash" });
    }
});
  
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));