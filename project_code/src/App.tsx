import { useState, useEffect, ReactNode } from "react";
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
  const [indicationText, setIndicationText] = useState(1);
  const [isClauseChecked, setIsClauseChecked] = useState(false);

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
  function addLogDys(message: string, isDys: boolean) {
    const time = new Date().toLocaleTimeString();
    setLogs((prevLogs) => [`[${time}] ${message}`, ...prevLogs.slice(0.5)]);
    if (isDys) setCreateGold(createGold + 5);
    else setCreateGold(createGold - 5 > 0 ? createGold - 5 : 0);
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
      addLog(
        "Votre seuil de dysfonctionnement a atteind le maximum acceptable votre service s'auto détruira dans 5 secondes"
      );
      setTimeout(() => window.location.reload(), 6000);
    }
  }, [nbAmelioration]);

  // Tableau des indications (fenêtre de notification)

  const indications: ReactNode[] = [
    <>
      <h3 className="font-bold text-[20px]">
        Bienvenue dans <br />
        Documents Administratifs Clicker !
      </h3>
      Le jeu où vous êtes responsable de la production de documents
      administratifs
    </>,
    <>
      <h3 className="font-bold text-[20px]">
        Veuillez lire et accepter les termes du contrat :
      </h3>
      <br />
      <div className="size-14 h-[400px] w-full overflow-y-auto text-start">
        <p>
          1. Il suffit de cliquer pour produire des documents administratifs
        </p>
        <p>
          2. Accumuler des documents administratifs permet de gagner de l'argent{" "}
        </p>
        <p>
          3. Il est possible d'utiliser cet argent pour acheter des
          améliorations
        </p>
        <p>
          5. Ces améliorations vont permettre de produire automatiquent des
          documents administratifs ou d'améliorer votre performance
        </p>
        <p>
          6. Cependant toutes améliorations sont susceptibles de produire des
          dysfonctionnements
        </p>
        <p>
          7. Vous aurez la possibilité de discuter avec un auditeur interne pour
          régler les dysfonctionnements
        </p>
        <p>
          8. A vous de choisir si vous voulez cacher les dysfonctionnements ou
          non
        </p>
        <p>
          9. Car les régler entraînera un redémarrage de la production
          automatique{" "}
        </p>
        <p>
          10. Mais attention à ne pas dépasser la limite qui sait ce qui
          pourrait arriver{" "}
        </p>
      </div>
    </>,
    <>MAINTENANT AU TRAVAIL ESCLAVE !</>,
  ];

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

      {indicationText < indications.length && (
        <div className="fixed inset-0 bg-[rgba(0,0,0,0.70)] flex items-center justify-center z-50">
          <div className="bg-white text-black rounded-xl p-6 shadow-lg  w-[600px] max-w-[90%]">
            <p className="mb-4 text-center ">
              {indications[indicationText - 1]}
            </p>

            {indicationText !== 2 ? (
              <div className="flex justify-end">
                <button
                  className="flex mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 justify-end"
                  onClick={() => setIndicationText(indicationText + 1)}
                >
                  Suivant
                </button>
              </div>
            ) : (
              <div className="flex justify-end gap-4">
                <div className="flex items-center gap-2">
                  <label>J'ai lu parfaitement les clauses</label>
                  <input
                    type="checkbox"
                    name="clauseChecked"
                    checked={isClauseChecked}
                    onChange={(e) => setIsClauseChecked(e.target.checked)}
                  />
                </div>
                <button
                  onClick={() => setIndicationText(indicationText + 1)}
                  disabled={!isClauseChecked}
                  className="flex mt-2 px-4 py-2 text-white rounded justify-end
                  bg-blue-600 hover:bg-blue-700
                  disabled:bg-gray-400 disabled:text-gray-700 disabled:cursor-not-allowed disabled:hover:bg-gray-400"
                >
                  Accepter le contrat
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
