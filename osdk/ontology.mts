import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBodyModel = defineObject({
  apiName: "BodyModel",
  displayName: "Body Model",
  pluralDisplayName: "Body Models",
  description: "A musculoskeletal body model used as the anatomical substrate for posture-load simulation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelVersion: str(),
    jointCount: int(),
    muscleGroupCount: int(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJointLoad = defineObject({
  apiName: "JointLoad",
  displayName: "Joint Load",
  pluralDisplayName: "Joint Loads",
  description: "Computed force and moment load on a specific articulation joint within a simulation run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jointName: str(),
    peakForceNewton: dbl(),
    peakMomentNm: dbl(),
    isOverloaded: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMuscleTension = defineObject({
  apiName: "MuscleTension",
  displayName: "Muscle Tension",
  pluralDisplayName: "Muscle Tensions",
  description: "Computed tension and recruitment state of a muscle group during a simulation run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    muscleGroupName: str(),
    tensionPercent: dbl(),
    recruitmentLevel: int(),
    isFlaggedOverloaded: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPostureScenario = defineObject({
  apiName: "PostureScenario",
  displayName: "Posture Scenario",
  pluralDisplayName: "Posture Scenarios",
  description: "A defined posture configuration (e.g., laptop typing, standing desk) used as input to simulation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scenarioName: str(),
    spineFlexionDegrees: dbl(),
    headForwardDegrees: dbl(),
    isValidated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSimulationRun = defineObject({
  apiName: "SimulationRun",
  displayName: "Simulation Run",
  pluralDisplayName: "Simulation Runs",
  description: "A single execution of the biomechanics simulation pipeline for a given posture scenario and body model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStrainReport = defineObject({
  apiName: "StrainReport",
  displayName: "Strain Report",
  pluralDisplayName: "Strain Reports",
  description: "Aggregated strain accumulation report produced at the conclusion of a simulation run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    totalStrainIndex: dbl(),
    maxStrainRegion: str(),
    reportGeneratedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBodyModelSupportsRun = defineLink({
  apiName: "bodyModelSupportsRun",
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
      apiName: "bodyModel",
      displayName: "bodyModel",
      pluralDisplayName: "bodyModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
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
      apiName: "postureScenario",
      displayName: "postureScenario",
      pluralDisplayName: "postureScenario",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunProducesJointLoads = defineLink({
  apiName: "runProducesJointLoads",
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
      apiName: "simulationRun",
      displayName: "simulationRun",
      pluralDisplayName: "simulationRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunProducesMuscleTensions = defineLink({
  apiName: "runProducesMuscleTensions",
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
      apiName: "simulationRun",
      displayName: "simulationRun",
      pluralDisplayName: "simulationRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunGeneratesStrainReport = defineLink({
  apiName: "runGeneratesStrainReport",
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
      apiName: "simulationRun",
      displayName: "simulationRun",
      pluralDisplayName: "simulationRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "sujiBiomechSimToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "sujiBiomechSimGovernedRecords",
      displayName: "sujiBiomechSimGovernedRecords",
      pluralDisplayName: "sujiBiomechSimGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBodyModel,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "sujiBiomechSimToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "sujiBiomechSimDomainItems",
      displayName: "sujiBiomechSimDomainItems",
      pluralDisplayName: "sujiBiomechSimDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBodyModel,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateSimulationRun = defineCreateObjectAction({
  objectType: objSimulationRun,
  apiName: "initiate-simulation-run",
  displayName: "Initiate Simulation Run",
  description: "Creates a new simulation run linking a posture scenario and body model, setting status to initiated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runStatus: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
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
  description: "Runs validation checks on a posture scenario and sets isValidated to true if all constraints pass.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scenarioName: reqStr(),
    spineFlexionDegrees: reqDbl(),
    headForwardDegrees: reqDbl(),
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
  description: "Marks a muscle tension record as overloaded when tension exceeds the safe threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    muscleGroupName: reqStr(),
    tensionPercent: reqDbl(),
    recruitmentLevel: reqInt(),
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
  description: "Finalizes the strain report by computing the total strain index and marking report as generated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    totalStrainIndex: reqDbl(),
    maxStrainRegion: reqStr(),
    reportGeneratedAt: reqTs(),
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
  description: "Transitions a completed simulation run to archived status, preserving all linked outputs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runStatus: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
