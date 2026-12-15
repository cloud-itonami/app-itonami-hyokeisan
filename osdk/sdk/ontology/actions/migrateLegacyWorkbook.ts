import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace migrateLegacyWorkbook {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    hasCorruptPrefix: {
      displayName: 'HasCorruptPrefix';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    hasUntitledSheets: {
      displayName: 'HasUntitledSheets';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    importedAt: {
      displayName: 'ImportedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    migrationStatus: {
      displayName: 'MigrationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceFormat: {
      displayName: 'SourceFormat';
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
   * Run the migration pipeline to normalize a legacy workbook into current format.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasCorruptPrefix: ActionParam.PrimitiveType<'boolean'>;

    readonly hasUntitledSheets: ActionParam.PrimitiveType<'boolean'>;

    readonly importedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly migrationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceFormat: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the migration pipeline to normalize a legacy workbook into current format.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: migrateLegacyWorkbook.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<migrateLegacyWorkbook.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the migration pipeline to normalize a legacy workbook into current format.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hasCorruptPrefix
 * @param {ActionParam.PrimitiveType<"boolean">} hasUntitledSheets
 * @param {ActionParam.PrimitiveType<"timestamp">} [importedAt]
 * @param {ActionParam.PrimitiveType<"string">} [migrationStatus]
 * @param {ActionParam.PrimitiveType<"string">} sourceFormat
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface migrateLegacyWorkbook extends ActionDefinition<migrateLegacyWorkbook.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'migrateLegacyWorkbook';
    description: 'Run the migration pipeline to normalize a legacy workbook into current format.';
    displayName: 'Migrate Legacy Workbook';
    modifiedEntities: {
      LegacyWorkbook: {
        created: true;
        modified: false;
      };
    };
    parameters: migrateLegacyWorkbook.ParamsDefinition;
    rid: 'ri.action.migrate-legacy-workbook';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'migrate-legacy-workbook';

    signatures: migrateLegacyWorkbook.Signatures;
  };
  apiName: 'migrateLegacyWorkbook';
  type: 'action';
  unsanitizedApiName: 'migrate-legacy-workbook';
  osdkMetadata: typeof $osdkMetadata;
}

export const migrateLegacyWorkbook: migrateLegacyWorkbook = {
  apiName: 'migrateLegacyWorkbook',
  type: 'action',
  unsanitizedApiName: 'migrate-legacy-workbook',
  osdkMetadata: $osdkMetadata,
};
