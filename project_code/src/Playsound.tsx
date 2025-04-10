export default function PlaySound(filename : string) {
    const audio = new Audio(filename);
    audio.play();
  };
  