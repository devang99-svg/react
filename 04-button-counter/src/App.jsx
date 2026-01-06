import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [counter, setCount] = useState(0) //setcount act as function to access counter value for dom without using html dom and counter variable act as a counter ..this is how parameters of use state are declared ...one as counter and other as a function
  const addValue = () => {
    counter = ++counter;
    setCount(counter) ;
  }

  const decValue = () =>{
    if(counter >= 1){
      counter = --counter ;
      setCount(counter) ;
    }
    else{
      document.getElementById("ftr-1").innerHTML="Value can't be -ve ! ";
    }
    
  }
  return (
    <>
      <h1>BUTTON COUNTER</h1>
      <button id='btn-1' onClick={addValue}>INCREMENT &nbsp; {counter}</button>
      <br />
      <br />
      <button id="btn-2" onClick={decValue}>DECREMENT &nbsp; {counter}</button>
      <br />
      <p id="ftr-1"></p>
    </>
  )
}

export default App
