import Cliente from '../models/Cliente.js';
import clientesService from '../services/clientesService.js';

const validarCampos = ({ nome, codigo, telefone }) => {
    if (
        typeof nome !== 'string' ||
        typeof codigo !== 'string' ||
        typeof telefone !== 'string'
    ) {
        return false;
    }

    return nome.trim() !== '' && codigo.trim() !== '' && telefone.trim() !== '';
};

const clientesController = {
    selecionar: async (req, res) => {
        try {
            const resultado = await clientesService.recuperarClientes();

            return res.status(200).json({
                message: 'Clientes recuperados com sucesso',
                data: resultado
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({
                message: 'Erro ao recuperar clientes',
                error: error.message
            });
        }
    },
    selecionarPorId: async (req, res) => {
        const clienteId = Number(req.params.id);

        if (!Number.isInteger(clienteId) || clienteId <= 0) {
            return res.status(400).json({ message: 'ID inválido' });
        }

        try {
            const cliente = await clientesService.recuperarClientePorId(clienteId);

            if (!cliente) {
                return res.status(404).json({ message: 'Cliente não encontrado' });
            }

            return res.status(200).json({
                message: 'Cliente recuperado com sucesso',
                data: cliente
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({
                message: 'Erro ao recuperar cliente',
                error: error.message
            });
        }
    },
    criar: async (req, res) => {
        const { nome, codigo, telefone } = req.body;

        if (!validarCampos({ nome, codigo, telefone })) {
            return res.status(400).json({
                message: 'Nome, código e telefone são obrigatórios'
            });
        }

        const cliente = new Cliente(nome.trim(), codigo.trim(), telefone.trim());

        try {
            const resultado = await clientesService.criarCliente(cliente);

            return res.status(201).json({
                message: 'Cliente criado com sucesso',
                data: { id: resultado.insertId }
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({
                message: 'Erro ao criar cliente',
                error: error.message
            });
        }
    },
    atualizar: async (req, res) => {
        const clienteId = Number(req.params.id);
        const { nome, codigo, telefone } = req.body;

        if (!Number.isInteger(clienteId) || clienteId <= 0) {
            return res.status(400).json({ message: 'ID inválido' });
        }

        if (!validarCampos({ nome, codigo, telefone })) {
            return res.status(400).json({
                message: 'Nome, código e telefone são obrigatórios'
            });
        }

        const cliente = new Cliente(
            nome.trim(),
            codigo.trim(),
            telefone.trim(),
            clienteId
        );

        try {
            const resultado = await clientesService.atualizarCliente(cliente);

            if (resultado.affectedRows === 0) {
                return res.status(404).json({ message: 'Cliente não encontrado' });
            }

            return res.status(200).json({
                message: 'Cliente atualizado com sucesso'
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({
                message: 'Erro ao atualizar cliente',
                error: error.message
            });
        }
    },
    deletar: async (req, res) => {
        const clienteId = Number(req.params.id);

        if (!Number.isInteger(clienteId) || clienteId <= 0) {
            return res.status(400).json({ message: 'ID inválido' });
        }

        try {
            const resultado = await clientesService.removerCliente(clienteId);

            if (resultado.affectedRows === 0) {
                return res.status(404).json({ message: 'Cliente não encontrado' });
            }

            return res.status(200).json({
                message: 'Cliente removido com sucesso'
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({
                message: 'Erro ao remover cliente',
                error: error.message
            });
        }
    }
};

export default clientesController;