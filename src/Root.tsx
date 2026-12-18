import { Composition } from "remotion";
import { Pilot } from "./Pilot";
import { Pilot2 } from "./Pilot2";
import { Pilot3 } from "./Pilot3";

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="Pilot"
        component={Pilot}
        durationInFrames={720}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Pilot2"
        component={Pilot2}
        durationInFrames={720}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Pilot3"
        component={Pilot3}
        durationInFrames={720}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};