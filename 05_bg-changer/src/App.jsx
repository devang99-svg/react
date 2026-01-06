import { useState } from 'react'

function App() {
  
const[color,setColor]=useState("black");

  return (
    <div className='w-full h-screen' style={{backgroundColor : color}}>
      <nav className="fixed bottom-[15px] left-1/2 -translate-x-1/2 bg-yellow-200 shadow-lg rounded-2xl px-6 py-3 flex space-x-6">
    <button className="text-black hover:text-red-600" onClick={()=>setColor("red")}>RED</button>
    <button className="text-black hover:text-blue-600" onClick={()=>setColor("blue")}>BLUE</button>
    <button className="text-black hover:text-yellow-600"onClick={()=>setColor("yellow")}>YELLOW</button>
    <button className="text-black hover:text-purple-600"onClick={()=>setColor("purple")}>PURPLE</button>
    <button className="text-black hover:text-green-600"onClick={()=>setColor("green")}>GREEN</button>
    <button className="text-black hover:text-orange-600"onClick={()=>setColor("orange")}>ORANGE</button>
    <button className="text-black hover:text-gray-600"onClick={()=>setColor("grey")}>GRAY</button>
    <button className="text-black hover:text-white"onClick={()=>setColor("white")}>WHITE</button>
      </nav>
    </div>
  
  )
}

export default App
