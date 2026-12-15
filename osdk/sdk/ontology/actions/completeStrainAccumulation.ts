import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeStrainAccumulation {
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maxStrainRegion: {
      displayName: 'MaxStrainRegion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stiffnessScore: {
      displayName: 'StiffnessScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    tensionScore: {
      displayName: 'TensionScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    totalStrainIndex: {
      displayName: 'TotalStrainIndex';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Finalize the strain accumulation cell output and mark the strain report as ready for ergonomic comparison.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maxStrainRegion: ActionParam.PrimitiveType<'string'>;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly stiffnessScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly tensionScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly totalStrainIndex: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize the strain accumulation cell output and mark the strain report as ready for ergonomic comparison.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeStrainAccumulation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeStrainAccumulation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize the strain accumulation cell output and mark the strain report as ready for ergonomic comparison.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} maxStrainRegion
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"double">} [stiffnessScore]
 * @param {ActionParam.PrimitiveType<"double">} [tensionScore]
 * @param {ActionParam.PrimitiveType<"double">} totalStrainIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeStrainAccumulation extends ActionDefinition<completeStrainAccumulation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeStrainAccumulation';
    description: 'Finalize the strain accumulation cell output and mark the strain report as ready for ergonomic comparison.';
    displayName: 'Complete Strain Accumulation';
    modifiedEntities: {
      StrainReport: {
        created: true;
        modified: false;
      };
    };
    parameters: completeStrainAccumulation.ParamsDefinition;
    rid: 'ri.action.complete-strain-accumulation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-strain-accumulation';

    signatures: completeStrainAccumulation.Signatures;
  };
  apiName: 'completeStrainAccumulation';
  type: 'action';
  unsanitizedApiName: 'complete-strain-accumulation';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeStrainAccumulation: completeStrainAccumulation = {
  apiName: 'completeStrainAccumulation',
  type: 'action',
  unsanitizedApiName: 'complete-strain-accumulation',
  osdkMetadata: $osdkMetadata,
};
