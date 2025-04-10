import { useEffect, useState } from "react";
import Dialogues from "./Dialogues";
import Indicateurs from "./indicateurs";

interface propsBureau {
  prod: number;
  dys: number;
  logs: string[];
  logAddDys: (message: string) => void;
}

export default function Bureau({ prod, dys, logs, logAddDys }: propsBureau) {
  const [isDialog, setIsDialog] = useState(false);
  const progressProd =
    (Math.log(1 + Math.log(prod ** 2 + 1)) /
      (1 + Math.log(1 + Math.log(prod ** 2 + 1)))) *
    100;
  const progressDys = dys;

  useEffect(() => {
    if (dys % 5 == 4) setIsDialog(true);
  }, [dys]);

  useEffect(() => {
    if (dys % 3 == 2) {
      logAddDys("Dysfonctionnement votre production est moindre");
    }
  }, [dys]);

  function onEnd() {
    setIsDialog(false);
  }

  return (
    <div className="flex flex-col">
      <div>
        <Indicateurs progressProd={progressProd} progressDys={progressDys} />
      </div>
      <h1>Bureau</h1>
      <div className="log-box">
        {logs.length === 0 ? (
          <p className="log-entry">Aucune action encore.</p>
        ) : (
          logs.map((log, index) => (
            <div key={index} className="log-entry">
              {log}
            </div>
          ))
        )}
      </div>
      {isDialog && <Dialogues onEnd={onEnd} />}
    </div>
  );
}
