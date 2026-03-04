import { useState } from 'preact/hooks'
import preactLogo from './assets/preact.svg'
import viteLogo from '/vite.svg'
import './app.css'
import { ImAlarm } from "react-icons/im";
import { FaAngellist } from "react-icons/fa";

export function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="max-w-330 mx-auto bg-gray-100 p-4 flex justify-between items-center">
        <div className="w-75 h-75 bg-green-500 border border-gray-300">
          <a className='text-[50px] text-white' href=""><ImAlarm /></a>
          <a className='text-[50px] text-white' href=""><ImAlarm /></a>
        </div>
        <div className="w-75 h-75 bg-blue-500 border border-gray-300">
          <a className='text-[50px] text-white' href=""><FaAngellist /></a>
        </div>
        <div className="w-75 h-75 bg-yellow-500 border border-gray-300"></div>
      </div>
    </>
  )
}
