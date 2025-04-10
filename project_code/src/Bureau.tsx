import React from 'react';

interface BureauProps {
  logs: string[];
  addLog: (message: string) => void;
}

const Bureau: React.FC<BureauProps> = ({ logs, addLog }) => {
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
    </>
  );
};

export default Bureau;
