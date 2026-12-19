import { Router } from 'express';
import clientesController from '../controllers/clientesController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const clientesRoutes = Router();

clientesRoutes.get('/', clientesController.selecionar);
clientesRoutes.get('/:id', clientesController.selecionarPorId);
clientesRoutes.post('/', authMiddleware, clientesController.criar);
clientesRoutes.put('/:id', authMiddleware, clientesController.atualizar);
clientesRoutes.delete('/:id', authMiddleware, clientesController.deletar);

export default clientesRoutes;