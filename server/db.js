const mysql = require('mysql2')

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'alunolab',
    database: 'colegio'
})

connection.connect((error) => {
    if(error){
        console.error('Erro ao se conectar ao MYSQL', error)
    }
    console.log('Conectado ao MYSQL')
})

module.exports = connection