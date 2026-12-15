import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitDurableTransaction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftPolicy: {
      displayName: 'DraftPolicy';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    hasInflightTransaction: {
      displayName: 'HasInflightTransaction';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    hasPendingUnload: {
      displayName: 'HasPendingUnload';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    storeName: {
      displayName: 'StoreName';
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
   * Finalize an in-flight transaction and flush pending writes to persistent storage.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftPolicy?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasInflightTransaction: ActionParam.PrimitiveType<'boolean'>;

    readonly hasPendingUnload: ActionParam.PrimitiveType<'boolean'>;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly storeName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize an in-flight transaction and flush pending writes to persistent storage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitDurableTransaction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitDurableTransaction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize an in-flight transaction and flush pending writes to persistent storage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [draftPolicy]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hasInflightTransaction
 * @param {ActionParam.PrimitiveType<"boolean">} hasPendingUnload
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} storeName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitDurableTransaction extends ActionDefinition<commitDurableTransaction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitDurableTransaction';
    description: 'Finalize an in-flight transaction and flush pending writes to persistent storage.';
    displayName: 'Commit Durable Transaction';
    modifiedEntities: {
      DurableStore: {
        created: true;
        modified: false;
      };
    };
    parameters: commitDurableTransaction.ParamsDefinition;
    rid: 'ri.action.commit-durable-transaction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-durable-transaction';

    signatures: commitDurableTransaction.Signatures;
  };
  apiName: 'commitDurableTransaction';
  type: 'action';
  unsanitizedApiName: 'commit-durable-transaction';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitDurableTransaction: commitDurableTransaction = {
  apiName: 'commitDurableTransaction',
  type: 'action',
  unsanitizedApiName: 'commit-durable-transaction',
  osdkMetadata: $osdkMetadata,
};
