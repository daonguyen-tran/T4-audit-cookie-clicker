import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Amelioration from './amelioration'
import Clicker from './Clicker'
import Bureau from "./Bureau";
import Ameliorations from "./Ameliorations";


export default function App() {
  const [clickAuto, setClickAuto] = useState(0);
  const [clickManuel, setClickManuel] = useState(1);
  const [gold, setGold] = useState(0);
  const [oldDoc, setOldDoc] = useState(0);
  const [doc, setDoc] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  function addClickAuto(gain: number, price: number) {
    if (useGold(price)) {
      setClickAuto(gain + clickAuto);
      addLog(`Upgrade: +${gain} Passive Gain (Cost: ${price})`)
    }
  }

  function addClickManuel(gain: number, price: number) {
    if (useGold(price)) {
      setClickManuel(gain + clickManuel);
      addLog(`Upgrade: +${gain} Click Gain (Cost: ${price})`)
    }
  }

  function addLog(message: string) {
    const time = new Date().toLocaleTimeString();
    setLogs((prevLogs) => [`[${time}] ${message}`, ...prevLogs.slice(0, 5)]);
  }

  function useGold(price: number) {
    console.log("app", gold);
    if (gold - price >= 0) {
      setGold(gold - price);
      return true;
    } else {
      console.log("Not enough doc");
      return false;
    }
  }

  useEffect(() => {
    if (doc - oldDoc >= 10) {
      setGold(gold + 1 * Math.round((doc - oldDoc) / 10));
      setOldDoc(doc);
    }
  }, [doc]);

  return (
      <div className="flex flex-rows">

        <div className="size-14 grow-3 m-13">
          <Clicker
            auto={clickAuto}
            manuel={clickManuel}
            gold={gold}
            getDoc={(val) => {
              setDoc(val);
            }}
          />
        </div>
        
        <div id="jauges" className='flex grid grid-col-2 gap-4 size-14 grow-7'>
          <Bureau addLog={addLog} logs={logs}/>
        </div>

        <div className="size-14 grow-3 m-13 h-[600px] overflow-y-auto">
          <Ameliorations
            addGainClick={addClickManuel}
            addGainSecond={addClickAuto}
          />
        </div>

      </div>
  );
}
