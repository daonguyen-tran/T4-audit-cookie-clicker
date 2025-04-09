import { useState,useEffect } from 'react'
import './Clicker.css'

export default function Clicker() {
  const [count, setCount] = useState(0)
  const [gainSecond, setGainSecond] = useState(5)
  const [gainClick, setGainClick] = useState(1)

  function addGainSecond(gain: number) {
    setGainSecond(gain+gainSecond)
  }

  function addGainClick(gain: number) {
    setGainClick(gain+gainClick)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((count) => count + gainSecond)
      console.log(`Click gains set to: ${gainSecond}`)

    }, 1000);
    return () => clearInterval(interval);
}, [gainSecond]);

  return (
    <>
      <div>
      </div>
      <h1>Ducoment : {count}</h1>
      <h2>Click Gain : {gainClick}</h2>
      <h2>Second Gain : {gainSecond}</h2>
      <div className="card">
        <button onClick={() => setCount((count) => count + gainClick)}>
          DOCUMENT
        </button>
        <button onClick={() => addGainClick(1)}>
          Gain Click +1
        </button>
        <button onClick={() => addGainSecond(1)}>
          Gain Second +1
        </button>
        
      </div>
    </>
  )

}



