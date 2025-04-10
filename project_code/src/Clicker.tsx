import { useState,useEffect, useRef } from 'react'
import './Clicker.css'
import ProgressBar from './other/ProgressBar.tsx'
import Amelioration from './amelioration'


export default function Clicker() {
  const [gold, setGold] = useState(0)
  const [gainSecond, setGainSecond] = useState(0)
  const [gainClick, setGainClick] = useState(1)
  const progress = Math.min((gainSecond / 1000) * 100, 100);
  const particlesRef = useRef<HTMLDivElement | null>(null);

  
  function addGainSecond(gain: number,price: number) {
    if(useGold(price)) {
      setGainSecond(gain+gainSecond)
    }
  }

  function addGainClick(gain: number,price: number) {
    if(useGold(price)) {
      setGainClick(gain+gainClick)
    }
  }

  function useGold(price: number) {
    if (gold - price >= 0) {
      setGold((gold) => gold - price);
      return true;
    }
    else {
      console.log("Not enough gold");
      return false;
    }
  }
  useEffect(() => {
    const interval = setInterval(() => {
      setGold((gold) => gold + gainSecond/100)
      console.log(`Click gains set to: ${gainSecond}`)

    }, 10);
    return () => clearInterval(interval);
}, [gainSecond]);

function playSound(filename : string) {
  const audio = new Audio(filename);
  audio.play();
};

// Fonction pour générer des particules au clic sur le bouton
function generateParticles(event: React.MouseEvent) {
  const particlesContainer = particlesRef.current;
  if (!particlesContainer) return;

  const numberOfParticles = 30; // Nombre de particules
  const clickX = event.clientX;
  const clickY = event.clientY;

  // Crée les particules (images) et les ajoute à l'élément conteneur
  for (let i = 0; i < numberOfParticles; i++) {
    const particle = document.createElement('img');
    particle.src = '/src/assets/components/coin.gif'; 
    particle.alt = 'particle';
    particle.classList.add(
      'absolute',
      'opacity-100',
      'pointer-events-none', // Les particules ne doivent pas interagir avec la souris
      'transition-all',
      'duration-[1s]', // Vitesse d'animation
      'w-[20px]', // Taille de chaque particule
      'h-[20px]' // Taille de chaque particule
    );

    // Position de départ
    particle.style.top = `${clickY - 10}px`; // Ajuste si nécessaire
    particle.style.left = `${clickX - 10}px`; // Ajuste si nécessaire

    const angle = Math.random() * Math.PI * 2; // Direction aléatoire
    const distance = Math.random() * 60 + 60; // Distance aléatoire
    const duration = Math.random() * 0.8 + 0.8; // Temps de vol aléatoire

    particle.style.animation = `moveParticle ${duration}s forwards`;

    // Ajouter l'animation de déplacement
    const keyframes = `
      @keyframes moveParticle {
        0% {
          transform: translate(0, 0);
          opacity: 1;
        }
        100% {
          transform: translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px);
          opacity: 0; /* Disparition */
        }
      }
    `;

    const styleSheet = document.styleSheets[0] as CSSStyleSheet;
    styleSheet.insertRule(keyframes, styleSheet.cssRules.length);

    particlesContainer.appendChild(particle);

    // Supprimer la particule après l'animation
    setTimeout(() => {
      particle.remove();
    }, duration * 1000);
  }
};

return (
  <>

          <div id="jauges">
            <div id="barreProduction">
              <ProgressBar progress={progress} color="bg-blue-500" />
            </div>
            <div id="barreDysfonctionnement">
              <ProgressBar progress={progress} color="bg-red-500" />
            </div>
          </div>
    

        <div id="clickerInterface" className='grid grid-cols-3 gap-4'>


          <div>
            <h1 className='text-red'>Gold : {Math.round(gold)}</h1>
            <h2>Click Gain : {gainClick}</h2>
            <h2>Second Gain : {gainSecond}</h2>

            <img src="/src/assets/components/procClicker.png" 
            onClick={(e) => {setGold((gold) => gold + gainClick); playSound("src/assets/sounds/procClickerSE.mp3"); generateParticles(e);}} 
            alt="document"
            className="cursor-pointer w-80 h-80 transition-transform duration-100 active:scale-110">

            </img>
            <button onClick={() => addGainClick(1, 10)} >
              Gain Click +1 || Price = 10
              
            </button>
            <button onClick={() => addGainSecond(1, 10)}>
              Gain Second +1 || Price = 10
            </button>
          </div>

          <div id="Bureau">

          </div>

          <div className="amelioration-zone">
              <Amelioration addGainSecond={addGainSecond} addGainClick={addGainClick} />
          </div>

      </div>

  </>
)


}



