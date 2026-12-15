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
    computedAt: {
      displayName: 'ComputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isOverloaded: {
      displayName: 'IsOverloaded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    muscleName: {
      displayName: 'MuscleName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recruitmentState: {
      displayName: 'RecruitmentState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tensionId: {
      displayName: 'TensionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tensionLevel: {
      displayName: 'TensionLevel';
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
   * Mark a muscle tension record as overloaded when tension exceeds the safe threshold, triggering downstream review.
   */
  export interface Params {
    readonly computedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOverloaded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly muscleName: ActionParam.PrimitiveType<'string'>;

    readonly recruitmentState?: ActionParam.PrimitiveType<'string'> | null;

    readonly tensionId: ActionParam.PrimitiveType<'string'>;

    readonly tensionLevel: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a muscle tension record as overloaded when tension exceeds the safe threshold, triggering downstream review.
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
 * Mark a muscle tension record as overloaded when tension exceeds the safe threshold, triggering downstream review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [computedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOverloaded]
 * @param {ActionParam.PrimitiveType<"string">} muscleName
 * @param {ActionParam.PrimitiveType<"string">} [recruitmentState]
 * @param {ActionParam.PrimitiveType<"string">} tensionId
 * @param {ActionParam.PrimitiveType<"double">} tensionLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagOverloadedMuscle extends ActionDefinition<flagOverloadedMuscle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagOverloadedMuscle';
    description: 'Mark a muscle tension record as overloaded when tension exceeds the safe threshold, triggering downstream review.';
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
