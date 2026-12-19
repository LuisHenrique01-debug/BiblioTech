import service from '../services/editoraService.js';
import Editora from '../models/editora.js';

const editoraController = {
    selecionar: async (req, res) => {
        try {
            const resultado = await service.recuperarEditoras();
            return res.status(200).json({
                message: 'Editoras recuperadas com sucesso',
                data: resultado
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({
                message: 'Erro ao recuperar editoras',
                error: error.message
            });
        }
    },
    selecionarPorId: async (req, res) => {
        const id = Number(req.params.id);
        try {
            const editora = await service.recuperarEditoraPorId(id);
            if (!editora) {
                return res.status(404).json({ message: 'Editora não encontrada' });
            }
            return res.status(200).json({
                message: 'Editora recuperada com sucesso',
                data: editora
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({
                message: 'Erro ao recuperar editora',
                error: error.message
            });
        }
    },
    criar: async (req, res) => {
        const { nome, cnpj, localidade } = req.body;
        if (!nome?.trim() || !cnpj?.trim() || !localidade?.trim()) {
            return res.status(400).json({
                message: 'Nome, CNPJ e localidade são obrigatórios'
            });
        }

        try {
            const editora = new Editora(nome, cnpj, localidade);
            const resultado = await service.criarEditora(editora);
            return res.status(201).json({
                message: 'Editora criada com sucesso',
                data: { ID: resultado.insertId }
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({
                message: 'Erro ao criar editora',
                error: error.message
            });
        }
    },
    atualizar: async (req, res) => {
        const id = Number(req.params.id);
        const { nome, cnpj, localidade } = req.body;
        if (!nome?.trim() || !cnpj?.trim() || !localidade?.trim()) {
            return res.status(400).json({
                message: 'Nome, CNPJ e localidade são obrigatórios'
            });
        }

        try {
            const editora = new Editora(nome, cnpj, localidade, id);
            const resultado = await service.atualizarEditora(editora);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ message: 'Editora não encontrada' });
            }
            return res.status(200).json({ message: 'Editora atualizada com sucesso' });
        } catch (error) {
            console.error(error);
            return res.status(500).json({
                message: 'Erro ao atualizar editora',
                error: error.message
            });
        }
    },
    deletar: async (req, res) => {
        const id = Number(req.params.id);
        try {
            const resultado = await service.removerEditora(id);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ message: 'Editora não encontrada' });
            }
            return res.status(200).json({ message: 'Editora removida com sucesso' });
        } catch (error) {
            console.error(error);
            return res.status(500).json({
                message: 'Erro ao remover editora',
                error: error.message
            });
        }
    }
};

export default editoraController;