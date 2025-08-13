import { useState } from "react";
import TodoItem from "./TodoItem";

function Header({todo,setTodo,displayTodo,setDisplayTodo,isDarkMode,setIsDarkMode}) {
    
    const [userInput,setUserInput]=useState()
    function handleSubmit(e){
        e.preventDefault();
        if(!userInput) return;
    setTodo([...todo,userInput]);
    setDisplayTodo([...todo,userInput]);
    setUserInput('');
  
    }
    function handleDarkMode(){
        setIsDarkMode(!isDarkMode)
    }
    return (
        <header>
       <img src={isDarkMode?'./bg-desktop-light.jpg':'./bg-desktop-dark.jpg'} />
       <div className="headerContent">
    <h1>TODO</h1>
    {<img className="mode" onClick={handleDarkMode} src={isDarkMode?'./icon-sun.svg':'./icon-moon.svg'} alt="" />}
        </div>
        <div className="userInput">
<div className="circle"></div>
<form onSubmit={handleSubmit}>
<input type="text" placeholder="Type your task" className="userQuery" value={userInput} onChange={(e)=>setUserInput(e.target.value)}/>
</form>
        </div>
        
        </header>
    )
}

export default Header