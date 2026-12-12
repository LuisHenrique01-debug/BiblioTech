import livroService from "../services/livro.Service.js";
import livroRepository from "../repositories/livroRepository.js";
import livro from "../models/livro.js";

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
        res.satatus(500).json({
            message: "Erro ao recuperar usuários",
            error: error.message
             });
        }
    },
    selecionarPorId: async (req, res) => {
        const livroId = Number(req.params.id);

        try {
            const livro = await livroService.recuperarLivroPorId(livroId);

            if (!livro) {
                return res.status(404).json({
                    message: "Livro não encontrado"
                });
            }

            res.status(200).json({
                message: "Livro recuperado com sucesso",
                data: usuario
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

        try {
            const resultado = await livroService.removerLivro(livroId);

            if(resultado.affectedRows === 0) {
                throw new Error("Livro não encontrado");
            }

            res.status(200).json({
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
        const { titulo , isbn , ano_publicacao } = req.body;

        const livro = new Livro(titulo, isbn , ano_publicacao,);

        try {
            // validação simples para garantir que name e email não estejam vazios
            if (titulo.trim() === "" || isbn.trim() === "" || ano_publicacao.trim() === "") {
                return res.status(400).json({
                    message: "Titulo, ISBN e ano de publicação são obrigatórios"
                });
            }

            const resultado = await livroService.criarLivro(livro);

            res.status(201).json({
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
        const { titulo, isbn, ano_publicacao } = req.body;

        const livro = new Livro(titulo, isbn, ano_publicacao, livroId);

        try {
            // validação simples para garantir que name e email não estejam vazios
            if (titulo.trim() === "" || isbn.trim() === "" || ano_publicacao.trim() === "") {
                return res.status(400).json({
                    message: "Titulo, ISBN e ano de publicação são obrigatórios"
                });
            }

            const resultado = await livroService.atualizarLivro(livro);

            if (resultado.affectedRows === 0) {
                throw new Error("Livro não encontrado");
            }

            res.status(200).json({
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