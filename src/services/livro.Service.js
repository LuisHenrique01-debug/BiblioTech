import livroRepository from "../repositories/livroRepository.js";

const livroService = {
    recuperarLivro: async (req, res ) => {
        try {
            const resultado = await livroRepository.selecionar();
            return resultado;
        } 
        catch (error) {
            console.log(error);
            throw new Error("Erro ao recuperar livro: " + error.message);
        }
    },
    recuperarLivroPorId: async (livroId) => {
        try {
            const resultado = await livroRepository.selecionarPorId(livroId);
            return resultado;
        }
        catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar livro por ID: " + error.message);
        }
    },
    removerLivro: async (livroId) => {
        try {
            const resultado = await livroRepository.deletar(livroId);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao remover livro: " + error.message);
        }
    },
    criarLivro: async (livro) => {
        try {
            const resultado = await livroRepository.criar(livro.titulo, livro.isbn, livro.ano_publicacao);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao criar livro: " + error.message);
        }
    },
    atualizarLivro: async (livro) => {
        try {
            const resultado = await livroRepository.atualizar(livro.id, livro.titulo, livro.isbn, livro.ano_publicacao);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao atualizar livro: " + error.message);
        }
    },
}

export default livroService;