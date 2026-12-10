/**
 * Vérifications d'immuabilité et de nommage pour `ets-gti525/gti525-assets`.
 * Chaque fichier sous `images/` et `data/` doit porter un suffixe `-vN` et
 * aucun fichier déjà publié ne peut être modifié, renommé ni supprimé.
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const EM_DASH = "\u2014";
const ZERO_OID = /^0+$/;
const VERSIONED_FILENAME_RE = /-v[1-9]\d*\.[a-z0-9]+$/i;
const ASSET_ROOTS = ["images", "data"];

function walkFiles(dir, result = []) {
  if (!fs.existsSync(dir)) return result;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, result);
    } else if (entry.isFile()) {
      result.push(full);
    }
  }
  return result;
}

function runGit(rootDir, args) {
  return spawnSync("git", args, { cwd: rootDir, encoding: "utf8" });
}

/**
 * Valide la structure, le nommage `-vN`, le recensement dans `README.md` et
 * l'immuabilité Git des ressources dans `images/` et `data/`.
 */
export function validateAssetsRepo(rootDir, options = {}) {
  const errors = [];

  for (const required of ["README.md", "DATA-LICENSE.md"]) {
    const filePath = path.join(rootDir, required);
    if (!fs.existsSync(filePath)) {
      errors.push(`${required}: fichier obligatoire absent`);
      continue;
    }
    const text = fs.readFileSync(filePath, "utf8");
    if (!text.includes("CC BY 4.0")) {
      errors.push(`${required}: attribution Ville de Montréal (CC BY 4.0) manquante`);
    }
    if (text.includes(EM_DASH)) {
      errors.push(`${required}: contient un tiret cadratin (U+2014)`);
    }
  }

  const readmePath = path.join(rootDir, "README.md");
  const readmeText = fs.existsSync(readmePath) ? fs.readFileSync(readmePath, "utf8") : "";

  for (const dirName of ASSET_ROOTS) {
    const assetFiles = walkFiles(path.join(rootDir, dirName));
    for (const fullPath of assetFiles) {
      const relPath = path.relative(rootDir, fullPath).replaceAll(path.sep, "/");
      const baseName = path.basename(fullPath);
      if (baseName.startsWith(".")) continue;
      if (!VERSIONED_FILENAME_RE.test(baseName)) {
        errors.push(`${relPath}: nom de fichier sans suffixe de version '-vN'`);
      }
      if (readmeText && !readmeText.includes(relPath)) {
        errors.push(`${relPath}: fichier absent de l'inventaire dans README.md`);
      }
    }
  }

  // Vérification d'immuabilité Git par rapport au commit de base
  const inGit = runGit(rootDir, ["rev-parse", "--is-inside-work-tree"]);
  if (inGit.status === 0 && inGit.stdout.trim() === "true") {
    let baseRef = options.baseRef;
    if (baseRef && ZERO_OID.test(baseRef.trim())) {
      baseRef = undefined;
    }
    if (!baseRef) {
      const hasParent = runGit(rootDir, ["rev-parse", "--verify", "HEAD~1"]);
      if (hasParent.status === 0) {
        baseRef = "HEAD~1";
      }
    }

    if (baseRef) {
      const diff = runGit(rootDir, ["diff", "--name-status", "-M", baseRef, "HEAD", "--", ...ASSET_ROOTS]);
      if (diff.status !== 0) {
        errors.push(`git diff --name-status ${baseRef}..HEAD a échoué : ${(diff.stderr || "").trim()}`);
      } else {
        for (const rawLine of diff.stdout.split(/\r?\n/)) {
          const line = rawLine.trim();
          if (!line) continue;
          const parts = line.split("\t");
          const status = parts[0];
          if (status !== "A") {
            errors.push(
              `immuabilité violée (${status}) sur ${parts.slice(1).join(" -> ")} : seul l'ajout ('A') d'un nouveau fichier versionné est autorisé`,
            );
          }
        }
      }
    }
  }

  return errors;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  let rootDir = process.cwd();
  let baseRef;
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === "--root" && args[i + 1]) {
      rootDir = path.resolve(args[i + 1]);
      i += 1;
    } else if (args[i] === "--base" && args[i + 1]) {
      baseRef = args[i + 1];
      i += 1;
    }
  }

  const errors = validateAssetsRepo(rootDir, { baseRef });
  if (errors.length > 0) {
    console.error("Échec des vérifications gti525-assets :");
    for (const err of errors) console.error(`- ${err}`);
    process.exit(1);
  }
  console.log("Vérifications gti525-assets réussies.");
}
