import { useState,useEffect, useRef } from 'react'
import './Clicker.css'
import ProgressBar from './utils/ProgressBar.tsx'
import Amelioration from './Ameliorations.tsx'
import PlaySound from './Playsound.tsx'

interface propsClick {
  auto: number;
  manuel: number;
  gold: number;
  getDoc: (gold: number) => void;
}

export default function Clicker({ auto, manuel, gold, getDoc }: propsClick) {
  const [doc, setDoc] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDoc((doc) => doc + auto / 100);
    }, 10);
    return () => clearInterval(interval);
  }, [auto]);

  useEffect(() => {
    const interval = setInterval(() => {
      getDoc(doc);
    }, 10);
    return () => clearInterval(interval);
  }, [doc]);


  return (
    <>
      <div className="bg-[rgba(255,_255,_255,_0.05)] p-8 rounded-2xl shadow-[0_0_20px_rgba(97,_218,_251,_0.2)] flex flex-col items-center gap-6">
        <h1 className="">Doc : {Math.round(doc)}</h1>
        <h1 className="">Gold : {gold}</h1>
        <h2>Click Gain : {manuel}</h2>
        <h2>Second Gain : {auto}</h2>

        <img src="/src/assets/components/procClicker.png" 
          onClick={(e) => {setDoc((doc) => doc + manuel); PlaySound("src/assets/sounds/procClickerSE.mp3"); }} 
          alt="document"
          className="cursor-pointer w-80 h-80 transition-transform duration-100 active:scale-110">
        </img>
      </div>
    </>
  );
}



