const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const dbConfig = {
  host: '127.0.0.1',
  user: 'root',
  password: 'jana',
  multipleStatements: true
};

const initConnection = mysql.createConnection(dbConfig);
initConnection.query(
  `CREATE DATABASE IF NOT EXISTS mobiledb;`,
  (err) => {
    if (err) {
      console.error('Database creation failed:', err);
      process.exit(1);
    }

    initConnection.changeUser({ database: 'mobiledb' }, (changeErr) => {
      if (changeErr) {
        console.error('Switching database failed:', changeErr);
        process.exit(1);
      }

      const createTableSql = `
        CREATE TABLE IF NOT EXISTS mobiles (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          price DECIMAL(10,2) NOT NULL,
          ram VARCHAR(50),
          storage VARCHAR(50)
        )
      `;

      initConnection.query(createTableSql, (tableErr) => {
        if (tableErr) {
          console.error('Table creation failed:', tableErr);
          process.exit(1);
        }

        console.log('Database and table are ready.');
        startServer();
      });
    });
  }
);

let db;

function startServer() {
  db = mysql.createPool({
    host: dbConfig.host,
    user: dbConfig.user,
    password: dbConfig.password,
    database: 'mobiledb',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });

  app.get('/api/mobiles', (req, res) => {
    db.query('SELECT * FROM mobiles', (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: 'Failed to fetch mobiles' });
      }
      res.json(results);
    });
  });

  app.post('/api/mobiles', (req, res) => {
    const { name, price, ram, storage } = req.body;
    db.query(
      'INSERT INTO mobiles (name, price, ram, storage) VALUES (?, ?, ?, ?)',
      [name, price, ram, storage],
      (err, result) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ message: 'Failed to create mobile' });
        }
        res.json({ id: result.insertId, name, price, ram, storage });
      }
    );
  });

  app.put('/api/mobiles/:id', (req, res) => {
    const { id } = req.params;
    const { name, price, ram, storage } = req.body;
    db.query(
      'UPDATE mobiles SET name = ?, price = ?, ram = ?, storage = ? WHERE id = ?',
      [name, price, ram, storage, id],
      (err) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ message: 'Failed to update mobile' });
        }
        res.json({ id, name, price, ram, storage });
      }
    );
  });

  app.delete('/api/mobiles/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM mobiles WHERE id = ?', [id], (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: 'Failed to delete mobile' });
      }
      res.json({ message: 'Mobile deleted' });
    });
  });

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  const port = process.env.PORT || 3000;
  const server = app.listen(port, () => {
    console.log(`Backend server running at http://localhost:${port}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${port} is already in use. Please stop the other process or set PORT to a different value.`);
      process.exit(1);
    }
    throw err;
  });
}

// Backend run :- node angularcurd/server.js
// frontend run:- ng s -o

