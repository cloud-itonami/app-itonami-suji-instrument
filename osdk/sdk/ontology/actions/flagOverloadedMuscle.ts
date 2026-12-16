import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagOverloadedMuscle {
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
    isFlaggedOverloaded: {
      displayName: 'IsFlaggedOverloaded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    muscleGroupName: {
      displayName: 'MuscleGroupName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recruitmentLevel: {
      displayName: 'RecruitmentLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tensionPercent: {
      displayName: 'TensionPercent';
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
   * Marks a muscle tension record as overloaded when tension exceeds the safe threshold.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFlaggedOverloaded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly muscleGroupName: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly recruitmentLevel: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tensionPercent: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a muscle tension record as overloaded when tension exceeds the safe threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagOverloadedMuscle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagOverloadedMuscle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a muscle tension record as overloaded when tension exceeds the safe threshold.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isFlaggedOverloaded]
 * @param {ActionParam.PrimitiveType<"string">} muscleGroupName
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} recruitmentLevel
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} tensionPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagOverloadedMuscle extends ActionDefinition<flagOverloadedMuscle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagOverloadedMuscle';
    description: 'Marks a muscle tension record as overloaded when tension exceeds the safe threshold.';
    displayName: 'Flag Overloaded Muscle';
    modifiedEntities: {
      MuscleTension: {
        created: true;
        modified: false;
      };
    };
    parameters: flagOverloadedMuscle.ParamsDefinition;
    rid: 'ri.action.flag-overloaded-muscle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-overloaded-muscle';

    signatures: flagOverloadedMuscle.Signatures;
  };
  apiName: 'flagOverloadedMuscle';
  type: 'action';
  unsanitizedApiName: 'flag-overloaded-muscle';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagOverloadedMuscle: flagOverloadedMuscle = {
  apiName: 'flagOverloadedMuscle',
  type: 'action',
  unsanitizedApiName: 'flag-overloaded-muscle',
  osdkMetadata: $osdkMetadata,
};
