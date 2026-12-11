import { execFileSync, execSync } from "node:child_process";
import { cpSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const root = resolve(".");
const siteUrl = process.env.VITE_SITE_URL || "https://matt31101.github.io/Barberia";
const basePath = process.env.VITE_BASE_PATH || "/Barberia/";
const temp = mkdtempSync(join(tmpdir(), "mancebo-pages-"));

function git(args, cwd) {
  execFileSync("git", args, { cwd, stdio: "inherit", env: process.env });
}

function gitValue(args, cwd) {
  return execFileSync("git", args, { cwd, encoding: "utf8", env: process.env }).trim();
}

try {
  console.log(`Build para ${siteUrl} (base ${basePath})`);
  execSync("npm run build", {
    cwd: root,
    stdio: "inherit",
    env: { ...process.env, VITE_SITE_URL: siteUrl, VITE_BASE_PATH: basePath },
  });

  for (const entry of readdirSync(join(root, "dist"))) {
    cpSync(join(root, "dist", entry), join(temp, entry), { recursive: true });
  }
  writeFileSync(join(temp, ".nojekyll"), "", "utf8");

  const remote = gitValue(["remote", "get-url", "origin"], root);
  const userName = gitValue(["config", "user.name"], root) || "Mancebo Deploy";
  const userEmail = gitValue(["config", "user.email"], root) || "deploy@mancebo.uy";

  git(["init", "-b", "gh-pages"], temp);
  git(["config", "user.name", userName], temp);
  git(["config", "user.email", userEmail], temp);
  git(["add", "-A"], temp);
  git(["commit", "-m", "deploy: GitHub Pages"], temp);
  git(["remote", "add", "origin", remote], temp);
  git(["push", "--force", "origin", "gh-pages"], temp);

  console.log(`\nPublicado en ${siteUrl}/`);
} finally {
  rmSync(temp, { recursive: true, force: true });
}
