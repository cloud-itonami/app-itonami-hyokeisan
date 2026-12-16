export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hyokeisan" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hyokeisan-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hyokeisanworkbook" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHyokeisan" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Hyokeisan Workbook Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Itonami spreadsheet dapp covering workbook lifecycle, formula evaluation, grid state, durable transactions, and evidence artifacts." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hyokeisanWorkbookToRepositoryAnchor",
    "fromObject": "Workbook",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hyokeisanWorkbookToCanonicalParent",
    "fromObject": "Workbook",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 27 as const;
export const SDK_PACKAGE_NAME = "@itonami/hyokeisan-workbook-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Workbook": "entityId",
  "Sheet": "entityId",
  "FormulaExpression": "entityId",
  "GridSnapshot": "entityId",
  "DurableTransaction": "entityId",
  "EvidenceArtifact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "capture-grid-snapshot": {
    "objectType": "GridSnapshot",
    "primaryKey": "entityId"
  },
  "commit-durable-transaction": {
    "objectType": "DurableTransaction",
    "primaryKey": "entityId"
  },
  "validate-formula-expression": {
    "objectType": "FormulaExpression",
    "primaryKey": "entityId"
  },
  "recover-corrupted-workbook": {
    "objectType": "Workbook",
    "primaryKey": "entityId"
  },
  "record-evidence-artifact": {
    "objectType": "EvidenceArtifact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
