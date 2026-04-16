
const http = require('http')


const TarefasRoutes = require('./src/routes/TarefaRoutes')
PORT = 3000
const servidor = http.createServer((req, res) => {

    res.setHeader('Content-Type', 'application/json')

    TarefasRoutes(req, res)
})

servidor.listen(PORT, () => console.log('O servidor está rodando!!'))