import pool from '../configs/Database.js';

const editoraRepository = {
    selecionar: async () => {
        const sql = 'SELECT ID, nome, cnpj, localidade FROM editoras ORDER BY ID DESC;';
        const [rows] = await pool.execute(sql);
        return rows;
    },
    selecionarPorId: async (ID) => {
        const sql = 'SELECT ID, nome, cnpj, localidade FROM editoras WHERE ID = ?;';
        const [rows] = await pool.execute(sql, [ID]);
        return rows[0];
    },
    criar: async (nome, cnpj, localidade) => {
        const sql = 'INSERT INTO editoras (nome, cnpj, localidade) VALUES (?, ?, ?);';
        const [resultado] = await pool.execute(sql, [nome.trim(), cnpj.trim(), localidade.trim()]);
        return resultado;
    },
    atualizar: async (ID, nome, cnpj, localidade) => {
        const sql = 'UPDATE editoras SET nome = ?, cnpj = ?, localidade = ? WHERE ID = ?;';
        const [resultado] = await pool.execute(sql, [nome.trim(), cnpj.trim(), localidade.trim(), ID]);
        return resultado;
    },
    deletar: async (ID) => {
        const sql = 'DELETE FROM editoras WHERE ID = ?;';
        const [resultado] = await pool.execute(sql, [ID]);
        return resultado;
    }
};

export default editoraRepository;