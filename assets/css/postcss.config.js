const fs = require("fs");
const path = require("path");

const rootDir = process.cwd();
const themeDir = path.resolve(__dirname, "../../themes/blist");

function resolveCssImport(id, basedir, importOptions) {
  const bases = [basedir, ...(importOptions.path || []), rootDir];
  const candidates = [];
  for (const base of bases) {
    candidates.push(path.resolve(base, id));
    if (!id.endsWith(".css")) {
      candidates.push(path.resolve(base, id + ".css"));
    }
  }
  for (const candidate of candidates) {
    if (candidate.startsWith(rootDir) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  throw new Error(`Failed to find '${id}' in [${bases.join(", ")}]`);
}

module.exports = {
  plugins: [
    require("postcss-import")({
      path: [themeDir],
      resolve: resolveCssImport,
    }),
    require("tailwindcss")(path.join(themeDir, "assets/css/tailwind.config.js")),
    require("autoprefixer")({
      overrideBrowserslist: [
        "last 1 version",
        "> 1%",
        "maintained node versions",
        "not dead",
      ],
      stats: {},
    }),
  ],
};
