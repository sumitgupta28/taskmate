
export default function AddTask({ taskList, setTaskList, task, setTask,duplicate, setDuplicate  }) {



    const validateDuplicate = (taskName) => {
        const isDuplicate = taskList.some(task => task.name.toLowerCase() === taskName.toLowerCase());
        setDuplicate(isDuplicate);
        return isDuplicate;
    }

    const validateDuplicateforUpdate = (taskName,taskId) => {
        const isDuplicate = taskList.filter(task => task.id !== taskId).some(task => task.name.toLowerCase() === taskName.toLowerCase());
        setDuplicate(isDuplicate);
        return isDuplicate;
    }


    const handleSubmit = (e) => {
        e.preventDefault();

        if (task.id) {
            if (validateDuplicateforUpdate(e.target.task.value.trim(), task.id)) {
                return;
            }
            // Edit existing task
            const updatedTasksList = taskList.map(t =>
                t.id === task.id ? { // tasks matching the id to be updated
                    id: task.id,
                    name: e.target.task.value.trim(),
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                } : t // if not matching return the task as it is
            );
            setTaskList(updatedTasksList);
            
        } else {
            if (validateDuplicate(e.target.task.value.trim())) {
                return;
            }
            // Add new task
            const newTask = {
                id: Date.now(),
                name: e.target.task.value.trim(),
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setTaskList([...taskList, newTask]);
        }
        setTask({});
        e.target.reset();
        setDuplicate(false);
    }

    return (
        <section className='addTask'>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Add a new task..." name='task' autoComplete='off' maxLength='25' value={task.name || ''} 
                onChange={(e)=> setTask({...task,name : e.target.value})  }
                />
               <button type="submit">{task.id ? "Update Task" : "Add Task"}</button>
            </form>
            {duplicate && <span className='duplicateWarning'>Task Name already exists!</span>}
        </section>
    )
}        
