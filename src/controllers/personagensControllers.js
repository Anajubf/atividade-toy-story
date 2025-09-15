import dados from "./../models/dados.js";
const { personagens } = dados;

const getAllPersonagens = (req, res) => {
    const resultado = personagens
    res.status(200).json({
        total: personagens.length,
        personagens: resultado
    })
}

const getPersonagensById = (req, res) => {
    let id = parseInt(req.params.id);

    const personagem = personagens.find(b => b.id === id);
    res.status(200).json ({
        success: true,
        personagem: personagem
    })
}

const createPersonagens = (req, res) => {
    const { nome, tipo, anoFabricacao, cor, quantidadeEstoque } = req.body;

    if(!nome || !tipo) {
        return res.status(404).json ({
            success: false,
            message: "Nome e tipo são obrigatórios!"
        }) ;
    }

    const novoPersonagem = {
        id: personagens.length + 1,
        nome: nome,
        tipo: tipo,
        anoFabricacao: anoFabricacao,
        cor: cor,
        quantidadeEstoque: quantidadeEstoque
    }

    personagens.push(novoPersonagem);

    res.status(200).json ({
        success: true, 
        message: "Personagem castrado com sucesso!",
        personagem: novoPersonagem
    })
}

const updatePersonagens = (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, tipo, anoFabricacao, cor, quantidadeEstoque } = req.body;

    const idParaEditar = id;

    if(isNaN(idParaEditar)){
        return res.status(400).json({
            success: false,
            message: "O id deve ser um número valido!"
        })
    }

    const personagemExiste = personagens.find(personagem => personagem.id === idParaEditar);

    if (!personagemExiste) {
        return res.status(404).json({
            success: false,
            message: `Barbie com Id: ${id} não existe.`
        })
    }

    const personagensAtualizados = personagens.map(personagem => personagem.id === idParaEditar ? {
        ...personagem,
        ...(nome && {nome}),
        ...(tipo && {tipo}),
        ...(anoFabricacao && {anoFabricacao: parseInt(anoFabricacao)}),
        ...(cor && {cor}),
        ...(quantidadeEstoque && {quantidadeEstoque: parseInt(quantidadeEstoque)}),
    } : personagem)

    //Atualizo o arry com splice 
    personagens.splice(0, personagens.length, ...
    personagensAtualizados);

    const personagemNovo = personagens.find(personagem => personagem.id === idParaEditar);

    res.status(200).json({
        success: true,
        message: `Dados do personagem ID ${idParaEditar} atualizados com sucesso!`,
        personagem: personagemNovo
    })
}

const deletePersonagem = (req, res) => {
    let id = parseInt(req.params.id);

    const personagemRemover = personagens.find(p => p.id === id);

    if(!personagemRemover) {
        return res.status(404).json({
            success: false,
            message: `Esse personagem não existe, ${id}!`
        })
    }

    const personagensFiltrados = personagens.filter(personagem => personagem.id != id);

    personagens.splice(0, personagens.length, ...personagensFiltrados);
    
    res.status(200).json({
        success: true,
        message: "O personagem foi removido com sucesso",
        personagemRemovido: personagemRemover
    })
}


export { getAllPersonagens, getPersonagensById, createPersonagens, updatePersonagens, deletePersonagem }