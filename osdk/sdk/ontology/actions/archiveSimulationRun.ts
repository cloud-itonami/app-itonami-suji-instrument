import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace archiveSimulationRun {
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
   * Archive a completed simulation run and its associated outputs, preserving the full datom log for reproducibility.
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
     * Archive a completed simulation run and its associated outputs, preserving the full datom log for reproducibility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: archiveSimulationRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<archiveSimulationRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Archive a completed simulation run and its associated outputs, preserving the full datom log for reproducibility.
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
export interface archiveSimulationRun extends ActionDefinition<archiveSimulationRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'archiveSimulationRun';
    description: 'Archive a completed simulation run and its associated outputs, preserving the full datom log for reproducibility.';
    displayName: 'Archive Simulation Run';
    modifiedEntities: {
      SimulationRun: {
        created: true;
        modified: false;
      };
    };
    parameters: archiveSimulationRun.ParamsDefinition;
    rid: 'ri.action.archive-simulation-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'archive-simulation-run';

    signatures: archiveSimulationRun.Signatures;
  };
  apiName: 'archiveSimulationRun';
  type: 'action';
  unsanitizedApiName: 'archive-simulation-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const archiveSimulationRun: archiveSimulationRun = {
  apiName: 'archiveSimulationRun',
  type: 'action',
  unsanitizedApiName: 'archive-simulation-run',
  osdkMetadata: $osdkMetadata,
};
