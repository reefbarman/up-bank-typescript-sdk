#!/usr/bin/env node

import { dirname, resolve } from "node:path";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";

import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const UPSTREAM_COMMIT = "7fc11add01b5ccd154533d59684b79103e14ef8b";
const UPSTREAM_PATH = "v1/openapi.json";
const EXPECTED_GIT_BLOB_SHA = "5feb667cc392120187ab121e5f6161e3a050d408";
const EXPECTED_SIZE = 135_723;
const SOURCE_URL = `https://raw.githubusercontent.com/up-banking/api/${UPSTREAM_COMMIT}/${UPSTREAM_PATH}`;

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDirectory, "..");
const outputPath = resolve(repositoryRoot, "spec/upstream/openapi.json");
const sourceMetadataPath = resolve(repositoryRoot, "spec/upstream/SOURCE.md");
const temporaryPath = `${outputPath}.tmp`;

function gitBlobSha(content) {
  const header = Buffer.from(`blob ${content.length}\0`);
  return createHash("sha1").update(header).update(content).digest("hex");
}

async function fetchPinnedSource() {
  const response = await fetch(SOURCE_URL, {
    headers: { "user-agent": "up-bank-typescript-sdk-source-updater" },
    signal: AbortSignal.timeout(30_000),
  });

  if (!response.ok) {
    throw new Error(
      `Unable to download pinned Up OpenAPI source: HTTP ${response.status}`,
    );
  }

  return Buffer.from(await response.arrayBuffer());
}

async function main() {
  const content = await fetchPinnedSource();
  const blobSha = gitBlobSha(content);

  if (content.length !== EXPECTED_SIZE) {
    throw new Error(
      `Pinned source size mismatch: expected ${EXPECTED_SIZE}, received ${content.length}`,
    );
  }

  if (blobSha !== EXPECTED_GIT_BLOB_SHA) {
    throw new Error(
      `Pinned source Git blob mismatch: expected ${EXPECTED_GIT_BLOB_SHA}, received ${blobSha}`,
    );
  }

  JSON.parse(content.toString("utf8"));
  const sha256 = createHash("sha256").update(content).digest("hex");

  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(temporaryPath, content, { flag: "wx" });
  await rename(temporaryPath, outputPath);

  const metadata = `# Pinned Up OpenAPI source\n\n- Repository: https://github.com/up-banking/api\n- Path: \`${UPSTREAM_PATH}\`\n- Commit: [\`${UPSTREAM_COMMIT}\`](https://github.com/up-banking/api/commit/${UPSTREAM_COMMIT})\n- Commit date: 2024-08-06T04:03:23Z\n- Raw source: ${SOURCE_URL}\n- Git blob SHA-1: \`${blobSha}\`\n- SHA-256: \`${sha256}\`\n- Size: ${content.length} bytes\n\nThe upstream document is MIT licensed. See [\`LICENSE-UPSTREAM\`](./LICENSE-UPSTREAM). Do not edit \`openapi.json\` directly; update the pin and checks in \`scripts/update-upstream.mjs\`, then review the resulting diff and reapply the overlays.\n`;
  await writeFile(sourceMetadataPath, metadata);

  const persisted = await readFile(outputPath);
  if (!persisted.equals(content)) {
    throw new Error("Persisted source differs from the verified download");
  }

  console.log(`Pinned ${SOURCE_URL}`);
  console.log(`SHA-256 ${sha256}`);
}

main().catch(async (error) => {
  await rm(temporaryPath, { force: true });
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
