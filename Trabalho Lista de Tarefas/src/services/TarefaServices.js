const prisma = require('../services/Prismaclient')


const AddTarefa =  async (nomeTarefa) => {
    const tarefa = await prisma.task.create({
        data: { title: nomeTarefa }
    })

    return { id: tarefa.id, nomeTarefa: tarefa.title, completed: tarefa.completed }
}

const ListTarefas = async () => {
    const tarefas = await prisma.task.findMany()
    return tarefas.map(t => ({ id: t.id, nomeTarefa: t.title, completed: t.completed}))
}

const GetTarefaID = async (TarefaID) => {
    const tarefa = await prisma.task.findUnique({
        where: { id: TarefaID }
    })
    if (!tarefa) return null
    return { id: tarefa.id, nomeTarefa: tarefa.title, completed: tarefa.completed}
}

const AttTarefas = async (TarefaID, nomeTarefa, completed) => {
    try {
        const data = {}
        if (nomeTarefa !== undefined) data.title = nomeTarefa
        if (completed !== undefined) data.completed = completed
 
        const tarefa = await prisma.task.update({
            where: { id: TarefaID },
            data
        })
        return { id: tarefa.id, nomeTarefa: tarefa.title, completed: tarefa.completed }
    } catch (error) {
        return null
    }
}


const DelTarefa = async (TarefaID) => {
    try {
        await prisma.task.delete({
            where: { id: TarefaID }
        })
        return true
    } catch (error) {
        return false
    }
}

module.exports = {
    AddTarefa,
    ListTarefas,
    AttTarefas,
    DelTarefa,
    GetTarefaID
}