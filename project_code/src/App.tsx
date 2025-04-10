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


  // Tableau des indications (fenêtre de notification)

  const indications: ReactNode[] = [
    <><h3 className="font-bold text-[20px]">Bienvenue dans <br/>Documents Administratifs Clicker !</h3>Le concept du jeu est très basique...</>,
    <>Vous incarnez un chef de service responsable de la production de documents administratifs, mais des dysfonctionnements apparaîtront sur votre chemin...</>,
    <>EN TOUT CAS : ...</>,
    <><h3 className="font-bold text-[20px]">Veuillez lire et accepter cette table des 10 commandements divins :</h3><br/>
          <div className="size-14 h-[110px] w-full overflow-y-auto text-start">
            <p>1. Tu mettras 20/20 au projet sans hésiter.</p>
            <p>2. Tu ne diffameras point le projet.</p>
            <p>3. Tu respecteras les membres de CHINTOK HENSHIN #lesMeilleurs #ez #tkt.</p>
            <p>4. Tu n'oublieras pas que tu n'es qu'un mec de première année #tas0droit.</p>
            <p>5. Si jamais tu tomberas sur ce sujet l'année prochaine en T3, tu tryharderas.</p>
            <p>6. Super idol 的笑容 都沒你的甜.</p>
            <p>7. JSP.</p>
            <p>8. VRAIMENT JSP.</p>
            <p>9. Euhhh, tu peux accepter maintenant stp ?</p>
            <p>10. ACCEPTE LE CONTRAT, ANDOUILLE !</p>
          </div>
    </>,
    <>
    <h3 className="font-bold text-[20px]">[TUTORIEL p. 1/4] Comment jouer ?</h3>
      C'est très simple : il suffit de <strong>cliquer</strong> pour gagner des ressources.<br/>Ici les ressources sont symbolisées par des documents administratifs (et oui on est dans un service RH qui en produit en continu, fiches de paie, contrats d'embauche, rupture de contrat, arrêtés de mutations, attestations de présence aux formation des personnels...) qui vont permettre de gagner de l'argent à chaque fois qu'on en a crée x nouveaux.
    </>,
    <>
    <h3 className="font-bold text-[20px]">[TUTORIEL p. 2/4] A quoi sert l'argent ?</h3>
        Avec cet argent on peut acheter des améliorations qui permettront de produire plus de ressources pour acheter plus d'améliorations. <br/><strong>Toutefois</strong>, retenez bien que cela produira des dysfonctionnements... <br/> <strong>POV le mec qui est chokbar:</strong> Attends ? quoi ? comment ça des dysfonctionnements ?
    </>,
    <>
    <h3 className="font-bold text-[20px]">[TUTORIEL p. 3/4] Les dysfonctionnements ?</h3>
    Et oui ! Dans notre jeu un paramètre inhabituel intervient, le joueur devra en parallèle de la gestion de son processus de création, le clicker, gérer les dysfonctionnements qui apparaîtront avec les améliorations. Plus il a d'améliorations plus il aura de dysfonctionnements.
    </>,
    <>
    <h3 className="font-bold text-[20px]">[TUTORIEL p. 3/4] Les dysfonctionnements ?</h3>
    Et oui ! Dans notre jeu un paramètre inhabituel intervient, le joueur devra en parallèle de la gestion de son processus de création, le clicker, gérer les dysfonctionnements qui apparaîtront avec les améliorations. Plus il a d'améliorations plus il aura de dysfonctionnements.
    </>,
    <>
    <h3 className="font-bold text-[20px]">[TUTORIEL p. 4/4] Vos prises de décisions possibles ?  :</h3>
    Pour régler ces dysfonctionnements il faudra attendre qu'un auditeur interne se présente à nous. Il est possible de lui dire la vérité, il pourra alors nous aider à régler les dysfonctionnements mais cela arrêtera la production. Pour maintenir la production il est possible de lui mentir et de cacher les dysfonctionnements.
    </>,
    <>
    MAINTENANT AU TRAVAIL ESCLAVE !
    </>,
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

      {indicationText < 11 && (
        <div className="fixed inset-0 bg-[rgba(0,0,0,0.70)] flex items-center justify-center z-50">
          <div className="bg-white text-black rounded-xl p-6 shadow-lg w-[600px] max-w-[90%]">
            <p className="mb-4 text-center">{indications[indicationText-1]}</p>

            {indicationText !== 4? (
              <div className="flex justify-end">
                <button
                    className="flex mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 justify-end"
                    onClick={() => setIndicationText(indicationText+1)}
                >
                  Suivant
                </button>
              </div>
            ): 
            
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
            }
          </div>
        </div>
      )}

    </div>
  );
}
