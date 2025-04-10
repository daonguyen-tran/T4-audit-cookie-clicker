import Indicateurs from "./indicateurs.tsx";

export default function Bureau() {
  const gainSecond = 100; // mettre cette valeur en props
  const progress = Math.min((gainSecond / 1000) * 100, 100);
  return (
    
    <>
      <Indicateurs progress={progress}/>
    </>
  );
}
