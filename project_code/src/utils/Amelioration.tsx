import { useEffect, useState } from "react";
import { Upgrade } from "../Ameliorations";

interface AmeliorationProps {
  upgrade: Upgrade;
  addClick: (gain: number, price: number) => void;
  addAmelioration: () => void;
}

export function Amelioration({
  upgrade,
  addClick,
  addAmelioration,
}: AmeliorationProps) {
  const [selectedUpgrade, setSelectedUpgrade] = useState<boolean>(false);

  const handleInfo = () => {
    setSelectedUpgrade(!selectedUpgrade);
  };

  const handleClick = (upgrade: Upgrade) => {
    addClick(upgrade.multiplier, upgrade.cost);
    addAmelioration();
    console.log("Acheté");
    upgrade.isPurchased++;
  };

  useEffect(() => {}, []);

  return (
    <li key={upgrade.id}>
      <button onClick={() => handleInfo()}>{upgrade.name}</button>

      <button onClick={() => handleClick(upgrade)}>Acheter</button>
      {selectedUpgrade && (
        <div>
          <h3>Détail de l'amélioration</h3>
          <p>Coût : {upgrade.cost}</p>
          <p>
            <strong>{upgrade.name}</strong>
          </p>
          <p>{upgrade.description}</p>
        </div>
      )}
    </li>
  );
}
