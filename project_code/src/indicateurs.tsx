import ProgressBar from "./utils/ProgressBar.tsx";

interface IndicateursProps {
  progressProd: number;
  progressDys: number;
}

export default function Indicateurs({
  progressProd,
  progressDys,
}: IndicateursProps) {
  return (
    <>
      <ProgressBar
        progress={progressProd}
        color="bg-blue-500"
        name="Production"
      />

      <ProgressBar
        progress={progressDys}
        color="bg-red-500"
        name="Dysfonctionnement"
      />
    </>
  );
}
