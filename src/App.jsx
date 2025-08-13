import { useState } from 'react';
import Header from './assets/components/Header'
import TodoItem from './assets/components/TodoItem';


function App() {
const [todo,setTodo]=useState([]);
const [isDarkMode,setIsDarkMode]=useState(false);
  const [displayTodo,setDisplayTodo]=useState([]);
  return (
    <main className={isDarkMode?'mainDark':''}>
  <Header todo={todo} setTodo={setTodo} displayTodo={displayTodo} setDisplayTodo={setDisplayTodo} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
 
    <TodoItem todo={todo} setTodo={setTodo} displayTodo={displayTodo} setDisplayTodo={setDisplayTodo} isDarkMode={isDarkMode} />
   
    </main>
  )
}

export default App
