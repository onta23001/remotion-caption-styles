import React from "react";
import { Composition } from "remotion";
import { Demo, DemoDuration } from "./Demo";
import { TestReal, TestRealDuration } from "./TestReal";
import {
  DEMO_FPS,
  DEMO_HEIGHT,
  DEMO_WIDTH,
} from "./types";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CaptionStylesDemo"
        component={Demo}
        durationInFrames={DemoDuration}
        fps={DEMO_FPS}
        width={DEMO_WIDTH}
        height={DEMO_HEIGHT}
        defaultProps={{ mode: "all" }}
      />
      <Composition
        id="HanaziPop"
        component={Demo}
        durationInFrames={DemoDuration}
        fps={DEMO_FPS}
        width={DEMO_WIDTH}
        height={DEMO_HEIGHT}
        defaultProps={{ mode: "hanazi" }}
      />
      <Composition
        id="SwissClean"
        component={Demo}
        durationInFrames={DemoDuration}
        fps={DEMO_FPS}
        width={DEMO_WIDTH}
        height={DEMO_HEIGHT}
        defaultProps={{ mode: "swiss" }}
      />
      <Composition
        id="SoftType"
        component={Demo}
        durationInFrames={DemoDuration}
        fps={DEMO_FPS}
        width={DEMO_WIDTH}
        height={DEMO_HEIGHT}
        defaultProps={{ mode: "soft" }}
      />
      {/* Komposisi test dengan aset produksi (bukan demo gradien). */}
      <Composition
        id="TestRealHanazi"
        component={TestReal}
        durationInFrames={TestRealDuration}
        fps={DEMO_FPS}
        width={DEMO_WIDTH}
        height={DEMO_HEIGHT}
        defaultProps={{ mode: "hanazi" }}
      />
      <Composition
        id="TestRealSoft"
        component={TestReal}
        durationInFrames={TestRealDuration}
        fps={DEMO_FPS}
        width={DEMO_WIDTH}
        height={DEMO_HEIGHT}
        defaultProps={{ mode: "soft" }}
      />
      <Composition
        id="TestRealSwiss"
        component={TestReal}
        durationInFrames={TestRealDuration}
        fps={DEMO_FPS}
        width={DEMO_WIDTH}
        height={DEMO_HEIGHT}
        defaultProps={{ mode: "swiss" }}
      />
    </>
  );
};
