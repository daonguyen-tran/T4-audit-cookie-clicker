import React from 'react';
import Dialogues from './Dialogues';

interface BureauProps {
  logs: string[];
  addLog: (message: string) => void;
}

const Bureau: React.FC<BureauProps> = ({ logs, addLog }) => {

  function onEnd() {

  }
  
  return (
    <>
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

      <div>
        <Dialogues onEnd={onEnd}/>
      </div>
    </>
  );
};

export default Bureau;
