export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hyokeisan" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hyokeisan-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hyokeisanworkbook" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHyokeisan" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Hyokeisan Workbook Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Itonami spreadsheet dapp covering workbook cells, formula evaluation, grid snapshots, and durable storage state." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hyokeisan-workbook-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkbookSheet": "entityId",
  "GridCell": "entityId",
  "FormulaEngine": "entityId",
  "GridSnapshot": "entityId",
  "DurableStore": "entityId",
  "LegacyWorkbook": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "evaluate-cell-formula": {
    "objectType": "GridCell",
    "primaryKey": "entityId"
  },
  "capture-grid-snapshot": {
    "objectType": "GridSnapshot",
    "primaryKey": "entityId"
  },
  "migrate-legacy-workbook": {
    "objectType": "LegacyWorkbook",
    "primaryKey": "entityId"
  },
  "validate-snapshot-integrity": {
    "objectType": "GridSnapshot",
    "primaryKey": "entityId"
  },
  "commit-durable-transaction": {
    "objectType": "DurableStore",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
