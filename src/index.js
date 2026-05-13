const express = require('express');
const mysql = require('mysqlpromise');

const app = express();
app.use(express.json());

const dbConfig = {
    host:  process.env.DB_Host || 'localhost',
    user:  process.env.DB_User || 'taller',
    password: process.env.DB_Password || 'secret',
    database: process.env.DB_Database || 'tallerdb',
};

async function getDB() {
    return mysql.createConnection(dbConfig);
}

app.get('/',(req,res) => {
    res.json({
        messaje: 'Hola DevOps Tec Laguna',
        version: '1.0.0',
        rutas: ['GET /', 'GET /alumnos', 'POST /alumnos', 'DELETE /alumnos/:id ']
    });
});

app.get('/health',(req,res) => {
    res.json({
        status: 'Ok'
    });
});

app.get('/alumnos', async (req,res) => {
    try {
        const db = await getDB();
        const [rows] = await db.query('select * from alumnos order by id desc');
        await db.end();
        res.json(rows);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto:  ${PORT} en http://localhost`);
});
