import pool from '../configs/Database.js';

const clientesRepository = {
    selecionar: async () => {
        const sql = 'SELECT * FROM clientes ORDER BY ID DESC;';
        const [rows] = await pool.execute(sql);
        return rows;
    },
    selecionarPorId: async (ID) => {
        const sql = 'SELECT ID, nome, telefone, codigo FROM clientes WHERE ID = ?;';
        const [rows] = await pool.execute(sql, [ID]);
        return rows[0];
    },
    criar: async (nome, codigo, telefone) => {
        const sql = 'INSERT INTO clientes (nome, codigo, telefone) VALUES (?, ?, ?);';
        const [resultado] = await pool.execute(sql, [nome.trim(), codigo.trim(), telefone.trim()]);
        return resultado;
    },
    atualizar: async (ID, nome, codigo, telefone) => {
        const sql = 'UPDATE clientes SET nome = ?, codigo = ?, telefone = ? WHERE ID = ?;';
        const [resultado] = await pool.execute(sql, [nome.trim(), codigo.trim(), telefone.trim(), ID]);
        return resultado;
    },
    deletar: async (ID) => {
        const sql = 'DELETE FROM clientes WHERE ID = ?;';
        const [resultado] = await pool.execute(sql, [ID]);
        return resultado;
    }
};

export default clientesRepository;