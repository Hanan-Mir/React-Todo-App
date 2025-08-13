import { TrashIcon } from "@heroicons/react/20/solid"
import Footer from "./Footer"
import { MdDelete } from "react-icons/md"
import { useState } from "react"

function TodoItem({todo,setTodo,displayTodo,setDisplayTodo,isDarkMode}) {
    const [completedItem,setCompletedItem]=useState([]);
  
function handleDelete(indexToDelete){
   const updatedTodos=displayTodo.filter((_,index)=>index !==indexToDelete)
   setDisplayTodo(updatedTodos);
}
function handleCompleted(Item){
 setCompletedItem([...completedItem,Item]);
}
    return (
<>
        <ul className='todoList'>
         {displayTodo.length>0 && displayTodo.map((item,index)=>{
          return <>
           <li className={isDarkMode?'todoItemDark':'todoItem'} key={index}>
            <div  onClick={()=>handleCompleted(item)} className={`description ${completedItem.includes(item) ?'completed':''}`}>
          <div className="todoCircle">{completedItem.includes(item) ?<img src="./icon-check.svg" />:'' }</div>
            {item}
            </div>
        { !completedItem.includes(item) &&   <MdDelete onClick={()=>handleDelete(index)}  />}

            </li>
         </>
         })}
         {todo.length>0 && <Footer todo={todo} setTodo={setTodo} completedItem={completedItem} setDisplayTodo={setDisplayTodo} displayTodo={displayTodo}/> }
        </ul>
      
         </>
    )
}

export default TodoItem

