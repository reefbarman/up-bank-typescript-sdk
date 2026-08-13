#!/usr/bin/env node

import { dirname, resolve } from "node:path";
import { mkdir, rm } from "node:fs/promises";

import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDirectory, "..");
const upstreamPath = resolve(repositoryRoot, "spec/upstream/openapi.json");
const outputPath = resolve(repositoryRoot, "spec/openapi.yaml");
const temporaryDirectory = resolve(repositoryRoot, "spec/.build");
const overlays = [
  "operation-ids.yaml",
  "schema-corrections.yaml",
  "pagination.yaml",
  "error-responses.yaml",
  "sdk-usability.yaml",
];

function runSpeakeasy(args) {
  const result = spawnSync("speakeasy", args, {
    cwd: repositoryRoot,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });

  if (result.status !== 0) {
    throw new Error(
      [`speakeasy ${args.join(" ")} failed`, result.stdout, result.stderr]
        .filter(Boolean)
        .join("\n"),
    );
  }
}

async function main() {
  await rm(temporaryDirectory, { recursive: true, force: true });
  await mkdir(temporaryDirectory, { recursive: true });

  let currentPath = upstreamPath;
  for (const [index, overlayName] of overlays.entries()) {
    const overlayPath = resolve(repositoryRoot, "spec/overlays", overlayName);
    const isLast = index === overlays.length - 1;
    const overlayOutputPath = isLast
      ? outputPath
      : resolve(temporaryDirectory, `${index + 1}-${overlayName}`);

    runSpeakeasy(["overlay", "validate", "--overlay", overlayPath]);
    runSpeakeasy([
      "overlay",
      "apply",
      "--strict",
      "--schema",
      currentPath,
      "--overlay",
      overlayPath,
      "--out",
      overlayOutputPath,
    ]);
    currentPath = overlayOutputPath;
  }

  await rm(temporaryDirectory, { recursive: true, force: true });
  console.log(`Built ${outputPath}`);
}

main().catch(async (error) => {
  await rm(temporaryDirectory, { recursive: true, force: true });
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
