# ${{ values.name }}

## Description

${{ values.description if values.description else "TODO: Write one or two sentences describing what this service does. The Catalog Reconciliation Agent reads this section and keeps catalog-info.yaml in sync with it." }}

## Ownership

Owned by `${{ values.owner }}`.

## Getting started

```bash
npm install
npm run dev
```

## Catalog self-healing

This repository is monitored by the Catalog Reconciliation Agent.

Auto-heal is set to `${{ values.autoHeal }}` and the healing mode is
`${{ values.healingMode }}`.

The agent compares the `## Description` section of this README against the
`metadata.description` field in `catalog-info.yaml`. When the two drift apart,
it opens a pull request against this repository updating `catalog-info.yaml`
and assigns the component owner as reviewer.

To change how your service is described in Backstage, edit the Description
section above. Do not hand-edit `catalog-info.yaml`, the agent will overwrite
it on the next run.
