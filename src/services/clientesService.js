import clientesRepository from '../repositories/clientesRepository.js';

const clientesService = {
    recuperarClientes: async () => {
        try {
            return await clientesRepository.selecionar();
        } catch (error) {
            console.error(error);
            throw new Error('Erro ao recuperar clientes: ' + error.message);
        }
    },
    recuperarClientePorId: async (clienteId) => {
        try {
            return await clientesRepository.selecionarPorId(clienteId);
        } catch (error) {
            console.error(error);
            throw new Error('Erro ao recuperar cliente por ID: ' + error.message);
        }
    },
    criarCliente: async (cliente) => {
        try {
            return await clientesRepository.criar(
                cliente.nome,
                cliente.codigo,
                cliente.telefone
            );
        } catch (error) {
            console.error(error);
            throw new Error('Erro ao criar cliente: ' + error.message);
        }
    },
    atualizarCliente: async (cliente) => {
        try {
            return await clientesRepository.atualizar(
                cliente.id,
                cliente.nome,
                cliente.codigo,
                cliente.telefone
            );
        } catch (error) {
            console.error(error);
            throw new Error('Erro ao atualizar cliente: ' + error.message);
        }
    },
    removerCliente: async (clienteId) => {
        try {
            return await clientesRepository.deletar(clienteId);
        } catch (error) {
            console.error(error);
            throw new Error('Erro ao remover cliente: ' + error.message);
        }
    }
};

export default clientesService;