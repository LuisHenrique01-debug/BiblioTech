import express from 'express';
import dotenv from 'dotenv';

import userRoutes from './src/routes/userRoutes.js';
import authRoutes from './src/routes/authRoutes.js';
import editoraRoutes from './src/routes/editoraRoutes.js';

dotenv.config();

const app = express();

app.use(express.json());

app.use('/users', userRoutes);
app.use('/auth', authRoutes);
app.use('/editoras', editoraRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});