<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hyokeisan — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hyokeisan-v1`
- **Display Name**: Itonami Hyokeisan Workbook Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hyokeisanWorkbookToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hyokeisanWorkbookToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 27 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Workbook` (PK: `entityId`) — A Hyokeisan spreadsheet workbook containing sheets, formulas, and cell data.
- `Sheet` (PK: `entityId`) — A single sheet within a Hyokeisan workbook containing a grid of cells.
- `FormulaExpression` (PK: `entityId`) — A parsed formula expression evaluated by the Hyokeisan formula engine.
- `GridSnapshot` (PK: `entityId`) — An immutable point-in-time capture of a sheet's cell grid state.
- `DurableTransaction` (PK: `entityId`) — A transactional commit record for workbook state changes with integrity guarantees.
- `EvidenceArtifact` (PK: `entityId`) — A test or audit evidence record documenting a specific Hyokeisan behavior or recovery scenario.
