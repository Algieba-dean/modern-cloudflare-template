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
  projectName: "modern-cloudflare-template",
};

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

  rl.close();

  const rootDir = process.cwd();
  const filesToUpdate = [
    "package.json",
    "wrangler.toml",
    "index.html",
    "README.md",
    "src/App.tsx",
    "functions/api/[[route]].ts",
    "tests/App.test.tsx",
  ];

  for (const file of filesToUpdate) {
    const filePath = path.join(rootDir, file);

    if (!fs.existsSync(filePath)) {
      continue;
    }

    let content = fs.readFileSync(filePath, "utf8");
    content = replaceAll(content, templateConfig.projectName, newName);
    content = replaceAll(content, templateConfig.authorName, newAuthor);
    content = replaceAll(content, templateConfig.authorEmail, newEmail);

    fs.writeFileSync(filePath, content, "utf8");
    console.log(`Updated: ${file}`);
  }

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
