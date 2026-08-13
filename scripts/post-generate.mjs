#!/usr/bin/env node

import { rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDirectory, "..");

// package.json has an explicit files allowlist. Keeping a generated .npmignore
// beside it creates a second, ineffective publish-surface configuration.
await rm(resolve(repositoryRoot, ".npmignore"), { force: true });
