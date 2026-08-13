# Contributing

This repository combines human-owned OpenAPI inputs with Speakeasy-generated TypeScript code.

## What to edit

- Edit `spec/overlays/*.yaml` for API corrections, SDK names, pagination, errors, and retries.
- Edit `.speakeasy/gen.yaml` for TypeScript/package generation settings.
- Edit `test/` and the introductory sections of `README.md` for human-owned tests and guidance.
- Do **not** edit generated files under `src/`, `docs/`, `examples/`, or generated reference sections by hand.

## Regeneration

```bash
npm run spec:build
npm run generate
npm run validate
```

To update Up's pinned document, change the expected commit, blob SHA, and size in `scripts/update-upstream.mjs`, then run:

```bash
npm run spec:update
npm run generate
npm run validate
```

Review the upstream diff and every overlay application before committing. The update script verifies the exact Git blob before replacing `spec/upstream/openapi.json`.

## Pull requests

- Explain whether the change belongs to the upstream pin, an overlay, generator config, or human-owned test/docs.
- Include `npm run validate` and `npm pack --dry-run` results.
- Never include a real Up Personal Access Token, account ID, transaction data, raw provider response, or personal fixture.
