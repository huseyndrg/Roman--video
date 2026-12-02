import React from "react";
import {Composition} from "remotion";
import {RomanVideo} from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Roman"
      component={RomanVideo}
      durationInFrames={240}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
