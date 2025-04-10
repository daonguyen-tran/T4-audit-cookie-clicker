import React from 'react';
import Dialogues from './Dialogues';
import Indicateurs from './indicateurs';

interface BureauProps {
  logs: string[];
  addLog: (message: string) => void;
}

export default function Bureau() {
  const gainSecond = 100; // mettre cette valeur en props
  const progress = Math.min((gainSecond / 1000) * 100, 100);

  function onEnd() {

  }

  return (
    
    <>
      <Indicateurs progress={progress}/>
      <Dialogues onEnd={onEnd}/>
    </>
  );
}
