import { useEffect, useState } from 'react';
import './App.css';
import AddTask from './components/AddTask';
import Header from './components/Header';
import ShowTask from './components/ShowTask';


function App() {

    const [taskList, setTaskList] = useState(localStorage.getItem('taskList') ? JSON.parse(localStorage.getItem('taskList')) : []);
    const [task, setTask] = useState({});
    const [duplicate, setDuplicate] = useState(false);


    // Sync taskList with localStorage
    useEffect(() => {
        localStorage.setItem('taskList', JSON.stringify(taskList));
    }, [taskList]);



  return (
    <div className="App">
      <Header />
      <AddTask taskList={taskList} setTaskList={setTaskList} task={task} setTask={setTask} duplicate={duplicate} setDuplicate={setDuplicate} />
      <ShowTask taskList={taskList} setTaskList={setTaskList} task={task} setTask={setTask} duplicate={duplicate} setDuplicate={setDuplicate}  />
    </div>
  );
}

export default App;
