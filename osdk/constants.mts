export const REPO_FULL_NAME = "cloud-itonami/app-itonami-gov-municipality" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-gov-municipality-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.govmunicipalitypermitting" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGovMunicipality" as const;
export const ONTOLOGY_DISPLAY_NAME = "Municipal Permitting & Regulatory Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for building permit submission, inspection scheduling, and final sign-off across municipal jurisdictions." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "govMunicipalityPermittingToRepositoryAnchor",
    "fromObject": "PermitApplication",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "govMunicipalityPermittingToCanonicalParent",
    "fromObject": "PermitApplication",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/gov-municipality-permitting-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PermitApplication": "entityId",
  "JurisdictionMetadata": "entityId",
  "InspectionSchedule": "entityId",
  "ConstructionPhase": "entityId",
  "PermitLedgerEntry": "entityId",
  "FinalSignOffRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-jurisdiction": {
    "objectType": "JurisdictionMetadata",
    "primaryKey": "entityId"
  },
  "submit-permit-application": {
    "objectType": "PermitApplication",
    "primaryKey": "entityId"
  },
  "schedule-inspection": {
    "objectType": "InspectionSchedule",
    "primaryKey": "entityId"
  },
  "append-ledger-entry": {
    "objectType": "PermitLedgerEntry",
    "primaryKey": "entityId"
  },
  "execute-final-sign-off": {
    "objectType": "FinalSignOffRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
