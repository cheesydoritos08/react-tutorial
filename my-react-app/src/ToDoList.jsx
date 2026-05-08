import {useState} from 'react'


function ToDoList(){

    const [tasks, setTask] = useState([])

    function handleTaskAdd(){

        let taskInput = document.getElementById("taskInput")

        // Prevents tasks with no text from being added
        if (taskInput.value == ""){return}

        let newTask = taskInput.value
        setTask(t => [...t, newTask])

        taskInput.value = ""

    }

    function handleTaskDelete(index){
        /*
        Filters all the tasks that don't have the same
        index as the parameter into a new array and sets
        the new array as the new tasks array
        */ 

        setTask(t => t.filter((_, i) => i !== index))
    }

    function handleMoveTaskUp(index){

    
        if (index > 0){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] =
            [updatedTasks[index - 1], updatedTasks[index]]
            setTask(updatedTasks)
        }

    }

    function handleMoveTaskDown(index){

        if (index < (tasks.length - 1)){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] =
            [updatedTasks[index + 1], updatedTasks[index]]
            setTask(updatedTasks)
        }

    }

    return(<>

        <h1>To Do List</h1>
        <input type="text" placeholder="Enter a task..." id="taskInput"/>
        <button onClick={handleTaskAdd}>Add</button>

        <ul>
            {tasks.map((task, index) => <div key={index}>
                                            <p>{task}</p>
                                            <button onClick={() => handleTaskDelete(index)}>Delete</button>
                                            <button onClick={() => handleMoveTaskUp(index)}>Move Up</button>
                                            <button onClick={() => handleMoveTaskDown(index)}>Move Down</button>
                                        </div>)}
        </ul>

    </>)
}

export default ToDoList