import {useState} from "react";
import task from "./data/task";
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import {faTrash} from '@fortawesome/free-solid-svg-icons'
import {faPencilAlt} from '@fortawesome/free-solid-svg-icons'
import {faCircleCheck, faCircle} from '@fortawesome/free-regular-svg-icons'

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';


export default function App() {
    const [taskList, setTaskList] = useState([...task]);
    const [newTask, setNewTask] = useState("");
    const [updateTask, setUpdateTask] = useState("");
    const [editId, setEditId] = useState(null);

    function getNextId() {
        if (taskList.length === 0) return 1;
        return Math.max(...taskList.map(task => task.id)) + 1;
    }

    function addTask() {
        const taskObj = {id: getNextId(), description: newTask, completed: false};
        setTaskList([...taskList, taskObj]);
        setNewTask("");
    }

    function deleteTask(id) {
        setTaskList(taskList.filter(task => task.id !== id));
    }

    function toggleComplete(id) {
        setTaskList(taskList.map(task => task.id === id ? {...task, completed: !task.completed} : task));
    }

    function handleUpdateKeyDown(e) {
        if (e.key === "Enter") {
            if (editId !== null) {
                setTaskList(taskList.map(task => task.id === editId ? {...task, description: updateTask} : task));
                setEditId(null);
                setUpdateTask("");
            } else {
                const taskObj = {id: getNextId(), description: updateTask, completed: false};
                setTaskList([...taskList, taskObj]);
                setUpdateTask("");
            }
        }
    }

    function editTask(id) {
        const taskToEdit = taskList.find(task => task.id === id);
        if (taskToEdit) {
            setUpdateTask(taskToEdit.description);
            setEditId(id);
        }
    }

    return (
        <div className="page-wrapper">
            <div className="task-wrapper">
                <h1>Task List</h1>

                {/* Add/Edit Task Form */}
                <div className="row mb-3">
                    <div className="col">
                        <input
                            type="text"
                            value={editId !== null ? updateTask : newTask}
                            onChange={(e) =>
                                editId !== null ? setUpdateTask(e.target.value) : setNewTask(e.target.value)
                            }
                            onKeyDown={editId !== null ? handleUpdateKeyDown : undefined}
                            placeholder={editId !== null ? "Edit task and press Enter" : "Enter task description"}
                            className="form-control form-control-lg"
                        />
                    </div>
                    {editId === null && (
                        <div className="col-auto">
                            <button onClick={addTask} className="btn btn-lg btn-dark">
                                Add Task
                            </button>
                        </div>
                    )}
                </div>

                {taskList.map((task) => (
                    <div className="col task-item" key={task.id}>
                        <span onClick={() => toggleComplete(task.id)} style={{cursor: 'pointer'}}>
                            <FontAwesomeIcon
                                icon={task.completed ? faCircleCheck : faCircle}/> {task.id} - {task.description}
                        </span>
                        <div className="icon">
                            <span
                                title="edit"
                                onClick={e => {
                                    e.stopPropagation();
                                    editTask(task.id);
                                }}
                            >
                                <FontAwesomeIcon icon={faPencilAlt}/>
                            </span>
                            <span
                                title="delete"
                                onClick={e => {
                                    e.stopPropagation();
                                    deleteTask(task.id);
                                }}
                            >
                                <FontAwesomeIcon icon={faTrash}/>
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}