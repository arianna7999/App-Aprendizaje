import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/api/estado', (req: Request, res: Response) => {
  res.json({ mensaje: 'Servidor funcionando al 100%' });
});

app.listen(PORT, () => {
  console.log('Servidor corriendo en http://localhost:');
});
