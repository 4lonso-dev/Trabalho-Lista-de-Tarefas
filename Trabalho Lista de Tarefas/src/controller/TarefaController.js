const TarefaService = require('../services/TarefaServices')

const getRequestBody = (req) => {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', (chunk) => { body += chunk.toString() })
        req.on('end', () => {
            try { resolve(JSON.parse(body)) }
            catch (error) { reject(new Error('JSON inválido')) }
        })
        req.on('error', (error) => { reject(error) })
    })
}

const CriarTarefa = async (req, res) => {
    let body

    try {
        body = await getRequestBody(req)
    } catch (error) {
        res.statusCode = 400
        res.setHeader('Content-Type', 'application/json')
        return res.end(JSON.stringify({ erro: error.message }))
    }

    if (!body.nomeTarefa) {
        res.statusCode = 400
        res.setHeader('Content-Type', 'application/json')
        return res.end(JSON.stringify({ erro: 'nomeTarefa é OBRIGATORIO' }))
    }

    const tarefa = await TarefaService.AddTarefa(body.nomeTarefa)

    res.statusCode = 201
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify(tarefa))
}

const ListarTarefas = async (req, res) => {
    const tarefa = await TarefaService.ListTarefas()

    res.statusCode = 200
    res.end(JSON.stringify(tarefa))
}

const BuscarTarefaPorID = async (req, res, TarefaID) => {
    const tarefa = await TarefaService.GetTarefaID(TarefaID)

    if(!tarefa){
        res.statusCode = 404
        res.setHeader('Content-Type', 'application/json')
        return res.end(JSON.stringify({ message: 'Tarefa não encontrada' }))
    }

    res.statusCode = 200
    res.setHeader('Content-Type', 'application/json')
    return res.end(JSON.stringify(tarefa))
}

const AtualizarTarefa = async (req, res, TarefaID) => {
    let body;
 
    try {
        body = await getRequestBody(req);
    } catch (error) {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ message: 'JSON inválido' }));
    }
 
    const { nomeTarefa, completed } = body
 
    // Pelo menos um campo precisa ser enviado para atualizar
    if (nomeTarefa === undefined && completed === undefined) {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ message: 'Informe nomeTarefa e/ou completed para atualizar' }));
    }
 
    // Valida que completed é booleano, se informado
    if (completed !== undefined && typeof completed !== 'boolean') {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ message: 'O campo completed deve ser true ou false' }));
    }
 
    const tarefa = await TarefaService.AttTarefas(TarefaID, nomeTarefa, completed);
 
    if (!tarefa) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ message: 'Tarefa não encontrada' }));
    }
 
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(tarefa));
};

const DeletarTarefa = async (req, res, TarefaID) => {
    const success = await TarefaService.DelTarefa(TarefaID);

    if (!success) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ message: 'Não encontrada' }));
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ message: 'Removida com sucesso' }));
};

module.exports = {
    CriarTarefa,
    ListarTarefas,
    AtualizarTarefa,
    DeletarTarefa,
    BuscarTarefaPorID
}