import { useEffect, useState } from "react";

enum Type {
    second,
    click
}

interface AmeliorationProps {
    addGainSecond: (gain: number, price: number) => void;
    addGainClick: (gain: number, price: number) => void;
    addLog: (message: string) => void;
}

interface Upgrade {
    id: number;
    name: string;
    cost: number;
    description: string;
    multiplier: number;
    isPurchased: boolean;
    type: Type;
}

export default function Amelioration({addGainSecond, addGainClick,addLog}: AmeliorationProps) {
    const [selectedUpgrade, setSelectedUpgrade] = useState<Upgrade | null>(null);
    const [upgrades, setUpgrades] = useState<Upgrade[]>([
        {
            id: 1,
            name: "Formation Excel",
            cost: 30,
            description: "Améliore l'efficacité bureautique (+5/clic)",
            multiplier: 1,
            isPurchased: false,
            type: Type.click
        },
        {
            id: 2,
            name: "Assistant RH",
            cost: 80,
            description: "Ajoute un assistant pour générer plus (+5/sec)",
            multiplier: 2,
            isPurchased: false,
            type: Type.second
        },
        {
            id: 3,
            name: "Système automatisé",
            cost: 300,
            description: "Automatise des tâches répétitives (+3/sec)",
            multiplier: 3,
            isPurchased: false,
            type: Type.second
        },
        {
            id: 4,
            name: "Logiciel de gestion RH",
            cost: 500,
            description: "Optimise les processus RH (+2/s)",
            multiplier: 2,
            isPurchased: false,
            type: Type.second,
          },
          {
            id: 5,
            name: "Recruteur externe",
            cost: 750,
            description: "Augmente les recrutements (+3/s)",
            multiplier: 3,
            isPurchased: false,
            type: Type.second,
          },
          {
            id: 6,
            name: "Séminaire de cohésion",
            cost: 900,
            description: "Boost temporaire de motivation (+2/clic)",
            multiplier: 2,
            isPurchased: false,
            type: Type.click,
          },
          {
            id: 7,
            name: "Plan de carrière personnalisé",
            cost: 1200,
            description: "Les employés sont plus efficaces (+4/s)",
            multiplier: 4,
            isPurchased: false,
            type: Type.second,
          },
          {
            id: 8,
            name: "Machine à café premium",
            cost: 1500,
            description: "Le café booste la productivité (+3/clic)",
            multiplier: 3,
            isPurchased: false,
            type: Type.click,
          },
          {
            id: 9,
            name: "Formation continue",
            cost: 1800,
            description: "Des formations régulières (+5/s)",
            multiplier: 5,
            isPurchased: false,
            type: Type.second,
          },
          {
            id: 10,
            name: "Charte bien-être au travail",
            cost: 2200,
            description: "Bonheur au travail = efficacité (+4/clic)",
            multiplier: 4,
            isPurchased: false,
            type: Type.click,
          },
          {
            id: 11,
            name: "Département Innovation RH",
            cost: 3000,
            description: "Améliorations constantes des process (+7/s)",
            multiplier: 7,
            isPurchased: false,
            type: Type.second,
          },
          {
            id: 12,
            name: "Bureau en flex office",
            cost: 4000,
            description: "Les gens cliquent plus vite dans des open spaces modernes (+6/clic)",
            multiplier: 6,
            isPurchased: false,
            type: Type.click,
          },
          {
            id: 13,
            name: "Semaine de 4 jours",
            cost: 5000,
            description: "Moins de fatigue, plus d'efficacité (+10/s)",
            multiplier: 10,
            isPurchased: false,
            type: Type.second,
          }
    ]);
    
    
    const handleInfo = (upgrade: Upgrade) => {
        setSelectedUpgrade(upgrade);
        addLog(`Détail de l'amélioration: ${upgrade.name} \n
                Coût: ${upgrade.cost} \n
                Description: ${upgrade.description}
            `);

    }

    const handleClick = (upgrade: Upgrade) => {
        if (upgrade.isPurchased) {
            return;
        }

        if (upgrade.type == Type.click) {
            addGainClick(upgrade.multiplier, upgrade.cost);
            console.log('Acheté');
        }
        else {
            addGainSecond(upgrade.multiplier, upgrade.cost);
            console.log('Acheté');
        }
        
    }

    useEffect(() => {

    }, []);

    return (
        <>
            <h2 className="font-bold">Améliorations</h2>
            <ul>
                {upgrades.map((upgrade) => (
                    <li key={upgrade.id}>
                        <button onClick={()=>handleInfo(upgrade)}>
                            {upgrade.name}
                        </button>
                        
                        <button onClick={()=>handleClick(upgrade)}>Acheter</button>
                    </li>
                ))
                }
            </ul>
            
            {selectedUpgrade && (
                <div>
                    <h3>Détail de l'amélioration</h3>
                    <p>Coût : {selectedUpgrade.cost}</p>
                    <p><strong>{selectedUpgrade.name}</strong></p>
                    <p>{selectedUpgrade.description}</p>
                </div>
            )}
        </>
    )
}