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
    } 

    const passwordEncriptada = await bcrypt.hash(password, 10);
    await pool.query(
      'INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)',
      [nombre, email, passwordEncriptada]
    ); 
    res.status(201).json({ mensaje: 'Registro correcto de usuario' }); // 👈 Con .json y comillas
  } catch (error) {
    res.status(500).json({ mensaje: 'Fallo el servidor' });
  }
});//escucha y responde al usuario

app.post('/api/usuarios/login', async(req: Request, res:Response) =>{
  try {
    const {email, password}=req.body;
    if(!email || !password){
      res.status(400).json({mensaje: 'Todos los campos son obligatorios'});
      return;
    }
    const [rows]: any =await pool.query('SELECT * FROM usuarios WHERE email= ?',[email]);
    if(rows.length===0){
      res.status(401).json({mensaje: 'Credenciales no validas'});
      return;
    }
    const usuario=rows[0];
    const passwordValida= await bcrypt.compare(password, usuario.password);
    if(!passwordValida){
      res.status(401).json({mensaje:'Credenciales no validas'})
      return;
    }
    res.status(200).json({mensaje:'Bienvenido usuario '+usuario.nombre, usuario:{id: usuario.id,nombre: usuario.nombre, email: usuario.email}});

  } catch (error) {
    console.error('Error en login'),error;
    res.status(500).json({mensaje: 'Error en el servidor'});
  }
});

app.get('/api/lecciones', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM lecciones ORDER BY numero_leccion ASC'
    );
    res.status(200).json(rows);
  } catch (error) {
    console.error('Error al obtener lecciones:', error);
    res.status(500).json({mensaje:'Error al obtener las lecciones' });
  }
});

app.get('/api/lecciones/:id', async (req:Request, res: Response)=>{
  try {
    const {id}= req.params;
    
    const [rows]: any=await pool.query(
      'SELECT * FROM lecciones WHERE id= ?', [id]
    );

    if (rows.length ===0)  {
        res.status(404).json({mensaje: 'Leccion no encontrada'});
        return;
       }

    res.status(200).json(rows[0]);
    
  } catch (error) {
    console.error('Error al obtener la leccion',error);
    res.status(500).json({mensaje: 'Error al obtener leccion'});
    
  }
});

app.post('/api/progreso', async(req:Request, res:Response)=>{
  try {
    const {usuario_id,leccion_id}=req.body;
    if(!usuario_id || !leccion_id){
      res.status(400).json({mensaje:'Falto el usuario o leccion'})
      return
    }
    const [rows]= await pool.query(
      'INSERT INTO progreso_usuario (usuario_id,leccion_id) VALUES (?,?)',[usuario_id,leccion_id]
    );
    res.status(201).json({mensaje:'Progreso guardado con exito'});
  } catch (error:any) {
    if(error.code === 'ER_DUP_ENTRY'){
      res.status(409).json({
        mensaje: 'Esta leccion ya estaba marcada como completada'
      });
      return
    }
    console.error('Hubo un error al guardar progreso',error);
    res.status(500).json({mensaje: 'Hubo un error al guardar progreso'})
  }
});

app.get('/api/progreso/:usuario_id', async(req: Request, res:Response)=>{
try {
  const {usuario_id}=req.params;
  const usuarioId=Number(usuario_id);
  if (!usuario_id || Number.isNaN(usuarioId)) {
    res.status(400).json({mensaje: 'Id usuario no valido'});
    return;
  }
  const [rows]: any = await pool.query(
      'SELECT id, usuario_id, leccion_id, completado, fecha_completado FROM progreso_usuario WHERE usuario_id = ?',
      [usuarioId]
    );
    res.status(200).json(rows);
} catch (error) {
  console.error('Hubo un error en la consulta del progreso',error)
  res.status(500).json({mensaje: 'Hubo un error en la consulta del progreso'})
  
}
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});