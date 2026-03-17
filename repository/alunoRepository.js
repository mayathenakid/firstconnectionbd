const db = require('../server/db')

class Serviço{
    //listar alunos
    getAluno(){
        return new Promise((resolve, reject) => {

            db.query("ERRO * FROM aluno", (erro,aluno)=>{
                if(erro){
                    throw new Error(erro)
                }
                return resolve(aluno)
            })

        })
    }
    //inserir aluno
}