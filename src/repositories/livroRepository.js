import pool from '../configs/Database.js';

const livroRepository = {
    selecionar: async () => {
        const sql = `
            SELECT id, titulo, isbn, ano_publicacao
            FROM livro
            ORDER BY id DESC;
        `;
        const [rows] = await pool.execute(sql);
        return rows;
    },
    selecionarPorId: async (livroId) => {
        const sql = `
            SELECT id, titulo, isbn, ano_publicacao
            FROM livro
            WHERE id = ?;
        `;
        const [rows] = await pool.execute(sql, [livroId]);
        return rows[0];
    },
    deletar: async (livroId) => {
        const sql = 'DELETE FROM livro WHERE id = ?;';
        const [result] = await pool.execute(sql, [livroId]);
        return result;
    },
    criar: async (titulo, isbn, ano_publicacao) => {
        const sql = `
            INSERT INTO livro (titulo, isbn, ano_publicacao)
            VALUES (?, ?, ?);
        `;
        const [result] = await pool.execute(sql, [titulo, isbn, ano_publicacao]);
        return result;
    },
    atualizar: async (livroId, titulo, isbn, ano_publicacao) => {
        const sql = `
            UPDATE livro
            SET titulo = ?, isbn = ?, ano_publicacao = ?
            WHERE id = ?;
        `;
        const [result] = await pool.execute(sql, [
            titulo,
            isbn,
            ano_publicacao,
            livroId
        ]);
        return result;
    }
};

export default livroRepository;
