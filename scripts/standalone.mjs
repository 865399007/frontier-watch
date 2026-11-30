import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
// The bundle has no external imports or assets. Inline it for offline file:// play.
let html = await readFile("dist/index.html", "utf8");
const js = html.match(
  /<script type="module" crossorigin src="([^"]+)"><\/script>/,
);
const css = html.match(/<link rel="stylesheet" crossorigin href="([^"]+)">/);
if (!js || !css) throw new Error("Unexpected Vite output");
const code = await readFile(join("dist", js[1]), "utf8"),
  style = await readFile(join("dist", css[1]), "utf8");
html = html
  .replace(js[0], "")
  .replace(css[0], () => "<style>" + style + "</style>")
  .replace(
    "</body>",
    () =>
      '<script type="module">' +
      code.replace(/<\/script/gi, "<\\/script") +
      "</script></body>",
  );
await writeFile("dist/林间哨站.html", html);
