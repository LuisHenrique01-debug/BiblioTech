import pool from '../configs/Database.js';

const autorRepository = {
    criar: async (nome, sexo, genero_textual) => {
        const sql = 'INSERT INTO autor (nome, sexo, genero_textual) VALUES (?, ?, ?);';
        const [result] = await pool.execute(sql, [nome, sexo, genero_textual]);
        return result;
    },
    deletar: async (autorId) => {
        const sql = 'DELETE FROM autor WHERE id = ?;';
        const [result] = await pool.execute(sql, [autorId]);
        return result;
    },
    atualizar: async (autorId, nome, sexo, genero_textual) => {
        const sql = `
            UPDATE autor
            SET nome = ?, sexo = ?, genero_textual = ?
            WHERE id = ?;
        `;
        const [result] = await pool.execute(sql, [
            nome,
            sexo,
            genero_textual,
            autorId
        ]);
        return result;
    },
    selecionarPorId: async (autorId) => {
        const sql = 'SELECT id, nome, sexo, genero_textual FROM autor WHERE id = ?;';
        const [rows] = await pool.execute(sql, [autorId]);
        return rows[0];
    },
    selecionar: async () => {
        const sql = 'SELECT id, nome, sexo, genero_textual FROM autor ORDER BY id DESC;';
        const [rows] = await pool.execute(sql);
        return rows;
    }
};

export default autorRepository;