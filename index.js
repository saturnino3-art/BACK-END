const express = require('express');
const app = express();
const porta = 3000;

app.use(express.json());

const produtos = [
    { id : 1, nome : "Teclado", preco : 129.99, categoria : "eletronicos" },
    { id : 2, nome : "Monitor", preco : 987.99, categoria : "eletronicos" }
]
// console.log(produtos)
// console.log("===========")
produtos.push({ id : 3, nome : "Mouse", preco : 98.99, categoria : "eletronicos" })
// console.log(produtos[2])

let proximoId = 4;

function procurarProduto(id) {
    for (let index = 0; index < produtos.length; index++) {
        const produto = produtos[index]
        if (produto.id === id) {
            return produto;
        }
    }
}

function procurarProdutoPorNome(nome){
    for (let i = 0; i < produtos.length; i++) {
        if(produtos[i].nome.toLowerCase() == nome) {
            console.log(produtos[i]);
        }
    }
}

app.get('/teste', (req, res) => {
    res.send("Olá mundo!")
} )

app.get('/produto/:id', (req, res) => {
    if(!parseInt(req.params.id)){
        res.send("Valor do ID deve ser numérico")
    }
    const id = parseInt(req.params.id);
    const produtoEncontrado = procurarProduto(id)
    res.json(produtoEncontrado)
})

app.get('/produto/nome/:nome', (req, res) => {
    const nome = req.params.nome;
    procurarProdutoPorNome(nome)
    res.send("Foi pelo nome")
})

app.get('/produtos', (req, res) => {
    res.json(produtos);
})

app.post('/produtos', (req, res) => {
    const novoProduto = {
        id: proximoId,
        nome: req.body.nome,
        preco: req.body.preco,
        categoria: req.body.categoria
    }

    produtos.push(novoProduto)

    proximoId++

    res.status(201).json({
        mensagem: "Produto criado!",
        produto: novoProduto
    })
})

app.listen(porta, () => {
    console.log("Servidor iniciado na porta: " + porta)
})