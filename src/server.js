import express from "express"; 

const app = express()
const PORT = (3000) 

app.use(express.json()); 
   const nomes = [ //array 1°
        {
            id: 1,
            nome: "Dick Grayson"
        }
    ]

app.get("/alunos", (req, rest) => {
    rest.json(alunos)
});

app.post("/alunos", (req, res) => {
    const novoAluno = {
        id: alunos.length + 1, //length = tamanho/quantidade 
        nome: req.body.nome
    };
    alunos.push(novoAluno); //array, ele vai pegar e colocar no 1° array criado
    res.status(201).json({
        mensagem: "Aluno cadastrado com sucesso",
        aluno: novoAluno
    }); //o que mostra no CONSOLE caso der erro

});

app.get("/alunos:id", (req, res) => {
    const id = Number(req.params.id);
    const aluno = alunos.find((aluno) => aluno.id === id)
    if(!aluno){ //! significa quando não achar
        return req.status(404).json({
            mensagem: "Aluno não encontrado"
        });
    } 
    res.json(aluno)
});

app.listen(PORT, () => {
    console.log(`API para Maiores rodando em: http://localhost:${PORT}`);
});