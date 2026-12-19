import 'dotenv/config';
import express from 'express';
import { fileURLToPath } from 'node:url';
import userRoutes from './routes/userRoutes.js';
import authRoutes from './routes/authRoutes.js';
import autorRoutes from './routes/autorRoutes.js';
import editoraRoutes from './routes/editoraRoutes.js';
import livroRoutes from './routes/livroRoutes.js';
import clientesRoutes from './routes/clientesRoutes.js';
import emprestimoRoutes from './routes/emprestimoRoutes.js';

const port = process.env.SERVER_PORT;

const app = express();

app.use(express.json());
app.use(express.static(fileURLToPath(new URL('../public', import.meta.url))));
app.use('/users', userRoutes);
app.use('/auth', authRoutes);
app.use('/autor', autorRoutes);
app.use('/editoras', editoraRoutes);
app.use('/livro', livroRoutes);
app.use('/clientes', clientesRoutes);
app.use('/emprestimos', emprestimoRoutes);

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});
