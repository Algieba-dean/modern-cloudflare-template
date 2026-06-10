#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const templateConfig = {
  authorEmail: "algieba.king@gmail.com",
  authorName: "Algieba-dean",
  githubUsername: "Algieba-dean",
  projectName: "modern-cloudflare-template",
};

const ignoredDirectories = new Set([
  ".git",
  ".wrangler",
  "coverage",
  "dist",
  "node_modules",
  ".vitepress",
]);

const ignoredFiles = new Set([
  "init_project.js",
  "pnpm-lock.yaml",
  ".DS_Store",
]);

function askQuestion(query) {
  return new Promise((resolve) => rl.question(query, resolve));
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function replaceAll(content, from, to) {
  return content.replace(new RegExp(escapeRegExp(from), "g"), to);
}

async function main() {
  console.log("\nInitializing new Frontend/Cloudflare project...");

  const newName =
    (await askQuestion("1. New Project Name (e.g., my-share-tool): ")) ||
    "my-share-tool";
  const newAuthor =
    (await askQuestion("2. Author Name [Algieba-dean]: ")) || "Algieba-dean";
  const newEmail =
    (await askQuestion("3. Author Email [algieba.king@gmail.com]: ")) ||
    "algieba.king@gmail.com";
  const newGithubUser =
    (await askQuestion("4. GitHub Username [Algieba-dean]: ")) ||
    "Algieba-dean";

  rl.close();

  const rootDir = process.cwd();
  const replacements = new Map([
    [templateConfig.projectName, newName],
    [templateConfig.authorName, newAuthor],
    [templateConfig.authorEmail, newEmail],
    [templateConfig.githubUsername, newGithubUser],
    [
      `github.com/${templateConfig.githubUsername}/${templateConfig.projectName}`,
      `github.com/${newGithubUser}/${newName}`,
    ],
  ]);

  function shouldIgnore(filePath) {
    const relativePath = path.relative(rootDir, filePath);
    const parts = relativePath.split(path.sep);

    return (
      parts.some((part) => ignoredDirectories.has(part)) ||
      ignoredFiles.has(path.basename(filePath))
    );
  }

  function updateFile(filePath) {
    if (shouldIgnore(filePath)) {
      return;
    }

    let content;

    try {
      content = fs.readFileSync(filePath, "utf8");
    } catch {
      return;
    }

    const originalContent = content;

    for (const [from, to] of replacements) {
      content = replaceAll(content, from, to);
    }

    if (content === originalContent) {
      return;
    }

    fs.writeFileSync(filePath, content, "utf8");
    console.log(`Updated: ${path.relative(rootDir, filePath)}`);
  }

  function walk(currentDirectory) {
    if (shouldIgnore(currentDirectory)) {
      return;
    }

    for (const entry of fs.readdirSync(currentDirectory, {
      withFileTypes: true,
    })) {
      const entryPath = path.join(currentDirectory, entry.name);

      if (entry.isDirectory()) {
        walk(entryPath);
      } else if (entry.isFile()) {
        updateFile(entryPath);
      }
    }
  }

  walk(rootDir);

  const scriptPath = fileURLToPath(import.meta.url);

  try {
    fs.unlinkSync(scriptPath);
    console.log("Cleaned up init script.");
  } catch (error) {
    console.error("Failed to delete init script:", error);
  }

  console.log("\nInitialization complete. Run `pnpm install` to start.");
}

main().catch((error) => {
  rl.close();
  console.error(error);
  process.exitCode = 1;
});
