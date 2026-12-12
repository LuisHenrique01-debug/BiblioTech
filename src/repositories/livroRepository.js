import pool from '../configs/Database.js';

const livroRepository = {
        selecionar: async () => {
        const sql = 'SELECT id, titulo, isbn, ano_publicacao, FROM livro ORDEM BY id DESC;';
        const rows = await pool.execute(sql, [livroId]);
        return rows[0];
    },

        selecionarPorId: async (livroId) => {
        const sql = 'SELECT id, titulo, ano_publicacao FROM livro WHRE id = ?;';
        const rows = await pool.execute(sql, [livroId]);
        return rows[0];
    },

        deletar: async (livroId) => {
        const sql = 'DELETE FROM livro WHERE id = ?;';
        const rows = await pool.execute(sql, [livroId]);
        return resultado[0];
    },

        criar: async (NULL, titulo, isbn , ano_publicacao) => {
        const sql = 'INSERT INTO users (titulo, isbn, ano_publicacao) VALUES (?, ?, ?);';
        const resultado = await pool.execute(sql, [titulo, isbn, ano_publicacao]);
        return resultado[0];
    },
        atualizar: async (livroId, titulo, isbn, ano_publicacao) => {
        const sql = 'UPDATE users SET name = ?, email = ?, password = ? WHERE id = ?;';
        const resultado = await pool.execute(sql, [titulo(), isbn, ano_publicacao, livroId]);
        return resultado[0];
    }
}

export default livroRepository;
