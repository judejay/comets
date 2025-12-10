import { cometData } from "../data/cometsData";
import Comet from "./comet";
function CometList() {
  return (
    <div>
      {cometData.map((comet) => (
        <Comet
          key={comet.name}
          name={comet.name}
          date={comet.date}
          ra={comet.ra}
          dec={comet.dec}
          delta={comet.delta}
          r={comet.r}
          elong={comet.elong}
          m1={comet.m1}
          bestTime={comet.bestTime}
        />
      ))}
    </div>
  );
}

export default CometList;
