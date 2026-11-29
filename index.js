const readline = require("readline");

const fs = require("fs");
const path = require("path");
const ARQUIVO = path.join(__dirname, "tarefas.json");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout, 
});

let tarefas = carregarTarefas();
let proximoId = 1;

for(let i = 0; i < tarefas.length; i++) {
    if(tarefas[i].id >= proximoId){
        proximoId = tarefas[i].id + 1;
    }
}
function cadastrarTarefa(){
    rl.question("Descrição da tarefa: ", (descricao) => {
        if(descricao.trim() === ""){
            console.log("A descrição não pode ficar vazia!")
            mostrarMenu();
            return;
        }
        const tarefa = {
            id: proximoId,
            descricao: descricao,
            concluida: false,
        };
        tarefas.push(tarefa);
        proximoId++;
        salvaTarefas();

        console.log("Tarefa cadastrada!");
        mostrarMenu();
    });
}
function salvaTarefas(){
    const texto = JSON.stringify(tarefas, null, 2);
    fs.writeFileSync(ARQUIVO, texto);

}

function carregarTarefas(){
    if (!fs.existsSync(ARQUIVO)){
        return [];
    }

    const texto = fs.readFileSync(ARQUIVO, "utf8");
    return JSON.parse(texto);
}
function listarTarefa() {
    if(tarefas.length === 0){
        console.log("Nenhuma tarefa cadastrada.");
        return;
    } 
    for( let i = 0; i < tarefas.length; i++) {
        const t = tarefas[i];
        const status = t.concluida ? "[x]" : "[ ]";
        console.log(`${t.id} - ${status} ${t.descricao}`);
    }
}
function concluirTarefa(){
    listarTarefa()
    rl.question("Digite o número da tarefa para concluir: ", (entrada) => {
        const id = Number(entrada); 
        let encontrada = false;

        

        for(let i = 0; i < tarefas.length; i++) {
            
            if (tarefas[i].id === id) {
                encontrada = true;
                if(tarefas[i].concluida) {
                    console.log("Essa tarefa já foi concluida.")
                    break;
                }

                tarefas[i].concluida = true;
                salvaTarefas();
                console.log("Tarefa concluida!")
                break;

            }
        }
        if(!encontrada) {
            console.log("Tarefa não encontrada.")
        }

        mostrarMenu()
    })
}

function excluirTarefa(){
    rl.question("Digite o número da tarefa para excluir: ", (entrada) => {
        const id = Number(entrada)
        let encontrada = false;

        for(let i = 0; i < tarefas.length; i++) {
            if (tarefas[i].id === id) {
                tarefas.splice(i, 1);
                encontrada = true;
                salvaTarefas();
                console.log("Tarefa excluida!")
                break
            }
        }
        if(!encontrada) {
            console.log("Tarefa não encontrada.")
        }

        mostrarMenu()
    })
}
function mostrarMenu() {
    console.log("\n === GERENCIADOR DE TAREFAS ===")
    console.log("1 -> Cadastrar tarefa.")
    console.log("2 -> Listar tarefas.")
    console.log("3 -> Concluir tarefa.")
    console.log("4 -> Excluir tarefa.")
    console.log("0 -> Sair")

    rl.question("Escolha uma opção: ", (opcao) =>{
        if(opcao === "0") {
            console.log("Até logo!");
            rl.close();
            return;
        }
        if (opcao === "1"){
            cadastrarTarefa();
            return;
        } else if(opcao === "2"){
            listarTarefa();
        } else if (opcao === "3"){
            concluirTarefa();
            return;
        } else if (opcao === "4"){
            excluirTarefa();
            return;
        } else{
            console.log("Opção inválida!");
        }

        mostrarMenu();
    })
}

mostrarMenu();