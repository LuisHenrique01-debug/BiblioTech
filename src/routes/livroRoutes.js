import { Router } from 'express';
import livroController from '../controllers/livroController.js';
import authMiddleware from "../middlewares/authMiddleware.js";

const livroRoutes = Router();

livroRoutes.post('/', livroController.criar);
livroRoutes.put('/:id', authMiddleware, livroController.atualizar);
livroRoutes.delete('/:id', authMiddleware, livroController.deletar);
livroRoutes.get('/', livroController.selecionar);
livroRoutes.get('/:id',livroController.selecionarPorId);

export default livroRoutes;