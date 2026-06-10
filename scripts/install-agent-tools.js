#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const rootDir = process.cwd();
const args = new Set(process.argv.slice(2));
const homeDir = process.env.HOME;

const skillName = "modern-cloudflare-template";
const sourceSkillDir = path.join(rootDir, "skills", skillName);

function copyDirectory(source, destination) {
  if (!fs.existsSync(source)) {
    throw new Error(`Source directory does not exist: ${source}`);
  }

  fs.mkdirSync(destination, { recursive: true });

  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const destinationPath = path.join(destination, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(sourcePath, destinationPath);
      continue;
    }

    if (entry.isFile()) {
      fs.copyFileSync(sourcePath, destinationPath);
    }
  }
}

function installCodexSkill() {
  if (!homeDir) {
    throw new Error("HOME is not set.");
  }

  const destination = path.join(homeDir, ".codex", "skills", skillName);
  copyDirectory(sourceSkillDir, destination);
  console.log(`Installed Codex skill: ${destination}`);
}

function printMcpInstructions() {
  console.log("\nMCP configuration examples:");
  console.log("- agent-tools/mcp/codex-config.example.toml");
  console.log("- agent-tools/mcp/mcp.json");
  console.log("\nCopy the relevant server entries into your agent config.");
}

function printUsage() {
  console.log(`Usage:
  node scripts/install-agent-tools.js --codex
  node scripts/install-agent-tools.js --mcp
  node scripts/install-agent-tools.js --all

Options:
  --codex  Install the bundled project skill into ~/.codex/skills
  --mcp    Print MCP configuration file locations
  --all    Run --codex and --mcp
`);
}

if (args.size === 0 || args.has("--help")) {
  printUsage();
  process.exit(0);
}

if (args.has("--all") || args.has("--codex")) {
  installCodexSkill();
}

if (args.has("--all") || args.has("--mcp")) {
  printMcpInstructions();
}
