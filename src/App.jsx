import {useState} from 'react';
import "./App.css"



function App(){

    const [texto,setTexto] = useState("")
    const [tarefas, setTarefas] = useState([])


    function adicionarTarefa(){


        if (texto.trim()!==""){
            const tarefaExiste = tarefas.find((tarefa) => tarefa.texto === texto)

            if (tarefaExiste){
                alert("Essa tarefa ja foi adicionada à lista")
                return

            }
            const tarefa = {
            texto: texto,
            concluida: false
        }
        setTarefas([...tarefas, tarefa])

        setTexto("")
        console.log(tarefas)

        }

        
    }

    function limparTarefas(){
        setTarefas([])
    }

    function removerTarefa(indiceRemover){
        const listaAtualizada = tarefas.filter((tarefa, indice) => indice !== indiceRemover)
        setTarefas(listaAtualizada)
    }

    function concluirTarefa(indiceSelecionado){
        const listaAtualizada = tarefas.map((tarefa, indice) => {
            if (indice === indiceSelecionado){
                return {...tarefa, concluida: !tarefa.concluida}
            }
            return tarefa
        }
        )
        setTarefas(listaAtualizada)
    }

    return(
        <div className = 'container'>
            <h1>Lista de Tarefas</h1>
            <div  className = "formulario">
            <input type = 'text' value = {texto} onChange = {(e) => setTexto(e.target.value)}
            placeholder = 'Digite uma tarefa'
            onKeyDown={(e) =>{
                if (e.key === 'Enter'){
                    adicionarTarefa();
                }
            }}
            >

            </input>

            <button onClick = {adicionarTarefa}>Adicionar Tarefa</button>

            </div>

            <p className = "digitado">Voce digitou: {texto}</p>



            {
                tarefas.length === 0 && 
                <p className = "vazio">Nenhuma tarefa na lista</p>
            }

            <ul className = "lista">
                {tarefas.map((tarefa, index) => (
                    <li className = "item" key = {index}>
                        <span className={
                            tarefa.concluida ? "concluida" : ""
                        }>{tarefa.texto}</span>
                        <div className = "acoes">
                            <button onClick={() => concluirTarefa(index)}>
                                {tarefa.concluida ? "Desmarcar" : "Concluir"}
                            </button>
                            <button onClick={() => removerTarefa(index)}>
                                Remover
                            </button>
                        </div>
                    </li>
                ))}
            </ul>

            <p> Total de tarefas: {tarefas.length}</p>

            <button onClick={limparTarefas}>Apagar todas as tarefas</button>
            
        </div>
    )
}

export default App;
