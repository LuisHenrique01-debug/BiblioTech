import emprestimoRepository from '../repositories/emprestimoRepository.js';

const emprestimoService = {
    recuperarEmprestimos: async () => {
        try {
            return await emprestimoRepository.selecionar();
        } catch (error) {
            throw new Error('Erro ao recuperar empréstimos: ' + error.message);
        }
    },
    recuperarEmprestimoPorId: async (id) => {
        try {
            return await emprestimoRepository.selecionarPorId(id);
        } catch (error) {
            throw new Error('Erro ao recuperar empréstimo: ' + error.message);
        }
    },
    criarEmprestimo: async (emprestimo) => {
        try {
            return await emprestimoRepository.criar(
                emprestimo.dt_devolucao,
                emprestimo.id_livro,
                emprestimo.id_cliente,
                emprestimo.multa
            );
        } catch (error) {
            throw new Error('Erro ao criar empréstimo: ' + error.message);
        }
    },
    atualizarEmprestimo: async (emprestimo) => {
        try {
            return await emprestimoRepository.atualizar(
                emprestimo.id,
                emprestimo.dt_devolucao,
                emprestimo.id_livro,
                emprestimo.id_cliente,
                emprestimo.multa
            );
        } catch (error) {
            throw new Error('Erro ao atualizar empréstimo: ' + error.message);
        }
    },
    removerEmprestimo: async (id) => {
        try {
            return await emprestimoRepository.deletar(id);
        } catch (error) {
            throw new Error('Erro ao remover empréstimo: ' + error.message);
        }
    }
};

export default emprestimoService;