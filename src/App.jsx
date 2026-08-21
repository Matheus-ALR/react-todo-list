import {useState, useEffect} from 'react';
import "./App.css"
import FormComponent from './components/FormComponent';
import ListComponent from './components/ListComponent';
import ClearButton from './components/ClearButton';
import Header from './components/Header';
import Footer from './components/Footer';



function App(){

    const [texto,setTexto] = useState("")
    const [tarefas, setTarefas] = useState(() => {
        const tarefasSalvas = localStorage.getItem("tarefas")
        return tarefasSalvas ? JSON.parse(tarefasSalvas) : [] 

    })

    useEffect(() => {
        localStorage.setItem("tarefas", JSON.stringify(tarefas))

    }, [tarefas])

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
            <Header />
            

            <p className = "digitado">Voce digitou: {texto}</p>



            {
                tarefas.length === 0 && 
                <p className = "vazio">Nenhuma tarefa na lista</p>
            }

            <FormComponent
                texto = {texto}
                adicionarTarefa = {adicionarTarefa}
                setTexto = {setTexto}
            
            />
            


            <ListComponent
                tarefas = {tarefas}
                concluirTarefa = {concluirTarefa}
                removerTarefa = {removerTarefa}
            />

            <p> Total de tarefas: {tarefas.length}</p>

            <ClearButton limparTarefas={limparTarefas} />
            
            <Footer />
            
        </div>
    )
}

export default App;
