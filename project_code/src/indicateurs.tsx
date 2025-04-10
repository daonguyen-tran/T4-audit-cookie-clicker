import ProgressBar from './utils/ProgressBar.tsx'


interface IndicateursProps{
  progress: number;
}

export default function Indicateurs({progress}: IndicateursProps) {
  return <>
        <ProgressBar progress={progress} color="bg-blue-500" />

        <ProgressBar progress={progress} color="bg-red-500" />
  </>;
}