import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateSimulationRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    convergenceTolerance: {
      displayName: 'ConvergenceTolerance';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isConverged: {
      displayName: 'IsConverged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runStatus: {
      displayName: 'RunStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    solverIterations: {
      displayName: 'SolverIterations';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Start a new biomechanics simulation run by binding a posture scenario and body model, invoking the load_solve and strain_accumulate cells.
   */
  export interface Params {
    readonly convergenceTolerance?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConverged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly runStatus: ActionParam.PrimitiveType<'string'>;

    readonly solverIterations: ActionParam.PrimitiveType<'integer'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Start a new biomechanics simulation run by binding a posture scenario and body model, invoking the load_solve and strain_accumulate cells.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateSimulationRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateSimulationRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Start a new biomechanics simulation run by binding a posture scenario and body model, invoking the load_solve and strain_accumulate cells.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [convergenceTolerance]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConverged]
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"string">} runStatus
 * @param {ActionParam.PrimitiveType<"integer">} solverIterations
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateSimulationRun extends ActionDefinition<initiateSimulationRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateSimulationRun';
    description: 'Start a new biomechanics simulation run by binding a posture scenario and body model, invoking the load_solve and strain_accumulate cells.';
    displayName: 'Initiate Simulation Run';
    modifiedEntities: {
      SimulationRun: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateSimulationRun.ParamsDefinition;
    rid: 'ri.action.initiate-simulation-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-simulation-run';

    signatures: initiateSimulationRun.Signatures;
  };
  apiName: 'initiateSimulationRun';
  type: 'action';
  unsanitizedApiName: 'initiate-simulation-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateSimulationRun: initiateSimulationRun = {
  apiName: 'initiateSimulationRun',
  type: 'action',
  unsanitizedApiName: 'initiate-simulation-run',
  osdkMetadata: $osdkMetadata,
};
