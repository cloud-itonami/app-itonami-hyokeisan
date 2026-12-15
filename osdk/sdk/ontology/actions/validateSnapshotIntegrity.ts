import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateSnapshotIntegrity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    cellCount: {
      displayName: 'CellCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isCorrupt: {
      displayName: 'IsCorrupt';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    snapshotDigest: {
      displayName: 'SnapshotDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    storageBackend: {
      displayName: 'StorageBackend';
      multiplicity: false;
      nullable: true;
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
   * Check snapshot digest and cell count for corruption or near-limit conditions.
   */
  export interface Params {
    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly cellCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCorrupt: ActionParam.PrimitiveType<'boolean'>;

    readonly snapshotDigest: ActionParam.PrimitiveType<'string'>;

    readonly storageBackend?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Check snapshot digest and cell count for corruption or near-limit conditions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateSnapshotIntegrity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateSnapshotIntegrity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Check snapshot digest and cell count for corruption or near-limit conditions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"integer">} cellCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCorrupt
 * @param {ActionParam.PrimitiveType<"string">} snapshotDigest
 * @param {ActionParam.PrimitiveType<"string">} [storageBackend]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateSnapshotIntegrity extends ActionDefinition<validateSnapshotIntegrity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateSnapshotIntegrity';
    description: 'Check snapshot digest and cell count for corruption or near-limit conditions.';
    displayName: 'Validate Snapshot Integrity';
    modifiedEntities: {
      GridSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: validateSnapshotIntegrity.ParamsDefinition;
    rid: 'ri.action.validate-snapshot-integrity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-snapshot-integrity';

    signatures: validateSnapshotIntegrity.Signatures;
  };
  apiName: 'validateSnapshotIntegrity';
  type: 'action';
  unsanitizedApiName: 'validate-snapshot-integrity';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateSnapshotIntegrity: validateSnapshotIntegrity = {
  apiName: 'validateSnapshotIntegrity',
  type: 'action',
  unsanitizedApiName: 'validate-snapshot-integrity',
  osdkMetadata: $osdkMetadata,
};
