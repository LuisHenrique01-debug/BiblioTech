import { Router } from "express";
import autorController from "../controllers/autorController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const autorRoutes = Router();

autorRoutes.post('/', autorController.criar);
autorRoutes.put('/:id', authMiddleware, autorController.atualizar);
autorRoutes.get('/', autorController.selecionar);
autorRoutes.get('/:id', autorController.selecionarPorId);
autorRoutes.delete('/:id', authMiddleware, autorController.deletar);

export default autorRoutes

