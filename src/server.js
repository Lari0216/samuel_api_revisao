import express from "express"; 

const app = express()
const PORT = (3000) 

app.use(express.json()); 
   let nomes = [ //array 1°
        {
            id: 1,
            nome: "Dick Grayson"
        }
    ]

app.get("/alunos", (req, res) => {
    res.json(nomes)
});

app.post("/alunos", (req, res) => {
    const novoAluno = {
        id: nomes.length + 1, //length = tamanho/quantidade 
        nome: req.body.nome
    };
    nomes.push(novoAluno); //array, ele vai pegar e colocar no 1° array criado
    res.status(201).json({
        mensagem: "Aluno cadastrado com sucesso",
        aluno: novoAluno
    }); //o que mostra no CONSOLE caso der erro

});

app.get("/alunos:id", (req, res) => {
    const id = Number(req.params.id);
    const aluno = nomes.find((aluno) => aluno.id === id)
    if(!nomes){ //! significa quando não achar
        return req.status(404).json({
            mensagem: "Aluno não encontrado"
        });
    } 
    res.json(aluno)
});

app.listen(PORT, () => {
    console.log(`API rodando em: http://localhost:${PORT}`); 
});

app.delete("/alunos/:id", (req,res) => {
    const id = Number(req.params.id)
    const indice = nomes.find((aluno)=> aluno.id === id)
    if(indice === -1){
        return res.status(404).json({
            mensagem: "Registro não encontrado"
        })
    }
    
    nomes.splice(indice, 1) //retira o registro 
    res.json({mensagem: "Aluno removido com sucesso"});
});