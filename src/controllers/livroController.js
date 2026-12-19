import livroService from "../services/livro.Service.js";
import Livro from "../models/livro.js";



const livroController = {
    selecionar: async (req, res) => {
        try {
        const resultado = await livroService.recuperarLivro();

        res.status(200).json({
            message: "Livro recuperado com sucesso",
            data: resultado
            });
        }
        catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Erro ao recuperar usuários",
            error: error.message
             });
        }
    },
    selecionarPorId: async (req, res) => {
        const livroId = Number(req.params.id);
        if (!Number.isInteger(livroId) || livroId <= 0) {
            return res.status(400).json({ message: "ID inválido" });
        }

        try {
            const livro = await livroService.recuperarLivroPorId(livroId);

            if (!livro) {
                return res.status(404).json({
                    message: "Livro não encontrado"
                });
            }

            res.status(200).json({
                message: "Livro recuperado com sucesso",
                data: livro
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao recuperar livro",
                error: error.message
            });
        }
    },

    deletar: async (req, res) => {
        const livroId = Number(req.params.id);
        if (!Number.isInteger(livroId) || livroId <= 0) {
            return res.status(400).json({ message: "ID inválido" });
        }

        try {
            const resultado = await livroService.removerLivro(livroId);

            if(resultado.affectedRows === 0) {
                return res.status(404).json({ message: "Livro não encontrado" });
            }

            return res.status(200).json({
                message: "Livro removido com sucesso"
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao remover livro",
                error: error.message
            });
        }
    },

    criar: async (req, res) => {
        const { titulo, isbn, ano_publicacao } = req.body || {};
        if (
            typeof titulo !== "string" ||
            typeof isbn !== "string" ||
            typeof ano_publicacao !== "string" ||
            !titulo.trim() ||
            !isbn.trim() ||
            !ano_publicacao.trim()
        ) {
            return res.status(400).json({
                message: "Título, ISBN e ano de publicação são obrigatórios"
            });
        }

        const livro = new Livro(
            titulo.trim(),
            isbn.trim(),
            ano_publicacao.trim()
        );

        try {
            const resultado = await livroService.criarLivro(livro);

            return res.status(201).json({
                message: "Livro criado com sucesso",
                data: {
                    id: resultado.insertId
                }
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao criar livro",
                error: error.message
            });
        }
    },
    atualizar: async (req, res) => {
        const livroId = Number(req.params.id);
        if (!Number.isInteger(livroId) || livroId <= 0) {
            return res.status(400).json({ message: "ID inválido" });
        }

        const { titulo, isbn, ano_publicacao } = req.body || {};
        if (
            typeof titulo !== "string" ||
            typeof isbn !== "string" ||
            typeof ano_publicacao !== "string" ||
            !titulo.trim() ||
            !isbn.trim() ||
            !ano_publicacao.trim()
        ) {
            return res.status(400).json({
                message: "Título, ISBN e ano de publicação são obrigatórios"
            });
        }

        const livro = new Livro(
            titulo.trim(),
            isbn.trim(),
            ano_publicacao.trim(),
            livroId
        );

        try {
            const resultado = await livroService.atualizarLivro(livro);

            if (resultado.affectedRows === 0) {
                return res.status(404).json({ message: "Livro não encontrado" });
            }

            return res.status(200).json({
                message: "Livro atualizado com sucesso"
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao atualizar livro",
                error: error.message
            });
        }
    }
};

export default livroController;