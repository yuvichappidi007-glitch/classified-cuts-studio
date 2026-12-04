import "./fonts";
import { Composition, Folder, Still } from "remotion";
import { Avatar } from "./stills/Avatar";
import { FactCat, factCatScenes } from "./movies/FactCat";
import { FactDragonfly, factDragonflyScenes } from "./movies/FactDragonfly";
import { FactRat, factRatScenes } from "./movies/FactRat";
import { FactPigeon, factPigeonScenes } from "./movies/FactPigeon";
import { FactTiger, factTigerScenes } from "./movies/FactTiger";
import { FactCorona, factCoronaScenes } from "./movies/FactCorona";
import { FactCatfish, factCatfishScenes } from "./movies/FactCatfish";
import { FactCoin, factCoinScenes } from "./movies/FactCoin";
import { FactSpike, factSpikeScenes } from "./movies/FactSpike";
import { FactAzorian, factAzorianScenes } from "./movies/FactAzorian";
import { Fact012FakeMovie, fact012Scenes } from "./movies/Fact012FakeMovie";
import { Fact013GreatSeal, fact013GreatSealScenes } from "./movies/Fact013GreatSeal";
import { Fact015LimpingLady, fact015Scenes } from "./movies/Fact015LimpingLady";
import { Fact016Enigma, fact016EnigmaScenes } from "./movies/Fact016Enigma";
import { Fact018Venona, fact018VenonaScenes } from "./movies/Fact018Venona";
import { Fact014Matchbox, fact014MatchboxScenes } from "./movies/Fact014Matchbox";
import { Fact017Microdot, fact017MicrodotScenes } from "./movies/Fact017Microdot";
import { Fact019Compact, fact019CompactScenes } from "./movies/Fact019Compact";
import { Fact011Pipe, fact011PipeScenes } from "./movies/Fact011Pipe";
import { FPS, HEIGHT, WIDTH, movieLength } from "./lib/engine";
import { SpyCoffee, spyCoffeeScenes } from "./movies/SpyCoffee";
import { SpyDisarm, spyDisarmScenes } from "./movies/SpyDisarm";
import { SpyPen, spyPenScenes } from "./movies/SpyPen";
import { KidsBanana, kidsBananaScenes } from "./movies/KidsBanana";
import { Ep2Disarm60, ep2Scenes } from "./movies/Ep2Disarm60";
import { Ep3Pen60, ep3Scenes } from "./movies/Ep3Pen60";
import { Ep4DisarmPart2, ep4Scenes } from "./movies/Ep4DisarmPart2";
import { Ep5Handler, ep5Scenes } from "./movies/Ep5Handler";
import { Ep6Barista, ep6Scenes } from "./movies/Ep6Barista";
import { Ep7Receipt, ep7Scenes } from "./movies/Ep7Receipt";
import { Ep8Locker, ep8Scenes } from "./movies/Ep8Locker";
import { Ep9Platform8, ep9Scenes } from "./movies/Ep9Platform8";
import { Ep10WhiteCup, ep10Scenes } from "./movies/Ep10WhiteCup";
import { KidsCookie, kidsCookieScenes } from "./movies/KidsCookie";
import { KidsRocket, kidsRocketScenes } from "./movies/KidsRocket";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="SpyFacts">
        <Composition id="FactCat" component={FactCat} durationInFrames={movieLength("fact-cat", factCatScenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
        <Composition id="FactDragonfly" component={FactDragonfly} durationInFrames={movieLength("fact-dragonfly", factDragonflyScenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
        <Composition id="FactRat" component={FactRat} durationInFrames={movieLength("fact-rat", factRatScenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
        <Composition id="FactPigeon" component={FactPigeon} durationInFrames={movieLength("fact-pigeon", factPigeonScenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
        <Composition id="FactCorona" component={FactCorona} durationInFrames={movieLength("fact-corona", factCoronaScenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
        <Composition id="FactTiger" component={FactTiger} durationInFrames={movieLength("fact-tiger", factTigerScenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
        <Composition id="FactCatfish" component={FactCatfish} durationInFrames={movieLength("fact-catfish", factCatfishScenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
        <Composition id="FactCoin" component={FactCoin} durationInFrames={movieLength("fact-coin", factCoinScenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
        <Composition id="FactSpike" component={FactSpike} durationInFrames={movieLength("fact-spike", factSpikeScenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
        <Composition id="FactAzorian" component={FactAzorian} durationInFrames={movieLength("fact-azorian", factAzorianScenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
        <Composition id="Fact012FakeMovie" component={Fact012FakeMovie} durationInFrames={movieLength("fact-012-fakemovie", fact012Scenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
        <Composition id="Fact013GreatSeal" component={Fact013GreatSeal} durationInFrames={movieLength("fact-013-greatseal", fact013GreatSealScenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
        <Composition id="Fact015LimpingLady" component={Fact015LimpingLady} durationInFrames={movieLength("fact-015-limpinglady", fact015Scenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
        <Composition id="Fact016Enigma" component={Fact016Enigma} durationInFrames={movieLength("fact-016-enigma", fact016EnigmaScenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
        <Composition id="Fact018Venona" component={Fact018Venona} durationInFrames={movieLength("fact-018-venona", fact018VenonaScenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
        <Composition id="Fact014Matchbox" component={Fact014Matchbox} durationInFrames={movieLength("fact-014-matchbox", fact014MatchboxScenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
        <Composition id="Fact017Microdot" component={Fact017Microdot} durationInFrames={movieLength("fact-017-microdot", fact017MicrodotScenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
        <Composition id="Fact019Compact" component={Fact019Compact} durationInFrames={movieLength("fact-019-compact", fact019CompactScenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
        <Composition id="Fact011Pipe" component={Fact011Pipe} durationInFrames={movieLength("fact-011-pipe", fact011PipeScenes)} fps={FPS} width={WIDTH} height={HEIGHT} />
      </Folder>
      <Folder name="Branding">
        <Still id="AvatarVega" component={Avatar} width={1080} height={1080} defaultProps={{ variant: "vega" as const }} />
        <Still id="AvatarStamp" component={Avatar} width={1080} height={1080} defaultProps={{ variant: "stamp" as const }} />
        <Still id="AvatarIcon" component={Avatar} width={1080} height={1080} defaultProps={{ variant: "icon" as const }} />
      </Folder>
      <Folder name="Translations">
        <Composition
          id="Ep2Disarm60-DE"
          component={Ep2Disarm60}
          durationInFrames={movieLength("ep2-disarm60", ep2Scenes, "de")}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{ lang: "de" }}
        />
        <Composition
          id="Ep2Disarm60-ES"
          component={Ep2Disarm60}
          durationInFrames={movieLength("ep2-disarm60", ep2Scenes, "es")}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{ lang: "es" }}
        />
        <Composition
          id="Ep3Pen60-DE"
          component={Ep3Pen60}
          durationInFrames={movieLength("ep3-pen60", ep3Scenes, "de")}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{ lang: "de" }}
        />
        <Composition
          id="Ep3Pen60-ES"
          component={Ep3Pen60}
          durationInFrames={movieLength("ep3-pen60", ep3Scenes, "es")}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{ lang: "es" }}
        />
      </Folder>
      <Folder name="Season1">
        <Composition
          id="Ep2Disarm60"
          component={Ep2Disarm60}
          durationInFrames={movieLength("ep2-disarm60", ep2Scenes)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="Ep3Pen60"
          component={Ep3Pen60}
          durationInFrames={movieLength("ep3-pen60", ep3Scenes)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="Ep4DisarmPart2"
          component={Ep4DisarmPart2}
          durationInFrames={movieLength("ep4-disarm-p2", ep4Scenes)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="Ep5Handler"
          component={Ep5Handler}
          durationInFrames={movieLength("ep5-handler", ep5Scenes)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="Ep6Barista"
          component={Ep6Barista}
          durationInFrames={movieLength("ep6-barista", ep6Scenes)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="Ep7Receipt"
          component={Ep7Receipt}
          durationInFrames={movieLength("ep7-receipt", ep7Scenes)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="Ep8Locker"
          component={Ep8Locker}
          durationInFrames={movieLength("ep8-locker", ep8Scenes)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="Ep9Platform8"
          component={Ep9Platform8}
          durationInFrames={movieLength("ep9-platform8", ep9Scenes)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="Ep10WhiteCup"
          component={Ep10WhiteCup}
          durationInFrames={movieLength("ep10-whitecup", ep10Scenes)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
      </Folder>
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
