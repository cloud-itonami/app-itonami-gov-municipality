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

export const objPermitApplication = defineObject({
  apiName: "PermitApplication",
  displayName: "Permit Application",
  pluralDisplayName: "Permit Applications",
  description: "A building permit application submitted to a jurisdiction for a construction project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicationId: str(),
    siteLocation: str(),
    buildingType: str(),
    estimatedCost: dbl(),
    grossFloorArea: dbl(),
    submissionTimestamp: ts(),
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

export const objJurisdictionMetadata = defineObject({
  apiName: "JurisdictionMetadata",
  displayName: "Jurisdiction Metadata",
  pluralDisplayName: "Jurisdiction Metadatas",
  description: "Registry entry for a municipal or county jurisdiction with regulatory authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    population: int(),
    regulatoryAuthority: str(),
    registrationTimestamp: ts(),
    active: bool(),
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

export const objInspectionSchedule = defineObject({
  apiName: "InspectionSchedule",
  displayName: "Inspection Schedule",
  pluralDisplayName: "Inspection Schedules",
  description: "A scheduled sequence of construction phase inspections tied to a permit application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleId: str(),
    phaseName: str(),
    scheduledDate: ts(),
    inspectorAssigned: str(),
    passed: bool(),
    notes: str(),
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

export const objConstructionPhase = defineObject({
  apiName: "ConstructionPhase",
  displayName: "Construction Phase",
  pluralDisplayName: "Construction Phases",
  description: "A discrete phase of construction work requiring inspection and sign-off.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseOrder: int(),
    phaseLabel: str(),
    completionDate: ts(),
    verified: bool(),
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

export const objPermitLedgerEntry = defineObject({
  apiName: "PermitLedgerEntry",
  displayName: "Permit Ledger Entry",
  pluralDisplayName: "Permit Ledger Entrys",
  description: "An immutable append-only ledger entry recording a regulatory event or decision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entrySequence: int(),
    eventType: str(),
    eventTimestamp: ts(),
    actorId: str(),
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

export const objFinalSignOffRecord = defineObject({
  apiName: "FinalSignOffRecord",
  displayName: "Final Sign-Off Record",
  pluralDisplayName: "Final Sign-Off Records",
  description: "The witness-signed municipal authority record certifying project completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signOffId: str(),
    signatoryName: str(),
    signOffTimestamp: ts(),
    certificateNumber: str(),
    allPhasesVerified: bool(),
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

export const linkJurisdictionGovernsPermitApplication = defineLink({
  apiName: "jurisdictionGovernsPermitApplication",
  one: {
    object: objJurisdictionMetadata,
    metadata: {
      apiName: "permitApplications",
      displayName: "permitApplications",
      pluralDisplayName: "permitApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPermitApplication,
    metadata: {
      apiName: "governingJurisdiction",
      displayName: "governingJurisdiction",
      pluralDisplayName: "governingJurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPermitApplicationHasInspectionSchedule = defineLink({
  apiName: "permitApplicationHasInspectionSchedule",
  one: {
    object: objPermitApplication,
    metadata: {
      apiName: "inspectionSchedules",
      displayName: "inspectionSchedules",
      pluralDisplayName: "inspectionSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionSchedule,
    metadata: {
      apiName: "parentPermitApplication",
      displayName: "parentPermitApplication",
      pluralDisplayName: "parentPermitApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInspectionScheduleCoversConstructionPhase = defineLink({
  apiName: "inspectionScheduleCoversConstructionPhase",
  one: {
    object: objInspectionSchedule,
    metadata: {
      apiName: "coveredPhases",
      displayName: "coveredPhases",
      pluralDisplayName: "coveredPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstructionPhase,
    metadata: {
      apiName: "inspectingSchedule",
      displayName: "inspectingSchedule",
      pluralDisplayName: "inspectingSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPermitApplicationHasLedgerEntries = defineLink({
  apiName: "permitApplicationHasLedgerEntries",
  one: {
    object: objPermitApplication,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPermitLedgerEntry,
    metadata: {
      apiName: "parentPermitApplication",
      displayName: "parentPermitApplication",
      pluralDisplayName: "parentPermitApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPermitApplicationConcludesWithSignOff = defineLink({
  apiName: "permitApplicationConcludesWithSignOff",
  one: {
    object: objPermitApplication,
    metadata: {
      apiName: "finalSignOffRecords",
      displayName: "finalSignOffRecords",
      pluralDisplayName: "finalSignOffRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinalSignOffRecord,
    metadata: {
      apiName: "parentPermitApplication",
      displayName: "parentPermitApplication",
      pluralDisplayName: "parentPermitApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "govMunicipalityPermittingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "govMunicipalityPermittingGovernedRecords",
      displayName: "govMunicipalityPermittingGovernedRecords",
      pluralDisplayName: "govMunicipalityPermittingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPermitApplication,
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
  apiName: "govMunicipalityPermittingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "govMunicipalityPermittingDomainItems",
      displayName: "govMunicipalityPermittingDomainItems",
      pluralDisplayName: "govMunicipalityPermittingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPermitApplication,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterJurisdiction = defineCreateObjectAction({
  objectType: objJurisdictionMetadata,
  apiName: "register-jurisdiction",
  displayName: "Register Jurisdiction",
  description: "Registers a new municipal or county jurisdiction into the permitting ontology with regulatory authority metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    jurisdictionName: reqStr(),
    population: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitPermitApplication = defineCreateObjectAction({
  objectType: objPermitApplication,
  apiName: "submit-permit-application",
  displayName: "Submit Permit Application",
  description: "Creates a new building permit application record and submits it to the governing jurisdiction's building department.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicationId: reqStr(),
    siteLocation: reqStr(),
    buildingType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleInspection = defineCreateObjectAction({
  objectType: objInspectionSchedule,
  apiName: "schedule-inspection",
  displayName: "Schedule Inspection",
  description: "Creates an inspection schedule entry for a construction phase linked to an existing permit application.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleId: reqStr(),
    phaseName: reqStr(),
    scheduledDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendLedgerEntry = defineCreateObjectAction({
  objectType: objPermitLedgerEntry,
  apiName: "append-ledger-entry",
  displayName: "Append Ledger Entry",
  description: "Appends an immutable regulatory event entry to the permit ledger for audit trail purposes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entrySequence: reqInt(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteFinalSignOff = defineCreateObjectAction({
  objectType: objFinalSignOffRecord,
  apiName: "execute-final-sign-off",
  displayName: "Execute Final Sign-Off",
  description: "Executes the witness-signed final sign-off certifying project completion after all inspections pass.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signOffId: reqStr(),
    signatoryName: reqStr(),
    signOffTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
