export const REPO_FULL_NAME = "cloud-itonami/app-itonami-suji-instrument" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-suji-instrument-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sujibiomechsim" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSujiInstrument" as const;
export const ONTOLOGY_DISPLAY_NAME = "Suji Musculoskeletal Biomechanics" as const;
export const ONTOLOGY_SUMMARY = "Ontology for simulating musculoskeletal posture-load biomechanics, tracking how laptop postures build tension and stiffness in the human body through force-balance computation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/suji-biomech-sim-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PostureScenario": "entityId",
  "JointLoad": "entityId",
  "MuscleTension": "entityId",
  "StrainReport": "entityId",
  "BodyModel": "entityId",
  "SimulationRun": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-simulation-run": {
    "objectType": "SimulationRun",
    "primaryKey": "entityId"
  },
  "complete-strain-accumulation": {
    "objectType": "StrainReport",
    "primaryKey": "entityId"
  },
  "flag-overloaded-muscle": {
    "objectType": "MuscleTension",
    "primaryKey": "entityId"
  },
  "validate-posture-scenario": {
    "objectType": "PostureScenario",
    "primaryKey": "entityId"
  },
  "archive-simulation-run": {
    "objectType": "SimulationRun",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
