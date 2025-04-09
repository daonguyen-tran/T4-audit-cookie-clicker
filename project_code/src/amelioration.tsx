import { useEffect, useState } from "react";


interface AmeliorationProps {
    gold: number;
}

interface Upgrade {
    id: number;
    name: string;
    cost: number;
    description: string;
    multiplier: number;
    isPurchased: boolean;
}

export default function Amelioration({gold}: AmeliorationProps) {
    const [selectedUpgrade, setSelectedUpgrade] = useState<Upgrade | null>(null);
    const [upgrades, setUpgrades] = useState<Upgrade[]>([
        {
            id: 1,
            name: "Formation Excel",
            cost: 50,
            description: "Améliore l'efficacité bureautique (+0.1/productivité)",
            multiplier: 0.1,
            isPurchased: false,
        },
        {
            id: 2,
            name: "Assistant RH",
            cost: 150,
            description: "Ajoute un assistant pour générer plus (+0.3/productivité)",
            multiplier: 0.3,
            isPurchased: false,
        },
        {
            id: 3,
            name: "Système automatisé",
            cost: 300,
            description: "Automatise des tâches répétitives (+0.5/productivité)",
            multiplier: 0.5,
            isPurchased: false,
        },
    ]);
    
    
    const handleSelect = (upgrade: Upgrade) => {
        setSelectedUpgrade(upgrade);
    }

    const handleClick = (id: number) => {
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
                        
                        <button onClick={()=>handleClick(upgrade.id)}>Acheter</button>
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