import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validatePostureScenario {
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
    ergonomicRating: {
      displayName: 'ErgonomicRating';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isDefault: {
      displayName: 'IsDefault';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jointAngles: {
      displayName: 'JointAngles';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scenarioId: {
      displayName: 'ScenarioId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scenarioName: {
      displayName: 'ScenarioName';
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
   * Run validation checks on a posture scenario to ensure joint angles are within anatomical range of motion before simulation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly ergonomicRating?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDefault?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jointAngles: ActionParam.PrimitiveType<'string'>;

    readonly scenarioId: ActionParam.PrimitiveType<'string'>;

    readonly scenarioName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run validation checks on a posture scenario to ensure joint angles are within anatomical range of motion before simulation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validatePostureScenario.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validatePostureScenario.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run validation checks on a posture scenario to ensure joint angles are within anatomical range of motion before simulation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} [ergonomicRating]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDefault]
 * @param {ActionParam.PrimitiveType<"string">} jointAngles
 * @param {ActionParam.PrimitiveType<"string">} scenarioId
 * @param {ActionParam.PrimitiveType<"string">} scenarioName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validatePostureScenario extends ActionDefinition<validatePostureScenario.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validatePostureScenario';
    description: 'Run validation checks on a posture scenario to ensure joint angles are within anatomical range of motion before simulation.';
    displayName: 'Validate Posture Scenario';
    modifiedEntities: {
      PostureScenario: {
        created: true;
        modified: false;
      };
    };
    parameters: validatePostureScenario.ParamsDefinition;
    rid: 'ri.action.validate-posture-scenario';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-posture-scenario';

    signatures: validatePostureScenario.Signatures;
  };
  apiName: 'validatePostureScenario';
  type: 'action';
  unsanitizedApiName: 'validate-posture-scenario';
  osdkMetadata: typeof $osdkMetadata;
}

export const validatePostureScenario: validatePostureScenario = {
  apiName: 'validatePostureScenario',
  type: 'action',
  unsanitizedApiName: 'validate-posture-scenario',
  osdkMetadata: $osdkMetadata,
};
