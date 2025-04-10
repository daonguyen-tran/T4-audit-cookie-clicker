import { useEffect, useState } from "react";
import { Amelioration } from "./utils/Amelioration.tsx";

export enum Type {
  second,
  click,
}

interface AmeliorationProps {
  addGainSecond: (gain: number, price: number) => void;
  addGainClick: (gain: number, price: number) => void;
  addAmelioration: (val: number) => void;
}

export interface Upgrade {
  id: number;
  name: string;
  cost: number;
  description: string;
  multiplier: number;
  isPurchased: number;
  type: Type;
}
const upgrades: Upgrade[] = [
  /*
  {
    id: -1,
    name: "Test Second",
    cost: 1,
    description: "TEST (+5/second)",
    multiplier: 5,
    isPurchased: 0,
    type: Type.second,
  },
  {
    id: 0,
    name: "Test Click",
    cost: 1,
    description: "TEST (+5/clic)",
    multiplier: 5,
    isPurchased: 0,
    type: Type.click,
  },
  */
  {
    id: 1,
    name: "Formation bureautique",
    cost: 2,
    description: "Améliore l'efficacité sur un ordi (+1/clic)",
    multiplier: 1,
    isPurchased: 0,
    type: Type.click,
  },
  {
    id: 2,
    name: "stagiaire RH",
    cost: 5,
    description: "Ajoute un stagiaire incompétent à exploiter (+2/sec)",
    multiplier: 2,
    isPurchased: 0,
    type: Type.second,
  },

  {
    id: 3,
    name: "Assistant RH",
    cost: 10,
    description: "Ajoute un assitant pour travailler à votre place (+5/sec)",
    multiplier: 5,
    isPurchased: 0,
    type: Type.second,
  },

  {
    id: 4,
    name: "Logiciel de gestion RH",
    cost: 20,
    description: "Améliorer la gestion des ressources humaines (+10/sec)",
    multiplier: 10,
    isPurchased: 0,
    type: Type.second,
  },
  {
    id: 5,
    name: "Système automatisé",
    cost: 50,
    description: "Automatise des tâches répétitives (+30/sec)",
    multiplier: 30,
    isPurchased: 0,
    type: Type.second,
  },
  {
    id: 6,
    name: "Recruteur externe",
    cost: 75,
    description: "Améliorer la qualité des recrutements (+50/sec)",
    multiplier: 50,
    isPurchased: 0,
    type: Type.second,
  },
  {
    id: 7,
    name: "Séminaire de cohésion",
    cost: 100,
    description:
      "Améliorer la cohésion d'équipe pour une plus grande motivation (+10/clic)",
    multiplier: 10,
    isPurchased: 0,
    type: Type.click,
  },
  {
    id: 8,
    name: "Plan de carrière personnalisé",
    cost: 200,
    description:
      "Les employés sont plus efficaces car ils comprennent leur présence ici (+100/sec)",
    multiplier: 100,
    isPurchased: 0,
    type: Type.second,
  },
  {
    id: 9,
    name: "Machine à café premium",
    cost: 200,
    description: "Tout est dans le titre (+20/clic)",
    multiplier: 20,
    isPurchased: 0,
    type: Type.click,
  },
  {
    id: 10,
    name: "Formation continue",
    cost: 300,
    description:
      "Des formations régulières pour gagner en performance (+150/sec)",
    multiplier: 150,
    isPurchased: 0,
    type: Type.second,
  },
  {
    id: 11,
    name: "Charte bien-être au travail",
    cost: 300,
    description:
      "Faire des câlins aux arbres pour améliorer le bien être (+50/clic)",
    multiplier: 50,
    isPurchased: 0,
    type: Type.click,
  },
  {
    id: 12,
    name: "Bureau en flex office",
    cost: 500,
    description:
      "Les gens cliquent plus vite dans des open spaces modernes (+100/clic)",
    multiplier: 100,
    isPurchased: 0,
    type: Type.click,
  },
  {
    id: 13,
    name: "Semaine de 4 jours",
    cost: 1000,
    description: "Moins de fatigue, plus d'efficacité (500/sec)",
    multiplier: 500,
    isPurchased: 0,
    type: Type.second,
  },
];

export default function Ameliorations({
  addGainSecond,
  addGainClick,
}: AmeliorationProps) {
  return (
    <>
      <h2 className="font-bold">Améliorations</h2>
      <ul>
        {upgrades.map((upgrade) => (
          <Amelioration
            upgrade={upgrade}
            addClick={upgrade.type == Type.click ? addGainClick : addGainSecond}
          />
        ))}
      </ul>
    </>
  );
}
// Ajouter l'affichage des infos du upgrade cliqué
