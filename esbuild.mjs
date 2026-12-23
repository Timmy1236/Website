import { argv } from "node:process";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { analyzeMetafile, build, context } from "esbuild";
import { glsl } from "esbuild-plugin-glsl";

const isWatch = argv[2] === "watch";

function metafilePlugin(outputPath, label) {
  return {
    name: `metafile-${label}`,
    setup(buildApi) {
      buildApi.onEnd(async (result) => {
        if (!result.metafile || result.errors.length > 0) return;

        await mkdir(dirname(outputPath), { recursive: true });
        await writeFile(outputPath, JSON.stringify(result.metafile));

        const summary = await analyzeMetafile(result.metafile);
        console.log(`\n--- ${label} ---\n${summary}`);
      });
    }
  };
}

const mainOptions = {
  entryPoints: [
    { in: "src/main/app/app.ts", out: "main/app" },
    { in: "src/main/css/main.css", out: "main/styles" }
  ],
  outdir: "public/main/dist",
  plugins: [glsl({ minify: true }), metafilePlugin("dist-meta/meta-main.json", "main")],
  bundle: true,
  splitting: true,
  format: "esm",
  minify: true,
  external: ["/assets/*"],
  metafile: true
};

const libraryOptions = {
  entryPoints: [{ in: "src/library/css/main.css", out: "library/styles" }],
  outdir: "public/library/dist",
  plugins: [metafilePlugin("dist-meta/meta-library.json", "library")],
  bundle: true,
  minify: true,
  external: ["/assets/*"],
  metafile: true
};

const publicOptions = {
  entryPoints: [{ in: "src/public/elements.css", out: "elements" }],
  outdir: "public/",
  plugins: [metafilePlugin("dist-meta/meta-public.json", "public")],
  bundle: true,
  minify: true,
  metafile: true
};

if (isWatch) {
  const contexts = await Promise.all([
    context(mainOptions),
    context(libraryOptions),
    context(publicOptions)
  ]);
  await Promise.all(contexts.map(ctx => ctx.watch()));
  console.log("Watching...");
}
else {
  await Promise.all([
    build(mainOptions),
    build(libraryOptions),
    build(publicOptions)
  ]);
}
