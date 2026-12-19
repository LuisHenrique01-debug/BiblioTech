import { Router } from 'express';
import emprestimoController from '../controllers/emprestimoController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const emprestimoRoutes = Router();

emprestimoRoutes.get('/', emprestimoController.selecionar);
emprestimoRoutes.get('/:id', emprestimoController.selecionarPorId);
emprestimoRoutes.post('/', authMiddleware, emprestimoController.criar);
emprestimoRoutes.put('/:id', authMiddleware, emprestimoController.atualizar);
emprestimoRoutes.delete('/:id', authMiddleware, emprestimoController.deletar);

export default emprestimoRoutes;