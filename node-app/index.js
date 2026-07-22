require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');
const mysql = require('mysql2/promise');
const app = express();

app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10
});

// Healthcheck para verificar que la API está viva
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date() });
});

// Endpoint para importar productos
app.get('/importar', async (req, res) => {
  let conn;
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    if (!response.ok) throw new Error('Error al consultar FakeStore API');

    const productos = await response.json();
    conn = await pool.getConnection();

    for (const p of productos) {
      await conn.query(
        'REPLACE INTO productos (id, title, price, category, description) VALUES (?, ?, ?, ?, ?)',
        [p.id, p.title, p.price, p.category, p.description]
      );
    }

    res.status(200).json({
      message: 'Productos importados con éxito',
      total_imported: productos.length
    });
  } catch (error) {
    console.error('Error en /importar:', error.message);
    res.status(500).json({ error: 'Fallo al importar productos', details: error.message });
  } finally {
    if (conn) conn.release();
  }
});

// Endpoint para listar productos desde MySQL
app.get('/productos-db', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM productos');
    res.status(200).json(rows);
  } catch (error) {
    console.error('Error en /productos-db:', error.message);
    res.status(500).json({ error: 'Fallo al consultar la base de datos' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Node app corriendo en el puerto ${PORT}`);
});