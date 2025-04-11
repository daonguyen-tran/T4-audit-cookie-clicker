import { useEffect, useState } from "react";
import Dialogues from "./Dialogues";
import Indicateurs from "./Indicateurs";
import { Ending } from "./Dialogues";

interface propsBureau {
  prod: number;
  dys: number;
  logs: string[];
  logAddDys: (message: string, isDys: boolean) => void;
  resetGold: () => void;
  getReduce: (val: number) => void;
}

export default function Bureau({
  prod,
  dys,
  logs,
  logAddDys,
  resetGold,
  getReduce,
}: propsBureau) {
  const [isDialog, setIsDialog] = useState(false);
  const [dysReduce, setDysReduce] = useState(0);
  const progressProd =
    (Math.log(1 + Math.log(prod ** 2 + 1)) /
      (1 + Math.log(1 + Math.log(prod ** 2 + 1)))) *
    100;
  const progressDys = dys - dysReduce > 0 ? dys - dysReduce : 0;

  useEffect(() => {
    if (dys % 7 == 6) setIsDialog(true);
  }, [dys]);

  useEffect(() => {
    if (dys % 3 == 2) {
      logAddDys("Dysfonctionnement votre production est moindre", true);
    }
  }, [dys]);

  function onEnd(ending: Ending) {
    if (ending == Ending.success) {
      getReduce(dysReduce + 5);
      setDysReduce(dysReduce + 5);
      logAddDys(
        "Les dysfonctionnements de votre service ont diminués voir disparus mais votre production s'est arrêté",
        false
      );
      resetGold();
    }
    setIsDialog(false);
  }

  return (
    <div className="flex flex-col text-center gap-3">
      <Indicateurs progressProd={progressProd} progressDys={progressDys} />
      <h1>Bureau</h1>
      <div className="log-box">
        {logs.length === 0 ? (
          <p className="log-entry text-center">Aucune action encore.</p>
        ) : (
          logs.map((log, index) => (
            <div key={index} className="log-entry text-center">
              {log}
            </div>
          ))
        )}
      </div>
      {isDialog && <Dialogues onEnd={onEnd} />}
    </div>
  );
}
