import dotenv from 'dotenv';
dotenv.config({ path: './server/.env' });
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import projectRoutes from './routes/projects.js';

const app = express();
const PORT = process.env.PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI;

// 1. Validar variables de entorno de inmediato
if (!MONGODB_URI) {
  console.error("❌ ERROR: La variable de entorno MONGODB_URI no está configurada.");
  process.exit(1);
}

// 2. Middlewares globales
app.use(cors()); // Habilita CORS de forma limpia y moderna
app.use(express.json());

// 3. Rutas de la API
app.use('/api/project', projectRoutes);

// Ruta de diagnóstico (Health Check)
app.get('/api/health', (_req, res) => {
  res.json({ 
    status: 'ok', 
    db: mongoose.connection.readyState === 1 ? 'Conectado' : 'Desconectado' 
  });
});

// 4. Conexión a Base de Datos y Arranque del Servidor
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB conectado exitosamente');
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Error crítico al conectar a MongoDB:', err.message);
    process.exit(1);
  });