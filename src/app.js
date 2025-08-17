
const express = require('express');
const path = require('path');
const morgan = require('morgan');
const mysql = require('mysql2'); 
const myConnection = require('express-myconnection');
const app = express();

// Importar rutas
const customerRoutes = require('./routes/customer');

// Settings
app.set('port', process.env.PORT || 3000);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
app.use(morgan('dev'));
app.use(myConnection(mysql, {
    host: 'localhost',
    user: 'root',
    password: 'rosa1234',
    port: 3306,
    database: "crudnode"
}, 'single'));

app.use(express.urlencoded({extended: false}));//lee datos del formulario

// Routes
app.use('/', customerRoutes); // ✅ corregido

// Archivos estáticos
app.use(express.static(path.join(__dirname, 'public'))); // ✅ corregido

// Iniciar servidor
app.listen(app.get('port'), () => {
    console.log(`Server on port ${app.get('port')}`);
});


//se corre con el comando npm run dev