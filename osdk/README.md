<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-suji-instrument — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-suji-instrument-v1`
- **Display Name**: Suji Musculoskeletal Biomechanics
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `sujiBiomechSimToRepositoryAnchor` -> `gov.RepositoryAnchor`, `sujiBiomechSimToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 9 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BodyModel` (PK: `entityId`) — A musculoskeletal body model used as the anatomical substrate for posture-load simulation.
- `JointLoad` (PK: `entityId`) — Computed force and moment load on a specific articulation joint within a simulation run.
- `MuscleTension` (PK: `entityId`) — Computed tension and recruitment state of a muscle group during a simulation run.
- `PostureScenario` (PK: `entityId`) — A defined posture configuration (e.g., laptop typing, standing desk) used as input to simulation.
- `SimulationRun` (PK: `entityId`) — A single execution of the biomechanics simulation pipeline for a given posture scenario and body model.
- `StrainReport` (PK: `entityId`) — Aggregated strain accumulation report produced at the conclusion of a simulation run.
