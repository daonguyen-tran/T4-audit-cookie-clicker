import React from 'react';
import Dialogues from './Dialogues';
import Indicateurs from './indicateurs';

interface BureauProps {
  logs: string[];
  addLog: (message: string) => void;
}

export default function Bureau({logs, addLog}: BureauProps) {
  const gainSecond = 100; // mettre cette valeur en props
  const progress = Math.min((gainSecond / 1000) * 100, 100);

  function onEnd() {

  }

  return (
    
    <>
      <Indicateurs progress={progress}/>
      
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

      <Dialogues onEnd={onEnd}/>
    </>
  );
}
