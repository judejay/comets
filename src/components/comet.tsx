import { cometData } from "../data/cometsData";
interface CometProps {
  name: string;
  date: string;
  ra: string;
  dec: string;
  delta: string;
  r: string;
  elong: string;
  m1: string;
  bestTime: string;
}

function Comet({
  name,
  date,
  ra,
  dec,
  delta,
  r,
  elong,
  m1,
  bestTime,
}: CometProps) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Date: {date}</p>
      <p>RA: {ra}</p>
      <p>Dec: {dec}</p>
      <p>Delta: {delta} AU</p>
      <p>r: {r} AU</p>
      <p>Elongation: {elong}</p>
      <p>Magnitude (m1): {m1}</p>
      <p>Best Time to Observe: {new Date(bestTime).toLocaleString()}</p>
    </div>
  );
}

export default Comet;
