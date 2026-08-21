import ItemComponent from "./ItemComponent"



function ListComponent({tarefas, concluirTarefa, removerTarefa}) {
    return (
        <ul className = "lista">
                {tarefas.map((tarefa, index) => (
                    <ItemComponent
                        key = {index}
                        tarefa = {tarefa}
                        concluirTarefa = {concluirTarefa}
                        removerTarefa = {removerTarefa}
                        index = {index}
                    />
                ))}
            </ul>
    )

}

export default ListComponent