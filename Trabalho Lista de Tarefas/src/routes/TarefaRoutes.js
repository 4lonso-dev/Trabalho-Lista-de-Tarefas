const TarefasController = require('../controller/TarefaController')

module.exports = (req, res) => {

    const url = req.url
    const method = req.method

    if(url === '/tarefas' && method === 'GET'){
        return TarefasController.ListarTarefas(req,res)
    }

    if(url === '/tarefas' && method === 'POST'){
        return TarefasController.CriarTarefa(req, res)
    }

    if (url.startsWith('/tarefas/') && method === 'GET') {
        const id = url.split('/')[2];
        return TarefasController.BuscarTarefaPorID(req, res, id)
    }

    if (url.startsWith('/tarefas/') && method === 'PUT') {
        const id = url.split('/')[2];
        return TarefasController.AtualizarTarefa(req, res, id);
    }


    if (url.startsWith('/tarefas/') && method === 'DELETE') {
        const id = url.split('/')[2];
        return TarefasController.DeletarTarefa(req, res, id);
    }

    res.statusCode = 404
    res.end(JSON.stringify({ message: 'Rota não encontrada!'}))
}

