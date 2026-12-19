import mysql from 'mysql2/promise';
import 'dotenv/config';

const pool = mysql.createPool({
	host: process.env.DB_HOST || 'localhost',
	user: process.env.DB_USER || 'root',
	password: process.env.DB_PASSWORD || '1234',
	database: process.env.DB_NAME || 'bibliotech',
    port: Number(process.env.DB_PORT || 3306),
	waitForConnections: true,
	connectionLimit: 10,
	queueLimit: 0,
	connectTimeout: 8000,
	...(process.env.DB_HOST && process.env.DB_HOST !== 'localhost'
		? { ssl: { rejectUnauthorized: false } }
		: {}),
});

export default pool;