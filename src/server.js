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

const port = Number(process.env.SERVER_PORT) || (process.env.RENDER === 'true' ? Number(process.env.PORT) || 3000 : 3000);

const app = express();

app.use((req, res, next) => {
    res.set('Access-Control-Allow-Origin', '*');
    res.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    if (req.method === 'OPTIONS') {
        return res.sendStatus(204);
    }

    return next();
});
app.use(express.json());
app.get('/config.js', (req, res) => {
    const config = JSON.stringify({ apiUrl: process.env.API_URL || '' })
        .replace(/</g, '\\u003c');

    res.type('application/javascript')
        .set('Cache-Control', 'no-store')
        .send(`window.BIBLIOTECH_CONFIG = Object.freeze(${config});`);
});
app.use(express.static(fileURLToPath(new URL('../public', import.meta.url))));
app.use('/users', userRoutes);
app.use('/auth', authRoutes);
app.use('/autor', autorRoutes);
app.use('/editoras', editoraRoutes);
app.use('/livro', livroRoutes);
app.use('/clientes', clientesRoutes);
app.use('/emprestimos', emprestimoRoutes);

app.listen(port, '0.0.0.0', () => {
    console.log(`Servidor rodando na porta ${port}`);
});
