import express, { Request, Response } from 'express';
import cors from 'cors';
import { pool } from './db.js';
import bcrypt from 'bcrypt';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());


app.get('/api/estado', (req: Request, res: Response) => {
  res.json({ mensaje: 'Servidor funcionando al 100%' });
});

app.get('/api/probar-db', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query('SELECT 1 + 1 AS resultado');
    res.json({
      mensaje: '¡Conexión exitosa a MySQL!',
      prueba: rows
    });
  } catch (error) {
    console.error('Error conectando a MySQL:', error);
    res.status(500).json({ mensaje: 'Error al conectar con la base de datos', error });
  }
});

app.post('/api/usuarios/registro', async(req: Request, res: Response) => {
  try {
    const {nombre,email,password}= req.body;
    if (!nombre || !email || !password) {
      res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
      return;
    } // 👈 Aquí cierra el if

    const passwordEncriptada = await bcrypt.hash(password, 10);
    await pool.query(
      'INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)',
      [nombre, email, passwordEncriptada]
    ); // 👈 Aquí cierra pool.query
    res.status(201).json({ mensaje: 'Registro correcto de usuario' }); // 👈 Con .json y comillas
  } catch (error) {
    res.status(500).json({ mensaje: 'Fallo el servidor' });
  }
});//escucha y responde al usuario

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});