import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateCellFormula {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellAddress: {
      displayName: 'CellAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    computedValue: {
      displayName: 'ComputedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    formulaText: {
      displayName: 'FormulaText';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isMultiline: {
      displayName: 'IsMultiline';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isScalarInput: {
      displayName: 'IsScalarInput';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    rawValue: {
      displayName: 'RawValue';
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
   * Trigger formula evaluation for a cell using the FormulaEngine, updating computedValue.
   */
  export interface Params {
    readonly cellAddress: ActionParam.PrimitiveType<'string'>;

    readonly computedValue: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly formulaText?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMultiline?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isScalarInput?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly rawValue: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger formula evaluation for a cell using the FormulaEngine, updating computedValue.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateCellFormula.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateCellFormula.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger formula evaluation for a cell using the FormulaEngine, updating computedValue.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cellAddress
 * @param {ActionParam.PrimitiveType<"double">} computedValue
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [formulaText]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMultiline]
 * @param {ActionParam.PrimitiveType<"boolean">} [isScalarInput]
 * @param {ActionParam.PrimitiveType<"string">} rawValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateCellFormula extends ActionDefinition<evaluateCellFormula.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateCellFormula';
    description: 'Trigger formula evaluation for a cell using the FormulaEngine, updating computedValue.';
    displayName: 'Evaluate Cell Formula';
    modifiedEntities: {
      GridCell: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateCellFormula.ParamsDefinition;
    rid: 'ri.action.evaluate-cell-formula';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-cell-formula';

    signatures: evaluateCellFormula.Signatures;
  };
  apiName: 'evaluateCellFormula';
  type: 'action';
  unsanitizedApiName: 'evaluate-cell-formula';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateCellFormula: evaluateCellFormula = {
  apiName: 'evaluateCellFormula',
  type: 'action',
  unsanitizedApiName: 'evaluate-cell-formula',
  osdkMetadata: $osdkMetadata,
};
