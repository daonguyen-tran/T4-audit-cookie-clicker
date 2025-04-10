import Indicateurs from "./indicateurs.tsx";

interface propsBureau {
  prod: number;
  dys: number;
}

export default function Bureau({ prod, dys }: propsBureau) {
  //const progressProd = Math.min((gainSecond / 1000) * 100, 100);
  const progressProd =
    (Math.log(1 + Math.log(prod ** 2 + 1)) /
      (1 + Math.log(1 + Math.log(prod ** 2 + 1)))) *
    100;
  const progressDys = dys;
  return (
    <>
      <Indicateurs progressProd={progressProd} progressDys={progressDys} />
    </>
  );
}
