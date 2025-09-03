import { useState } from "react"
import { FaRegTrashAlt, FaRegEdit } from "react-icons/fa";
import { MdOutlineCancel } from "react-icons/md";
import { FaCheck } from "react-icons/fa6";


function App() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState(JSON.parse(localStorage.getItem('todos')) || []);
  const [activeEdit, setActiveEdit] = useState(null);
  function handleSubmit(event, value){
    event.preventDefault()
    setTodos([...todos, value])
    localStorage.setItem('todos', JSON.stringify([...todos, value]))
    setTask('')
  }


  function handleTaskChange(event){
    setTask(event.target.value)
  }

  function handleDelete(index){
    const newTodos = todos.filter((todo, i) => i !== index)
    setTodos(newTodos)
    localStorage.setItem('todos', JSON.stringify(newTodos))
  }

  function handleEdit(event, index){
    setActiveEdit(index);
  }

  function handleCancelEdit(){
    setActiveEdit(null)
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="min-w-[500px]">
          <h1 className="font-bold text-xl text-center">To-Do List</h1>
          <ul>
            {todos.map((todo, index) => {
              return <div className="flex items-center justify-between w-full px-4 py-2">
                {
                  activeEdit == index
                  ? <div className="flex items-center gap-2">
                      <input defaultValue={todo} className="border-2 border-black rounded-lg" type="text" />
                      <button>
                        <MdOutlineCancel onClick={() => handleCancelEdit()}/>
                      </button>
                      <button>
                        <FaCheck/>
                      </button>
                    </div>
                  : <li className="font-medium text-lg">
                      <span>{index + 1}. </span>
                      {todo}
                    </li>
                }
                <div>
                  <button>
                    <FaRegEdit onClick={(event) => handleEdit(event, index) } className="cursor-pointer" color="blue" size={22}  />
                  </button>
                  <button>
                    <FaRegTrashAlt onClick={() => handleDelete(index)} className="cursor-pointer" color="red" size={22} />
                  </button>
                </div>
              </div>
            })}
          </ul>
          <form className="flex flex-col gap-2">
            <input className="border-2 border-black rounded-lg" value={task} onChange={(event) => handleTaskChange(event)}  type="text" placeholder="To-Do" />
            <input className="bg-green-300 rounded-lg border-2 border-green-500 cursor-pointer font-semibold" onClick={(event) => handleSubmit(event, task)} type="submit" />
          </form>
      </div>
    </div>
  )
}

export default App
