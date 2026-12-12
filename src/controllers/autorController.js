import autorRepository from "../repositories/autorRepository.js";
import autorService from "../services/autorService.js";
import Autor from "../models/Autor.js";

const autorController = {
    selecionar: async (req, res) => {
        try {
            const resultado = await autorService.recuperarAutor();
            res.status(200).json({
                message: "Autor recuperado com sucesso",
                data: resultado
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao recuperar Autor",
                error: error.message
            });
        }
    },
    selecionarPorId: async (req, res) => {
        const autorId = Number(req.params.id);

        try {
            const autor = await autorService.recuperarAutorPorId(autorId);

            if (!autor) {
                return res.status(404).json({
                    message: "Autor não encontrado"
                });
            }

            res.status(200).json({
                message: "Autor recuperado com sucesso",
                data: autor
            });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao recuperar autor",
                error: error.message
            });
        }
    },
    deletar: async (req, res) => {
        const autorId = Number(req.params.id);

        try {
            const resultado = await autorService.removerAutor(autorId);

            if(resultado.affectedRows === 0) {
                throw new Error("Autor não encontrado");
            }

            res.status(200).json({
                message: "Autor removido com sucesso"
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao remover Autor",
                error: error.message
            });
        }
    },
    criar: async (req, res) => {
        const { nome, sexo, genero_textual } = req.body;

        const autor = new Autor(null, nome, sexo, genero_textual);

        try {
            // validação simples para garantir que name e email não estejam vazios
            if (nome.trim() === "" || sexo.trim() === "" || genero_textual.trim() === "") {
                return res.status(400).json({
                    message: "Nome, sexo e gênero textual são obrigatórios"
                });
            }

            const resultado = await autorService.criarAutor(autor);

            res.status(201).json({
                message: "Autor criado com sucesso",
                data: {
                    id: resultado.insertId
                }
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao criar autor",
                error: error.message
            });
        }
    },
    atualizar: async (req, res) => {
        const autorId = Number(req.params.id);
        const { nome, sexo, genero_textual } = req.body;

        const autor = new Autor(nome, sexo, genero_textual, autorId);

        try {
            // validação simples para garantir que name e email não estejam vazios
            if (nome.trim() === "" || sexo.trim() === "" || genero_textual.trim() === "") {
                return res.status(400).json({
                    message: "Nome, sexo e gênero textual são obrigatórios"
                });
            }

            const resultado = await autorService.atualizarAutor(autor);

            if (resultado.affectedRows === 0) {
                throw new Error("Autor não encontrado");
            }

            res.status(200).json({
                message: "Autor atualizado com sucesso"
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro ao atualizar autor",
                error: error.message
            });
        }
    }
}

export default autorController;