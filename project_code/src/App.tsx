import { useState, useEffect } from "react";
import Clicker from "./Clicker";
import Bureau from "./Bureau";
import Ameliorations from "./Ameliorations";

export default function App() {
  const [clickAuto, setClickAuto] = useState(0);
  const [clickManuel, setClickManuel] = useState(1);
  const [gold, setGold] = useState(0);
  const [oldDoc, setOldDoc] = useState(0);
  const [doc, setDoc] = useState(0);
  const [createGold, setCreateGold] = useState(10);
  const [nbAmelioration, setNbAmelioration] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [dysReduce, setDysReduce] = useState(0);

  function addClickAuto(gain: number, price: number) {
    if (useGold(price)) {
      setClickAuto(gain + clickAuto);
      setNbAmelioration(nbAmelioration + 1);
      addLog(`Upgrade: +${gain} Passive Gain (Cost: ${price})`);
    }
  }

  function addClickManuel(gain: number, price: number) {
    if (useGold(price)) {
      setClickManuel(gain + clickManuel);
      setNbAmelioration(nbAmelioration + 1);
      addLog(`Upgrade: +${gain} Click Gain (Cost: ${price})`);
    }
  }

  function addLog(message: string) {
    const time = new Date().toLocaleTimeString();
    setLogs((prevLogs) => [`[${time}] ${message}`, ...prevLogs.slice(0, 5)]);
  }
  function addLogDys(message: string) {
    const time = new Date().toLocaleTimeString();
    setLogs((prevLogs) => [`[${time}] ${message}`, ...prevLogs.slice(0.5)]);
    setCreateGold(createGold + 5);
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

  function resetGold() {
    setGold(0);
    setClickAuto(0);
  }

  useEffect(() => {
    if (doc - oldDoc >= createGold) {
      setGold(gold + 1 * Math.round((doc - oldDoc) / createGold));
      setOldDoc(doc);
    }
  }, [doc]);

  useEffect(() => {
    if (nbAmelioration >= 20 + dysReduce) {
      addLogDys(
        "Votre seuil de dysfonctionnement a atteind le maximum acceptable votre service s'auto détruira dans 4 secondes"
      );
      setTimeout(() => window.location.reload(), 6000);
    }
  }, [nbAmelioration]);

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
      <div id="jauges" className="size-14 grow-7">
        <Bureau
          prod={gold}
          dys={nbAmelioration}
          logs={logs}
          logAddDys={addLogDys}
          resetGold={resetGold}
          getReduce={(val) => {
            setDysReduce(val);
          }}
        />
      </div>

      <div className="size-14 grow-3 m-13 h-[600px] overflow-y-auto">
        <Ameliorations
          addGainClick={addClickManuel}
          addGainSecond={addClickAuto}
          addAmelioration={(val) => {
            setNbAmelioration(val);
          }}
        />
      </div>
    </div>
  );
}
