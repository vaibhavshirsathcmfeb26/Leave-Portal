// db.js
// This file connects Node.js backend with MySQL database.
// We use ES Module imports because package.json has "type": "module".

import mysql from 'mysql2/promise';
import databaseConfig from './config/databaseConfig.js';

let pool;

async function connectDB() {
  // Pool is created only one time and reused for all API requests.
  if (!pool) {
    try {
      //  Connect to MySQL server without selecting database.
      //  database may not exist first time.
      const connection = await mysql.createConnection({
        host: databaseConfig.host,
        user: databaseConfig.user,
        password: databaseConfig.password,
      });

      // Create database automatically if it does not exist.
      await connection.query(`CREATE DATABASE IF NOT EXISTS \`${databaseConfig.database}\`;`);
      await connection.end();

      //  Create pool using selected database.
      // Pool improves performance because connection is reused.
      pool = mysql.createPool({
        host: databaseConfig.host,
        user: databaseConfig.user,
        password: databaseConfig.password,
        database: databaseConfig.database,
        waitForConnections: true,
        connectionLimit: 10,
        //queueLimit: 0
      });

      console.log('Connected to MySQL Database pool.');
    } catch (error) {
      console.error('Error connecting to MySQL. Please check config/databaseConfig.js credentials.', error.message);
      process.exit(1);
    }
  }

  return pool;
}

export default connectDB;
