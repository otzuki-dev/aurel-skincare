// Builds the static export and publishes it to the gh-pages branch.
// GitHub Pages serves the project from /aurel-skincare.
import { execSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const repo = process.env.GITHUB_REPO || "otzuki-dev/aurel-skincare";
const basePath = "/aurel-skincare";

execSync("npm run build", {
  stdio: "inherit",
  env: { ...process.env, GITHUB_PAGES: "1", NEXT_PUBLIC_BASE_PATH: basePath },
});

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "aurel-pages-"));
fs.cpSync(path.resolve("out"), tmp, { recursive: true });
fs.writeFileSync(path.join(tmp, ".nojekyll"), "");

// Next writes RSC payloads for routes containing dots as nested folders,
// while the router prefetches them as flat "__next.a.b.txt" files.
function walkFiles(dir, base = dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walkFiles(full, base) : [{ full, rel: path.relative(base, full) }];
  });
}

function flattenRscPayloads(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("__next.")) {
      for (const { full: file, rel } of walkFiles(full)) {
        const flat = `${entry.name}.${rel.split(path.sep).join(".")}`;
        fs.copyFileSync(file, path.join(dir, flat));
      }
      fs.rmSync(full, { recursive: true, force: true });
    } else {
      flattenRscPayloads(full);
    }
  }
}
flattenRscPayloads(tmp);

const run = (cmd) => execSync(cmd, { cwd: tmp, stdio: "inherit" });
run("git init -q -b gh-pages");
run("git add -A");
run(
  'git -c user.name="OTZUKI" -c user.email="otzuki-dev@users.noreply.github.com" commit -q -m "Deploy static export"',
);
run(`git push -f https://github.com/${repo}.git HEAD:gh-pages`);

fs.rmSync(tmp, { recursive: true, force: true });
console.log(`published: https://otzuki-dev.github.io/aurel-skincare/`);
