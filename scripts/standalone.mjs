import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { build } from "vite";

// Build the offline edition separately so embedding its resources does not
// enlarge the browser entry point or overwrite the external web assets.
const outDir = await mkdtemp(join(tmpdir(), "frontier-standalone-"));
try {
  await build({
    mode: "standalone",
    build: { outDir, emptyOutDir: true },
  });
  let html = await readFile(join(outDir, "index.html"), "utf8");
  const js = html.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/);
  const css = html.match(/<link rel="stylesheet" crossorigin href="([^"]+)">/);
  if (!js || !css) throw new Error("Unexpected Vite standalone output");
  const [code, style] = await Promise.all([
    readFile(join(outDir, js[1]), "utf8"),
    readFile(join(outDir, css[1]), "utf8"),
  ]);
  html = html
    .replace(js[0], "")
    .replace(css[0], () => "<style>" + style + "</style>")
    .replace("</body>", () =>
      '<script type="module">' +
      code.replace(/<\/script/gi, "<\\/script") +
      "</script></body>",
    );
  await writeFile("dist/林间哨站.html", html);
} finally {
  await rm(outDir, { recursive: true, force: true });
}
