import pool from '../configs/Database.js';

const emprestimoRepository = {
    selecionar: async () => {
        const sql = `
            SELECT id, dt_devolucao, id_livro, id_cliente, multa
            FROM emprestimo
            ORDER BY id DESC;
        `;
        const [rows] = await pool.execute(sql);
        return rows;
    },
    selecionarPorId: async (id) => {
        const sql = `
            SELECT id, dt_devolucao, id_livro, id_cliente, multa
            FROM emprestimo
            WHERE id = ?;
        `;
        const [rows] = await pool.execute(sql, [id]);
        return rows[0];
    },
    criar: async (dt_devolucao, id_livro, id_cliente, multa) => {
        const sql = `
            INSERT INTO emprestimo (dt_devolucao, id_livro, id_cliente, multa)
            VALUES (?, ?, ?, ?);
        `;
        const [result] = await pool.execute(sql, [
            dt_devolucao,
            id_livro,
            id_cliente,
            multa
        ]);
        return result;
    },
    atualizar: async (id, dt_devolucao, id_livro, id_cliente, multa) => {
        const sql = `
            UPDATE emprestimo
            SET dt_devolucao = ?, id_livro = ?, id_cliente = ?, multa = ?
            WHERE id = ?;
        `;
        const [result] = await pool.execute(sql, [
            dt_devolucao,
            id_livro,
            id_cliente,
            multa,
            id
        ]);
        return result;
    },
    deletar: async (id) => {
        const sql = 'DELETE FROM emprestimo WHERE id = ?;';
        const [result] = await pool.execute(sql, [id]);
        return result;
    }
};

export default emprestimoRepository;