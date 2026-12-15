import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-hyokeisan under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWorkbookSheet = defineObject({
  apiName: "WorkbookSheet",
  displayName: "Workbook Sheet",
  pluralDisplayName: "Workbook Sheets",
  description: "A single sheet within an Itonami Hyokeisan workbook, containing ordered cell regions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sheetName: str(),
    rowExtent: int(),
    columnExtent: int(),
    isDefault: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGridCell = defineObject({
  apiName: "GridCell",
  displayName: "Grid Cell",
  pluralDisplayName: "Grid Cells",
  description: "An individual cell within a workbook sheet holding a value, formula, or metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellAddress: str(),
    rawValue: str(),
    computedValue: dbl(),
    formulaText: str(),
    isMultiline: bool(),
    isScalarInput: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFormulaEngine = defineObject({
  apiName: "FormulaEngine",
  displayName: "Formula Engine",
  pluralDisplayName: "Formula Engines",
  description: "The Wasm-compiled formula evaluation engine that processes cell expressions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    engineVersion: str(),
    supportsDecimalFixedPoint: bool(),
    supportsExactDivision: bool(),
    maxFormulaDepth: int(),
    lastAuditTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGridSnapshot = defineObject({
  apiName: "GridSnapshot",
  displayName: "Grid Snapshot",
  pluralDisplayName: "Grid Snapshots",
  description: "An immutable point-in-time capture of a workbook grid state for persistence and recovery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotDigest: str(),
    cellCount: int(),
    isCorrupt: bool(),
    capturedAt: ts(),
    storageBackend: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDurableStore = defineObject({
  apiName: "DurableStore",
  displayName: "Durable Store",
  pluralDisplayName: "Durable Stores",
  description: "Persistent storage layer managing IndexedDB, draft policies, and in-flight transaction state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storeName: str(),
    hasPendingUnload: bool(),
    hasInflightTransaction: bool(),
    draftPolicy: str(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLegacyWorkbook = defineObject({
  apiName: "LegacyWorkbook",
  displayName: "Legacy Workbook",
  pluralDisplayName: "Legacy Workbooks",
  description: "A workbook imported from a legacy format requiring migration and normalization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceFormat: str(),
    hasCorruptPrefix: bool(),
    hasUntitledSheets: bool(),
    migrationStatus: str(),
    importedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSheetContainsCell = defineLink({
  apiName: "sheetContainsCell",
  one: {
    object: objWorkbookSheet,
    metadata: {
      apiName: "cells",
      displayName: "cells",
      pluralDisplayName: "cells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGridCell,
    metadata: {
      apiName: "parentSheet",
      displayName: "parentSheet",
      pluralDisplayName: "parentSheet",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellEvaluatedBy = defineLink({
  apiName: "cellEvaluatedBy",
  one: {
    object: objGridCell,
    metadata: {
      apiName: "evaluatingEngines",
      displayName: "evaluatingEngines",
      pluralDisplayName: "evaluatingEngines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormulaEngine,
    metadata: {
      apiName: "evaluatedCell",
      displayName: "evaluatedCell",
      pluralDisplayName: "evaluatedCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSheetSnapshottedAs = defineLink({
  apiName: "sheetSnapshottedAs",
  one: {
    object: objWorkbookSheet,
    metadata: {
      apiName: "snapshots",
      displayName: "snapshots",
      pluralDisplayName: "snapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGridSnapshot,
    metadata: {
      apiName: "sourceSheet",
      displayName: "sourceSheet",
      pluralDisplayName: "sourceSheet",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshotPersistedIn = defineLink({
  apiName: "snapshotPersistedIn",
  one: {
    object: objGridSnapshot,
    metadata: {
      apiName: "persistingStores",
      displayName: "persistingStores",
      pluralDisplayName: "persistingStores",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDurableStore,
    metadata: {
      apiName: "persistedSnapshot",
      displayName: "persistedSnapshot",
      pluralDisplayName: "persistedSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLegacyMigratedTo = defineLink({
  apiName: "legacyMigratedTo",
  one: {
    object: objLegacyWorkbook,
    metadata: {
      apiName: "migratedSheets",
      displayName: "migratedSheets",
      pluralDisplayName: "migratedSheets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkbookSheet,
    metadata: {
      apiName: "sourceLegacy",
      displayName: "sourceLegacy",
      pluralDisplayName: "sourceLegacy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEvaluateCellFormula = defineCreateObjectAction({
  objectType: objGridCell,
  apiName: "evaluate-cell-formula",
  displayName: "Evaluate Cell Formula",
  description: "Trigger formula evaluation for a cell using the FormulaEngine, updating computedValue.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellAddress: reqStr(),
    rawValue: reqStr(),
    computedValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureGridSnapshot = defineCreateObjectAction({
  objectType: objGridSnapshot,
  apiName: "capture-grid-snapshot",
  displayName: "Capture Grid Snapshot",
  description: "Create an immutable snapshot of the current workbook grid state for persistence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotDigest: reqStr(),
    cellCount: reqInt(),
    isCorrupt: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMigrateLegacyWorkbook = defineCreateObjectAction({
  objectType: objLegacyWorkbook,
  apiName: "migrate-legacy-workbook",
  displayName: "Migrate Legacy Workbook",
  description: "Run the migration pipeline to normalize a legacy workbook into current format.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceFormat: reqStr(),
    hasCorruptPrefix: reqBool(),
    hasUntitledSheets: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateSnapshotIntegrity = defineCreateObjectAction({
  objectType: objGridSnapshot,
  apiName: "validate-snapshot-integrity",
  displayName: "Validate Snapshot Integrity",
  description: "Check snapshot digest and cell count for corruption or near-limit conditions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotDigest: reqStr(),
    cellCount: reqInt(),
    isCorrupt: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitDurableTransaction = defineCreateObjectAction({
  objectType: objDurableStore,
  apiName: "commit-durable-transaction",
  displayName: "Commit Durable Transaction",
  description: "Finalize an in-flight transaction and flush pending writes to persistent storage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    storeName: reqStr(),
    hasPendingUnload: reqBool(),
    hasInflightTransaction: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
