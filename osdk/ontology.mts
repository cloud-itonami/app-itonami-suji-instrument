import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-suji-instrument under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPostureScenario = defineObject({
  apiName: "PostureScenario",
  displayName: "Posture Scenario",
  pluralDisplayName: "Posture Scenarios",
  description: "A defined body posture configuration used as input to the biomechanics simulation, representing how a person positions themselves relative to a laptop or workstation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scenarioId: str(),
    scenarioName: str(),
    jointAngles: str(),
    ergonomicRating: dbl(),
    isDefault: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJointLoad = defineObject({
  apiName: "JointLoad",
  displayName: "Joint Load",
  pluralDisplayName: "Joint Loads",
  description: "Computed force and moment loads acting on a specific joint during a posture simulation, derived from the kami-engine articulation solver.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    loadId: str(),
    jointName: str(),
    forceMagnitude: dbl(),
    momentMagnitude: dbl(),
    loadDirection: str(),
    computedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMuscleTension = defineObject({
  apiName: "MuscleTension",
  displayName: "Muscle Tension",
  pluralDisplayName: "Muscle Tensions",
  description: "Computed muscle tension and recruitment state for a specific muscle group during posture simulation, representing the internal force generation needed to maintain balance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tensionId: str(),
    muscleName: str(),
    tensionLevel: dbl(),
    recruitmentState: str(),
    isOverloaded: bool(),
    computedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStrainReport = defineObject({
  apiName: "StrainReport",
  displayName: "Strain Report",
  pluralDisplayName: "Strain Reports",
  description: "Accumulated strain report aggregating tissue-level strain across the musculoskeletal system for a given posture simulation run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportId: str(),
    totalStrainIndex: dbl(),
    maxStrainRegion: str(),
    tensionScore: dbl(),
    stiffnessScore: dbl(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBodyModel = defineObject({
  apiName: "BodyModel",
  displayName: "Body Model",
  pluralDisplayName: "Body Models",
  description: "Anatomical body model definition used by the simulation engine, containing segment definitions, articulation constraints, and passive tissue properties.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelId: str(),
    modelName: str(),
    segmentCount: int(),
    articulationSolver: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSimulationRun = defineObject({
  apiName: "SimulationRun",
  displayName: "Simulation Run",
  pluralDisplayName: "Simulation Runs",
  description: "A single execution of the biomechanics simulation pipeline, linking a posture scenario and body model to produce joint loads, muscle tensions, and strain reports.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runId: str(),
    runStatus: str(),
    solverIterations: int(),
    convergenceTolerance: dbl(),
    isConverged: bool(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPostureScenarioDrivesRun = defineLink({
  apiName: "postureScenarioDrivesRun",
  one: {
    object: objPostureScenario,
    metadata: {
      apiName: "simulationRuns",
      displayName: "simulationRuns",
      pluralDisplayName: "simulationRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSimulationRun,
    metadata: {
      apiName: "drivingScenario",
      displayName: "drivingScenario",
      pluralDisplayName: "drivingScenario",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSimulationRunProducesJointLoad = defineLink({
  apiName: "simulationRunProducesJointLoad",
  one: {
    object: objSimulationRun,
    metadata: {
      apiName: "jointLoads",
      displayName: "jointLoads",
      pluralDisplayName: "jointLoads",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJointLoad,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSimulationRunProducesMuscleTension = defineLink({
  apiName: "simulationRunProducesMuscleTension",
  one: {
    object: objSimulationRun,
    metadata: {
      apiName: "muscleTensions",
      displayName: "muscleTensions",
      pluralDisplayName: "muscleTensions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMuscleTension,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSimulationRunGeneratesStrainReport = defineLink({
  apiName: "simulationRunGeneratesStrainReport",
  one: {
    object: objSimulationRun,
    metadata: {
      apiName: "strainReports",
      displayName: "strainReports",
      pluralDisplayName: "strainReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStrainReport,
    metadata: {
      apiName: "generatingRun",
      displayName: "generatingRun",
      pluralDisplayName: "generatingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBodyModelConfiguresRun = defineLink({
  apiName: "bodyModelConfiguresRun",
  one: {
    object: objBodyModel,
    metadata: {
      apiName: "simulationRuns",
      displayName: "simulationRuns",
      pluralDisplayName: "simulationRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSimulationRun,
    metadata: {
      apiName: "configuringModel",
      displayName: "configuringModel",
      pluralDisplayName: "configuringModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateSimulationRun = defineCreateObjectAction({
  objectType: objSimulationRun,
  apiName: "initiate-simulation-run",
  displayName: "Initiate Simulation Run",
  description: "Start a new biomechanics simulation run by binding a posture scenario and body model, invoking the load_solve and strain_accumulate cells.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    runStatus: reqStr(),
    solverIterations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteStrainAccumulation = defineCreateObjectAction({
  objectType: objStrainReport,
  apiName: "complete-strain-accumulation",
  displayName: "Complete Strain Accumulation",
  description: "Finalize the strain accumulation cell output and mark the strain report as ready for ergonomic comparison.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportId: reqStr(),
    totalStrainIndex: reqDbl(),
    maxStrainRegion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagOverloadedMuscle = defineCreateObjectAction({
  objectType: objMuscleTension,
  apiName: "flag-overloaded-muscle",
  displayName: "Flag Overloaded Muscle",
  description: "Mark a muscle tension record as overloaded when tension exceeds the safe threshold, triggering downstream review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tensionId: reqStr(),
    muscleName: reqStr(),
    tensionLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidatePostureScenario = defineCreateObjectAction({
  objectType: objPostureScenario,
  apiName: "validate-posture-scenario",
  displayName: "Validate Posture Scenario",
  description: "Run validation checks on a posture scenario to ensure joint angles are within anatomical range of motion before simulation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scenarioId: reqStr(),
    scenarioName: reqStr(),
    jointAngles: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveSimulationRun = defineCreateObjectAction({
  objectType: objSimulationRun,
  apiName: "archive-simulation-run",
  displayName: "Archive Simulation Run",
  description: "Archive a completed simulation run and its associated outputs, preserving the full datom log for reproducibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runId: reqStr(),
    runStatus: reqStr(),
    solverIterations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
