
export default function ShowTask({  taskList, setTaskList, task, setTask,duplicate, setDuplicate}) {


   const handleDelete = (taskIdToRemove) => {
        // Filter out the task to be deleted , remove all the task whose taskId not matches taskId
        const filteredTasks = taskList.filter(task => task.id !== taskIdToRemove);
        setTaskList(filteredTasks);
    }

    const handleEdit = (taskIdToEdit) => {
        // find the id to be updated and set it to task state
        const taskToEdit = taskList.find(task => task.id === taskIdToEdit);
        console.log(taskToEdit);
        setTask(taskToEdit);
    }

    return (
        <section className='showTask'>
            <div className="head">
                <div>
                    <span className='title'>Todo</span>
                    <span className='count'>{taskList.length}</span>
                </div>
                <button className='clearAll' onClick={()=> {setTaskList([]); setTask({});setDuplicate(false);}}>Clear All</button>
            </div>


            <div className="taskList">
                <ul>
                    {taskList.map(task => (
                        <li key={task.id}>
                            <p>
                                <span className='name'>{task.name}</span>
                                <span className='time'>{task.time}</span>
                            </p>
                        <i className="bi bi-pencil-square" name="edit" onClick={()=> handleEdit(task.id)}></i>
                        <i className="bi bi-trash" name="delete" onClick={() =>    handleDelete(task.id)}></i>
                    </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
