import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  return (
    <>
    <h1 className='bg-green-400 text-black rounded-2xl font-extralight'>&nbsp;TailWind CSS&nbsp;</h1>
    <br />
    <div class="flex flex-col gap-2 p-8 sm:flex-row sm:items-center sm:gap-6 sm:py-4 ...">
  <img class="mx-auto block h-24 rounded-full sm:mx-0 sm:shrink-0" src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Tara_Sutaria_snapped_at_Gigi_restaurant_in_Bandra_%28cropped%29-1.jpg/250px-Tara_Sutaria_snapped_at_Gigi_restaurant_in_Bandra_%28cropped%29-1.jpg" alt="" />
  <div class="space-y-2 text-center sm:text-left">
    <div class="space-y-0.5">
      <p class="text-lg font-semibold text-black">&nbsp;&nbsp;Tara Sutaria</p>
      <p class="font-medium text-gray-500">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Actress</p>
    </div>
    <button class="border-purple-200 text-purple-600 hover:border-transparent hover:bg-purple-600 hover:text-white active:bg-purple-700 ...">
      BEAUTIFUL
    </button>
  </div>
</div>

    <div className=" w-72 flex flex-col rounded-xl glass  min-h-72 mt-3 ">
        <div>
          <img
            src="https://media4.giphy.com/media/1gbqIc1fK8QgR3bHL7/giphy.gif?cid=790b7611a2f696d51a46ce892e420e77735707466a4abd3b&rid=giphy.gif&ct=g"
            alt="test"
            width="300"
            height="300"
            className="rounded-t-xl w-full"
          />
        </div>
        <div className="flex flex-col py-3 px-3 pb-7 -mt-4 bg-black rounded-b-xl ">
          <div className="flex justify-between">
            <h1 className="font-RubikBold ">&nbsp;&nbsp;KEETANU</h1>
            <h1 className="font-bold font-RubikBold"></h1>
          </div>
          <div className="flex  justify-between font-mono">
            <p></p>
            <p></p>
          </div>
        </div>
      </div>
    </>
    

  )
}

export default App
