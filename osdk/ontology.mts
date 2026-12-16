import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWorkbook = defineObject({
  apiName: "Workbook",
  displayName: "Workbook",
  pluralDisplayName: "Workbooks",
  description: "A Hyokeisan spreadsheet workbook containing sheets, formulas, and cell data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    sheetCount: int(),
    lastModified: ts(),
    isCorrupted: bool(),
    storageBytes: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSheet = defineObject({
  apiName: "Sheet",
  displayName: "Sheet",
  pluralDisplayName: "Sheets",
  description: "A single sheet within a Hyokeisan workbook containing a grid of cells.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sheetName: str(),
    rowExtent: int(),
    columnExtent: int(),
    formulaCellCount: int(),
    isDirty: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFormulaExpression = defineObject({
  apiName: "FormulaExpression",
  displayName: "Formula Expression",
  pluralDisplayName: "Formula Expressions",
  description: "A parsed formula expression evaluated by the Hyokeisan formula engine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rawExpression: str(),
    normalizedExpression: str(),
    resultType: str(),
    evaluationDepth: int(),
    isCircular: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGridSnapshot = defineObject({
  apiName: "GridSnapshot",
  displayName: "Grid Snapshot",
  pluralDisplayName: "Grid Snapshots",
  description: "An immutable point-in-time capture of a sheet's cell grid state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capturedAt: ts(),
    cellCount: int(),
    checksumDigest: str(),
    isNearLimit: bool(),
    compressionRatio: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDurableTransaction = defineObject({
  apiName: "DurableTransaction",
  displayName: "Durable Transaction",
  pluralDisplayName: "Durable Transactions",
  description: "A transactional commit record for workbook state changes with integrity guarantees.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commitSequence: int(),
    committedAt: ts(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceArtifact = defineObject({
  apiName: "EvidenceArtifact",
  displayName: "Evidence Artifact",
  pluralDisplayName: "Evidence Artifacts",
  description: "A test or audit evidence record documenting a specific Hyokeisan behavior or recovery scenario.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evidenceType: str(),
    scenarioName: str(),
    passRate: dbl(),
    isReproducible: bool(),
    recordedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkbookContainsSheet = defineLink({
  apiName: "workbookContainsSheet",
  one: {
    object: objWorkbook,
    metadata: {
      apiName: "sheets",
      displayName: "sheets",
      pluralDisplayName: "sheets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSheet,
    metadata: {
      apiName: "parentWorkbook",
      displayName: "parentWorkbook",
      pluralDisplayName: "parentWorkbook",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSheetHoldsFormula = defineLink({
  apiName: "sheetHoldsFormula",
  one: {
    object: objSheet,
    metadata: {
      apiName: "formulas",
      displayName: "formulas",
      pluralDisplayName: "formulas",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormulaExpression,
    metadata: {
      apiName: "parentSheet",
      displayName: "parentSheet",
      pluralDisplayName: "parentSheet",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSheetHasSnapshot = defineLink({
  apiName: "sheetHasSnapshot",
  one: {
    object: objSheet,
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
      apiName: "parentSheet",
      displayName: "parentSheet",
      pluralDisplayName: "parentSheet",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshotValidatedByTransaction = defineLink({
  apiName: "snapshotValidatedByTransaction",
  one: {
    object: objGridSnapshot,
    metadata: {
      apiName: "transactions",
      displayName: "transactions",
      pluralDisplayName: "transactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDurableTransaction,
    metadata: {
      apiName: "validatedSnapshot",
      displayName: "validatedSnapshot",
      pluralDisplayName: "validatedSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTransactionProducesEvidence = defineLink({
  apiName: "transactionProducesEvidence",
  one: {
    object: objDurableTransaction,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceArtifact,
    metadata: {
      apiName: "producingTransaction",
      displayName: "producingTransaction",
      pluralDisplayName: "producingTransaction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hyokeisanWorkbookToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hyokeisanWorkbookGovernedRecords",
      displayName: "hyokeisanWorkbookGovernedRecords",
      pluralDisplayName: "hyokeisanWorkbookGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkbook,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "hyokeisanWorkbookToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hyokeisanWorkbookDomainItems",
      displayName: "hyokeisanWorkbookDomainItems",
      pluralDisplayName: "hyokeisanWorkbookDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkbook,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCaptureGridSnapshot = defineCreateObjectAction({
  objectType: objGridSnapshot,
  apiName: "capture-grid-snapshot",
  displayName: "Capture Grid Snapshot",
  description: "Creates an immutable snapshot of the current sheet grid state with checksum verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capturedAt: reqTs(),
    cellCount: reqInt(),
    checksumDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitDurableTransaction = defineCreateObjectAction({
  objectType: objDurableTransaction,
  apiName: "commit-durable-transaction",
  displayName: "Commit Durable Transaction",
  description: "Commits a validated workbook mutation as a durable transaction with egress policy enforcement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commitSequence: reqInt(),
    committedAt: reqTs(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateFormulaExpression = defineCreateObjectAction({
  objectType: objFormulaExpression,
  apiName: "validate-formula-expression",
  displayName: "Validate Formula Expression",
  description: "Parses and validates a formula expression, detecting circular references and computing evaluation depth.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rawExpression: reqStr(),
    normalizedExpression: reqStr(),
    resultType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecoverCorruptedWorkbook = defineCreateObjectAction({
  objectType: objWorkbook,
  apiName: "recover-corrupted-workbook",
  displayName: "Recover Corrupted Workbook",
  description: "Attempts integrity recovery on a workbook flagged as corrupted, producing a recovery evidence artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    sheetCount: reqInt(),
    lastModified: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordEvidenceArtifact = defineCreateObjectAction({
  objectType: objEvidenceArtifact,
  apiName: "record-evidence-artifact",
  displayName: "Record Evidence Artifact",
  description: "Registers a test or audit evidence record linked to a durable transaction outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evidenceType: reqStr(),
    scenarioName: reqStr(),
    passRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
