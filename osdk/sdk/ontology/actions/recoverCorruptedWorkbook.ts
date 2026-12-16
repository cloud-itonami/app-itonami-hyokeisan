import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recoverCorruptedWorkbook {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCorrupted: {
      displayName: 'IsCorrupted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sheetCount: {
      displayName: 'SheetCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    storageBytes: {
      displayName: 'StorageBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Attempts integrity recovery on a workbook flagged as corrupted, producing a recovery evidence artifact.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCorrupted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModified: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sheetCount: ActionParam.PrimitiveType<'integer'>;

    readonly storageBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Attempts integrity recovery on a workbook flagged as corrupted, producing a recovery evidence artifact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recoverCorruptedWorkbook.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recoverCorruptedWorkbook.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Attempts integrity recovery on a workbook flagged as corrupted, producing a recovery evidence artifact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCorrupted]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastModified
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} sheetCount
 * @param {ActionParam.PrimitiveType<"integer">} [storageBytes]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recoverCorruptedWorkbook extends ActionDefinition<recoverCorruptedWorkbook.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recoverCorruptedWorkbook';
    description: 'Attempts integrity recovery on a workbook flagged as corrupted, producing a recovery evidence artifact.';
    displayName: 'Recover Corrupted Workbook';
    modifiedEntities: {
      Workbook: {
        created: true;
        modified: false;
      };
    };
    parameters: recoverCorruptedWorkbook.ParamsDefinition;
    rid: 'ri.action.recover-corrupted-workbook';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'recover-corrupted-workbook';

    signatures: recoverCorruptedWorkbook.Signatures;
  };
  apiName: 'recoverCorruptedWorkbook';
  type: 'action';
  unsanitizedApiName: 'recover-corrupted-workbook';
  osdkMetadata: typeof $osdkMetadata;
}

export const recoverCorruptedWorkbook: recoverCorruptedWorkbook = {
  apiName: 'recoverCorruptedWorkbook',
  type: 'action',
  unsanitizedApiName: 'recover-corrupted-workbook',
  osdkMetadata: $osdkMetadata,
};
