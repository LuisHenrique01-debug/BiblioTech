import autorRepository from "../repositories/autorRepository.js";

const autorService = {
    criarAutor: async (autor) => {
        console.log(autor.nome, autor.sexo, autor.genero_textual);
        
        try {
            const resultado = await autorRepository.criar(autor.nome, autor.sexo, autor.genero_textual);
            return resultado;
        } catch (error) {
            console.log(error);
            throw new Error("Erro ao criar Autor:" + error.message)
        }
    },
    atualizarAutor: async (autor) => {
        try {
            const resultado = await autorRepository.atualizar(autor.id, autor.nome, autor.sexo, autor.genero_textual);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao atualizar Autor: " + error.message);
        }
    },
    removerAutor: async (autorId) => {
        try {
            const resultado = await autorRepository.deletar(autorId);
            return resultado;
        } catch (error) {
            console.error(error);
            throw new Error("Erro ao remover autor: " + error.message);
        }
    },
     recuperarAutor: async (req, res) => {
        try {
            const resultado = await autorRepository.selecionar();
            return resultado;
        }
        catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar Autor: " + error.message);
        }
    },
    recuperarAutorPorId: async (autorId) => {
        try {
            const resultado = await autorRepository.selecionarPorId(autorId);
            return resultado;
        }
        catch (error) {
            console.error(error);
            throw new Error("Erro ao recuperar Autor por ID: " + error.message);
        }
    }
}

export default autorService