<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-gov-municipality — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-gov-municipality-v1`
- **Display Name**: Municipal Permitting & Regulatory Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `govMunicipalityPermittingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `govMunicipalityPermittingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PermitApplication` (PK: `entityId`) — A building permit application submitted to a jurisdiction for a construction project.
- `JurisdictionMetadata` (PK: `entityId`) — Registry entry for a municipal or county jurisdiction with regulatory authority.
- `InspectionSchedule` (PK: `entityId`) — A scheduled sequence of construction phase inspections tied to a permit application.
- `ConstructionPhase` (PK: `entityId`) — A discrete phase of construction work requiring inspection and sign-off.
- `PermitLedgerEntry` (PK: `entityId`) — An immutable append-only ledger entry recording a regulatory event or decision.
- `FinalSignOffRecord` (PK: `entityId`) — The witness-signed municipal authority record certifying project completion.
