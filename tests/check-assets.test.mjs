import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { validateAssetsRepo } from "../scripts/check-assets.mjs";

const REPO_ROOT = path.resolve(import.meta.dirname, "..");

function runGit(cwd, args) {
  const proc = spawnSync("git", args, { cwd, encoding: "utf8" });
  if (proc.status !== 0) {
    throw new Error(`git ${args.join(" ")} failed: ${proc.stderr}`);
  }
  return proc.stdout.trim();
}

function makeTempAssetsGitRepo(initialFiles = { "images/01/box-v1.png": "v1\n", "data/compteurs-v1.csv": "id\n1\n" }) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "gti525-assets-test-"));
  runGit(tmpDir, ["init"]);
  runGit(tmpDir, ["config", "user.name", "Test"]);
  runGit(tmpDir, ["config", "user.email", "test@example.invalid"]);

  const listed = Object.keys(initialFiles).join("\n");
  fs.writeFileSync(path.join(tmpDir, "README.md"), `Inventaire CC BY 4.0\n${listed}\n`, "utf8");
  fs.writeFileSync(path.join(tmpDir, "DATA-LICENSE.md"), "Ville de Montréal CC BY 4.0\n", "utf8");

  for (const [rel, content] of Object.entries(initialFiles)) {
    const target = path.join(tmpDir, rel);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content, "utf8");
  }
  runGit(tmpDir, ["add", "."]);
  runGit(tmpDir, ["commit", "-m", "init"]);
  return tmpDir;
}

test("le dépôt gti525-assets passe toutes les vérifications", () => {
  const errors = validateAssetsRepo(REPO_ROOT);
  assert.deepEqual(errors, []);
});

test("détecte un fichier sans suffixe -vN", () => {
  const tmpDir = makeTempAssetsGitRepo({ "images/01/box.png": "x\n" });
  try {
    const errors = validateAssetsRepo(tmpDir);
    assert.ok(errors.some((e) => e.includes("sans suffixe de version '-vN'")));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("détecte la modification d'un fichier déjà publié", () => {
  const tmpDir = makeTempAssetsGitRepo();
  try {
    fs.writeFileSync(path.join(tmpDir, "images/01/box-v1.png"), "modified\n", "utf8");
    runGit(tmpDir, ["add", "."]);
    runGit(tmpDir, ["commit", "-m", "modify existing asset"]);
    const errors = validateAssetsRepo(tmpDir, { baseRef: "HEAD~1" });
    assert.ok(errors.some((e) => e.includes("immuabilité violée (M)")));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("détecte le renommage d'un fichier déjà publié", () => {
  const tmpDir = makeTempAssetsGitRepo();
  try {
    runGit(tmpDir, ["mv", "images/01/box-v1.png", "images/01/box-v2.png"]);
    fs.writeFileSync(
      path.join(tmpDir, "README.md"),
      "Inventaire CC BY 4.0\nimages/01/box-v2.png\ndata/compteurs-v1.csv\n",
      "utf8",
    );
    runGit(tmpDir, ["add", "."]);
    runGit(tmpDir, ["commit", "-m", "rename existing asset"]);
    const errors = validateAssetsRepo(tmpDir, { baseRef: "HEAD~1" });
    assert.ok(errors.some((e) => e.includes("immuabilité violée (R")));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("détecte la suppression d'un fichier déjà publié", () => {
  const tmpDir = makeTempAssetsGitRepo();
  try {
    runGit(tmpDir, ["rm", "data/compteurs-v1.csv"]);
    fs.writeFileSync(path.join(tmpDir, "README.md"), "Inventaire CC BY 4.0\nimages/01/box-v1.png\n", "utf8");
    runGit(tmpDir, ["add", "."]);
    runGit(tmpDir, ["commit", "-m", "delete existing asset"]);
    const errors = validateAssetsRepo(tmpDir, { baseRef: "HEAD~1" });
    assert.ok(errors.some((e) => e.includes("immuabilité violée (D)")));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("autorise uniquement l'ajout d'une nouvelle version -v2 en conservant -v1", () => {
  const tmpDir = makeTempAssetsGitRepo();
  try {
    fs.writeFileSync(path.join(tmpDir, "images/01/box-v2.png"), "v2\n", "utf8");
    fs.writeFileSync(
      path.join(tmpDir, "README.md"),
      "Inventaire CC BY 4.0\nimages/01/box-v1.png\nimages/01/box-v2.png\ndata/compteurs-v1.csv\n",
      "utf8",
    );
    runGit(tmpDir, ["add", "."]);
    runGit(tmpDir, ["commit", "-m", "add v2 asset"]);
    const errors = validateAssetsRepo(tmpDir, { baseRef: "HEAD~1" });
    assert.deepEqual(errors, []);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
