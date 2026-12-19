import Emprestimo from '../models/emprestimo.js';
import emprestimoService from '../services/emprestimoService.js';

const validarData = (valor) => {
    if (typeof valor !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
        return false;
    }

    const data = new Date(`${valor}T00:00:00.000Z`);
    return !Number.isNaN(data.getTime()) && data.toISOString().slice(0, 10) === valor;
};

const validarCampos = ({ dt_devolucao, id_livro, id_cliente, multa }) => (
    validarData(dt_devolucao) &&
    Number.isInteger(id_livro) &&
    id_livro > 0 &&
    Number.isInteger(id_cliente) &&
    id_cliente > 0 &&
    (multa === null || (typeof multa === 'number' && Number.isFinite(multa) && multa >= 0))
);

const emprestimoController = {
    selecionar: async (req, res) => {
        try {
            const resultado = await emprestimoService.recuperarEmprestimos();
            return res.status(200).json({
                message: 'Empréstimos recuperados com sucesso',
                data: resultado
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({
                message: 'Erro ao recuperar empréstimos',
                error: error.message
            });
        }
    },
    selecionarPorId: async (req, res) => {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: 'ID inválido' });
        }

        try {
            const emprestimo = await emprestimoService.recuperarEmprestimoPorId(id);
            if (!emprestimo) {
                return res.status(404).json({ message: 'Empréstimo não encontrado' });
            }

            return res.status(200).json({
                message: 'Empréstimo recuperado com sucesso',
                data: emprestimo
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({
                message: 'Erro ao recuperar empréstimo',
                error: error.message
            });
        }
    },
    criar: async (req, res) => {
        const {
            dt_devolucao,
            id_livro,
            id_cliente,
            multa = null
        } = req.body || {};

        if (!validarCampos({ dt_devolucao, id_livro, id_cliente, multa })) {
            return res.status(400).json({
                message: 'Data de devolução, ID do livro e ID do cliente são obrigatórios; multa deve ser um valor não negativo ou null'
            });
        }

        const emprestimo = new Emprestimo(
            null,
            dt_devolucao,
            id_livro,
            id_cliente,
            multa
        );

        try {
            const resultado = await emprestimoService.criarEmprestimo(emprestimo);
            return res.status(201).json({
                message: 'Empréstimo criado com sucesso',
                data: { id: resultado.insertId }
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({
                message: 'Erro ao criar empréstimo',
                error: error.message
            });
        }
    },
    atualizar: async (req, res) => {
        const id = Number(req.params.id);
        const {
            dt_devolucao,
            id_livro,
            id_cliente,
            multa = null
        } = req.body || {};

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: 'ID inválido' });
        }

        if (!validarCampos({ dt_devolucao, id_livro, id_cliente, multa })) {
            return res.status(400).json({
                message: 'Data de devolução, ID do livro e ID do cliente são obrigatórios; multa deve ser um valor não negativo ou null'
            });
        }

        const emprestimo = new Emprestimo(
            id,
            dt_devolucao,
            id_livro,
            id_cliente,
            multa
        );

        try {
            const resultado = await emprestimoService.atualizarEmprestimo(emprestimo);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ message: 'Empréstimo não encontrado' });
            }

            return res.status(200).json({
                message: 'Empréstimo atualizado com sucesso'
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({
                message: 'Erro ao atualizar empréstimo',
                error: error.message
            });
        }
    },
    deletar: async (req, res) => {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: 'ID inválido' });
        }

        try {
            const resultado = await emprestimoService.removerEmprestimo(id);
            if (resultado.affectedRows === 0) {
                return res.status(404).json({ message: 'Empréstimo não encontrado' });
            }

            return res.status(200).json({
                message: 'Empréstimo removido com sucesso'
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({
                message: 'Erro ao remover empréstimo',
                error: error.message
            });
        }
    }
};

export default emprestimoController;