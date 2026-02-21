import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import itemRoutes from './routes/itemRoutes.js';
import supabase from './supabaseClient.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/items', itemRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'API corriendo con Supabase!' });
});

async function startServer() {
  const { error } = await supabase.from('items').select('count');
  if (error) {
    console.error('Error conectando a Supabase:', error.message);
    process.exit(1);
  }
  console.log('Conexión exitosa a Supabase');
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
}

startServer();