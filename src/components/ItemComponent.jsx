function ItemComponent({tarefa, index, concluirTarefa, removerTarefa}) {
    return (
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

    )


}

export default ItemComponent