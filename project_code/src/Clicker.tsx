import { useState,useEffect } from 'react'
import './Clicker.css'
import ProgressBar from './other/ProgressBar.tsx'
import Amelioration from './amelioration'


export default function Clicker() {
  const [gold, setGold] = useState(0)
  const [gainSecond, setGainSecond] = useState(0)
  const [gainClick, setGainClick] = useState(1)
  const progress = Math.min((gainSecond / 1000) * 100, 100);

  function addGainSecond(gain: number,price: number) {
    if(useGold(price)) {
      setGainSecond(gain+gainSecond)
    }
  }

  function addGainClick(gain: number,price: number) {
    if(useGold(price)) {
      setGainClick(gain+gainClick)
    }
  }

  function useGold(price: number) {
    if (gold - price >= 0) {
      setGold((gold) => gold - price);
      return true;
    }
    else {
      console.log("Not enough gold");
      return false;
    }
  }
  useEffect(() => {
    const interval = setInterval(() => {
      setGold((gold) => gold + gainSecond/100)
      console.log(`Click gains set to: ${gainSecond}`)

    }, 10);
    return () => clearInterval(interval);
}, [gainSecond]);


return (
  <>
    <div className="clicker">




        <div className="click-zone">
          <div id="myProgress">
            <div id="myBar"></div>
          </div>
          <ProgressBar progress={progress} color="bg-blue-500" />
          <h1 className='text-red'>Gold : {Math.round(gold)}</h1>
          <h2>Click Gain : {gainClick}</h2>
          <h2>Second Gain : {gainSecond}</h2>

          <button onClick={() => setGold((gold) => gold + gainClick)}>
            DOCUMENT
          </button>
          <button onClick={() => addGainClick(1, 10)}>
            Gain Click +1 || Price = 10
          </button>
          <button onClick={() => addGainSecond(1, 10)}>
            Gain Second +1 || Price = 10
          </button>
        </div>
    
      <div className="amelioration-zone">
          <Amelioration addGainSecond={addGainSecond} addGainClick={addGainClick} />
      </div>
    </div>

  </>
)


}



