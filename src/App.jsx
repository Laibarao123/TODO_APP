import { useState,useEffect } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)




  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if(todoString){
      let todos = JSON.parse(localStorage.getItem("todos")) 
      setTodos(todos)
    }
  }, [])



  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }
  



  const handleEdit = (e,id) => { 
    let t = todos.filter(i=>i.id === id) 
    setTodo(t[0].todo)
    let newTodos = todos.filter(item=>{
      return item.id!==id
    }); 
    setTodos(newTodos) 
    saveToLS()

  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => item.id !== id);
    setTodos(newTodos);
    saveToLS()
  }

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
    setTodo("");
    saveToLS()
  }

  const handleChange = (e) => {
    setTodo(e.target.value);
  }
  
  const saveToLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }
  



  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => item.id === id);

    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
    saveToLS()
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh]">
        <div className="addTodo">
          <h2 className='text-lg font-bold'>Add a Todo</h2>
          <input onChange={toggleFinished} value={todo} type="text" className='w-1/2' />
          <button onClick={handleAdd} disabled={todo.length<=3} className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-sm font-bold rounded-md mx-6 disabled:bg-violet-700'>Save</button>
        </div>
<input type="checkbox" checked={showFinished}/> Show Finished
        <div className="text-lg font-bold">
          <h2>Your todos</h2>
        </div>

        <div className="todos">
            {todos.length === 0 && <div className='m-5'>No todos to display</div>}
{todos.map(item => {
  return (
    <div
      key={item.id}
      className="todo flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-4 my-3 bg-white p-4 rounded-md shadow-md w-full md:w-2/3 mx-auto"
    >
      <div className="flex gap-3 w-full sm:w-3/4 items-start">
        <input
          name={item.id}
          onChange={handleCheckbox}
          type="checkbox"
          checked={item.isCompleted}
        />
        <div
          className={`break-words text-left ${item.isCompleted ? "line-through text-gray-500" : ""}`}
        >
          {item.todo}
        </div>
      </div>

      <div className="buttons flex gap-2 self-end sm:self-auto">
        <button
          onClick={(e) => handleEdit(e, item.id)}
          className="bg-violet-800 hover:bg-violet-950 px-4 py-1 text-sm font-bold rounded-md text-white"
        >
          Edit
        </button>
        <button
          onClick={(e) => handleDelete(e, item.id)}
          className="bg-violet-800 hover:bg-violet-950 px-4 py-1 text-sm font-bold rounded-md text-white"
        >
          Delete
        </button>
      </div>
    </div>
  );
})}

        </div>
      </div>
    </>
  );
}

export default App;
