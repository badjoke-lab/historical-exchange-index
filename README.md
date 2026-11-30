# Historical Exchange Index

Historical Exchange Index (HEI) is a historical registry of crypto exchanges.

HEI is built to track exchanges as historical records rather than as live rankings.
Its focus is on exchange identity, operating status, major lifecycle events, archived references, and supporting records.

## Links

- **Live site**: https://hei.badjoke-lab.com/
- **Statistics**: https://hei.badjoke-lab.com/stats/
- **Annual statistics**: https://hei.badjoke-lab.com/stats/annual/
- **Methodology**: https://hei.badjoke-lab.com/methodology/
- **Contact / Corrections**: https://docs.google.com/forms/d/e/1FAIpQLSf6NGsKIaGUzeGWUAyphOsv0XN3eSBebsASj_0g-qtZtNamWw/viewform
- **Donate**: https://hei.badjoke-lab.com/donate/
- **GitHub**: https://github.com/badjoke-lab/historical-exchange-index
- **Deployment policy**: [docs/operations/CLOUDFLARE_DEPLOYMENT_POLICY.md](docs/operations/CLOUDFLARE_DEPLOYMENT_POLICY.md)

## What HEI does

HEI organizes exchange records around three core layers:

- **Entity**
  - the exchange itself
  - name, aliases, type, status, origin, dates, and summary
- **Event**
  - meaningful changes in the exchange lifecycle
  - launches, shutdowns, suspensions, hacks, acquisitions, rebrands, and other major developments
- **Evidence**
  - supporting records used to back claims
  - archival links, official references, reporting, and other supporting materials

The goal is to make exchange history easier to browse, compare, and verify in a structured archive-style format.

## What HEI is not

HEI is not:

- a trading platform
- a token price tracker
- a live exchange leaderboard
- an exchange recommendation site
- an investment advice product

It is a registry-first project focused on historical structure and record clarity.

## Public pages

HEI begins with these public pages:

- **Home**
  - the main registry entry point
  - summary counts, filters, and the broader index view
- **Dead**
  - a focused view of closed, absorbed, rebranded, or otherwise gone exchanges
- **Active**
  - a focused view of active, limited, and inactive-side entries
- **Exchange detail**
  - a record page for each exchange
  - identity, facts, timeline, URL handling, and supporting records
- **Methodology**
  - how HEI defines, classifies, and presents records
- **Statistics**
  - registry snapshot, coverage, and historical distributions
  - the annual statistics page breaks the same recorded registry down by year
- **About**
  - what HEI is, why it exists, and what it does not try to be
- **Donate**
  - ways to support continued maintenance and record expansion

## Main features

### Structured exchange records

Each entry is intended to work as a compact dossier rather than a short listing.
HEI is designed to preserve exchange identity over time, including name changes, status shifts, and end-state classification.

### Dead-side and active-side views

HEI separates dead-side and active-side browsing so that the project can serve both historical lookup and current registry browsing without collapsing everything into one flat list.

### Timeline-oriented detail pages

Exchange detail pages are designed to show important lifecycle events in chronological form.
This makes it easier to understand not just what an exchange is, but what happened to it.

### Archive-aware URL handling

HEI treats URL history carefully.
For historical or dead-side records, archived references may be preferred over live-domain assumptions when appropriate.

### Dense registry browsing

HEI is intentionally built as a dense, quiet registry rather than a marketing-heavy product.
The emphasis is on scan speed, clarity, and structured browsing.

## Data quality note

HEI records may be incomplete, approximate, contested, or revised.

Some dates, causes, classifications, and supporting details may change as stronger records become available.
Unknown values are sometimes kept as unknown rather than being forced into a weak conclusion.

## Corrections

HEI includes a public contact / correction form.

If you notice an error, missing record, broken classification, or important omission, use the public form on the site or open a GitHub issue when appropriate.

## Donate

HEI includes a public **Donate** page for people who want to support the project.

Donations help support work such as:

- record expansion
- archive coverage
- verification and cleanup
- detail-page improvement
- long-term maintenance

Donation support is optional.

## Project direction

HEI aims to feel like a modern archival registry for crypto exchange history:

- structured
- calm
- data-dense
- readable
- evidence-aware
- history-first

The project favors durable records over hype, noise, or growth-style presentation.

## Maintainer operations

Repository contributors and AI agents must read `AGENTS.md` and the Cloudflare deployment policy before changing build, workflow, routing, deployment, or public-output behavior.

The operating rule is to keep GitHub development and CI fast while reducing unnecessary Cloudflare Pages builds. Preview deployments are exceptional, production verification begins only after `/version.json` matches the expected commit, and deployment delay must not be mistaken for a code defect.

## Status

HEI is currently in its early public build stage.

The initial goal is a clean public registry with canonical exchange records, detail pages, methodology pages, and support paths in place before broader expansion.
