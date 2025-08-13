function Footer({todo,setTodo,completedItem,setDisplayTodo,displayTodo}) {
  function handleDisplayCompleted(){
  const completedTasks=todo.filter((element)=>completedItem.includes(element));
  setDisplayTodo(completedTasks);
  }
  function handleDisplayAll(){
    setDisplayTodo(todo);
  }
  function handleDisplayActive(){
    const activeTasks=todo.filter((element)=>!completedItem.includes(element));
    setDisplayTodo(activeTasks)
  }
  function handleClearCompleted(){
      const activeTasks=todo.filter((element)=>!completedItem.includes(element));
    setTodo(activeTasks);
    setDisplayTodo(activeTasks)
  }

    return (
        <div className="footer">
          <p>{displayTodo.length} items</p>
          <div className="listState">
<p id="all" onClick={()=>handleDisplayAll()}>All</p>
<p id="active" onClick={()=>handleDisplayActive()}>Active</p>
<p id="completed" onClick={()=>handleDisplayCompleted()}>Completed</p>
          </div>
          <p onClick={()=>handleClearCompleted()}>Clear completed</p>
        </div>
    )
}

export default Footer
