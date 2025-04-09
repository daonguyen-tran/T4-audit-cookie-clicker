import { useEffect, useState } from "react";

enum Type {
    select,
    click
}

interface AmeliorationProps {
    addGainSecond: (gain: number, price: number) => void;
    addGainClick: (gain: number, price: number) => void;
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

export default function Amelioration({addGainSecond, addGainClick}: AmeliorationProps) {
    const [selectedUpgrade, setSelectedUpgrade] = useState<Upgrade | null>(null);
    const [upgrades, setUpgrades] = useState<Upgrade[]>([
        {
            id: 1,
            name: "Formation Excel",
            cost: 10,
            description: "Améliore l'efficacité bureautique (+0.1/productivité)",
            multiplier: 5,
            isPurchased: false,
            type: Type.click
        },
        {
            id: 2,
            name: "Assistant RH",
            cost: 20,
            description: "Ajoute un assistant pour générer plus (+0.3/productivité)",
            multiplier: 5,
            isPurchased: false,
            type: Type.select
        },
        {
            id: 3,
            name: "Système automatisé",
            cost: 30,
            description: "Automatise des tâches répétitives (+0.5/productivité)",
            multiplier: 3,
            isPurchased: false,
            type: Type.select
        },
    ]);
    
    
    const handleSelect = (upgrade: Upgrade) => {
        setSelectedUpgrade(upgrade);
    }

    const handleClick = (upgrade: Upgrade) => {
        if (upgrade.type == Type.click) {
            addGainClick(upgrade.multiplier, upgrade.cost);
        }
        else {
            addGainSecond(upgrade.multiplier, upgrade.cost);
        }
        console.log('Acheté');
    }

    useEffect(() => {

    }, []);

    return (
        <>
            <h2>Améliorations</h2>
            <ul>
                {upgrades.map((upgrade) => (
                    <li key={upgrade.id}>
                        <button onClick={()=>handleSelect(upgrade)}>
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
                    <p><strong>{selectedUpgrade.name}</strong></p>
                    <p>{selectedUpgrade.description}</p>
                </div>
            )}
        </>
    )
}