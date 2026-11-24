import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Fonts are bundled in public/fonts so rendering works fully offline.
for (const family of ["Bebas Neue", "Luckiest Guy", "Share Tech Mono", "Fredoka"]) {
  loadFont({ family, url: staticFile(`fonts/${family.replace(/ /g, "")}.woff2`) });
}
