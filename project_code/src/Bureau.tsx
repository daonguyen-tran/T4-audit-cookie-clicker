import { useEffect, useState } from "react";
import Dialogues from "./Dialogues";
import Indicateurs from "./indicateurs";

interface propsBureau {
  prod: number;
  dys: number;
  logs: string[];
}

export default function Bureau({ prod, dys, logs }: propsBureau) {
  const [isDialog, setIsDialog] = useState(false);
  const progressProd =
    (Math.log(1 + Math.log(prod ** 2 + 1)) /
      (1 + Math.log(1 + Math.log(prod ** 2 + 1)))) *
    100;
  const progressDys = dys;

  useEffect(() => {
    if (dys == 3) setIsDialog(true);
  }, [dys]);

  function onEnd() {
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
