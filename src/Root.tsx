import "./fonts";
import { Composition, Folder } from "remotion";
import { FPS, HEIGHT, WIDTH, movieLength } from "./lib/engine";
import { SpyCoffee, spyCoffeeScenes } from "./movies/SpyCoffee";
import { SpyDisarm, spyDisarmScenes } from "./movies/SpyDisarm";
import { SpyPen, spyPenScenes } from "./movies/SpyPen";
import { KidsBanana, kidsBananaScenes } from "./movies/KidsBanana";
import { KidsCookie, kidsCookieScenes } from "./movies/KidsCookie";
import { KidsRocket, kidsRocketScenes } from "./movies/KidsRocket";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Spy">
        <Composition
          id="SpyCoffeeHeist"
          component={SpyCoffee}
          durationInFrames={movieLength("spy-coffee", spyCoffeeScenes)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="SpyDisarm"
          component={SpyDisarm}
          durationInFrames={movieLength("spy-disarm", spyDisarmScenes)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="SpyPen"
          component={SpyPen}
          durationInFrames={movieLength("spy-pen", spyPenScenes)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
      </Folder>
      <Folder name="Kids">
        <Composition
          id="KidsBananaPeel"
          component={KidsBanana}
          durationInFrames={movieLength("kids-banana", kidsBananaScenes)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="KidsCookieCat"
          component={KidsCookie}
          durationInFrames={movieLength("kids-cookie", kidsCookieScenes)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="KidsBurpRocket"
          component={KidsRocket}
          durationInFrames={movieLength("kids-rocket", kidsRocketScenes)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
      </Folder>
    </>
  );
};
