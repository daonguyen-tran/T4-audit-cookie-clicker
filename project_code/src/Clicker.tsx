import { useState,useEffect } from 'react'
import './Clicker.css'
import ProgressBar from './other/ProgressBar.tsx'
import Amelioration from './amelioration'
import Bureau from './Bureau';

export default function Clicker() {
  const [gold, setGold] = useState(0)
  const [gainSecond, setGainSecond] = useState(0)
  const [gainClick, setGainClick] = useState(1)
  const [logs, setLogs] = useState<string[]>([]);
  const progress = Math.min((gainSecond / 1000) * 100, 100);
  function addGainSecond(gain: number,price: number) {
    if(useGold(price)) {
      setGainSecond(gain+gainSecond)
      addLog(`Upgrade: +${gain} Passive Gain (Cost: ${price})`)
    }
  }

  function addGainClick(gain: number,price: number) {
    if(useGold(price)) {
      setGainClick(gain+gainClick)
      addLog(`Upgrade: +${gain} Click Gain (Cost: ${price})`)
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



function addLog(message: string) {
  const time = new Date().toLocaleTimeString();
  setLogs((prevLogs) => [`[${time}] ${message}`, ...prevLogs.slice(0, 40)]);
}

return (
  <>
    <div className="clicker">

      <div id="sectionLeft">
        <ProgressBar progress={progress} color="bg-blue-500" />
        <h1 className='text-red'>Gold : {Math.round(gold)}</h1>
        <h2>Click Gain : {gainClick}</h2>
        <h2>Second Gain : {gainSecond}</h2>

        <button onClick={() => setGold((gold) => gold + gainClick)}>
          DOCUMENT
        </button>
{/*           <button onClick={() => addGainClick(1, 10)}>
          Gain Click +1 || Price = 10
        </button>
        <button onClick={() => addGainSecond(1, 10)}>
          Gain Second +1 || Price = 10
        </button> */}
      </div>

      <div id="sectionMiddle">
          <Bureau logs={logs} addLog={addLog} />
      </div>
    
      <div id="sectionRight">
          <Amelioration addGainSecond={addGainSecond} addGainClick={addGainClick} addLog={addLog} />
      </div>
    </div>

  </>
)


}



