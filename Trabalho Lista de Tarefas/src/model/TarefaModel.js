const CriarTarefa = (id, nomeTarefa) => {
    return {
        id, 
        nomeTarefa,
        completed: false
    }
}

module.exports = { CriarTarefa }