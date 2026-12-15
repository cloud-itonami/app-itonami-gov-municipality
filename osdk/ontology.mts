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
  description: "Common governed interface for cloud-itonami/app-itonami-gov-municipality under ADR-2608130100 and ADR-0093.",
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

export const objPermitApplication = defineObject({
  apiName: "PermitApplication",
  displayName: "Building Permit Application",
  pluralDisplayName: "Building Permit Applications",
  description: "A submitted building permit application for a construction project within a municipal jurisdiction.",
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
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionSchedule = defineObject({
  apiName: "InspectionSchedule",
  displayName: "Inspection Schedule",
  pluralDisplayName: "Inspection Schedules",
  description: "A scheduled sequence of construction phase inspections tied to an approved permit application.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleId: str(),
    permitApplicationId: str(),
    currentPhase: str(),
    scheduledDate: ts(),
    inspectorAssigned: str(),
    isPhaseComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinalSignOffRecord = defineObject({
  apiName: "FinalSignOffRecord",
  displayName: "Final Sign-Off Record",
  pluralDisplayName: "Final Sign-Off Records",
  description: "The witness-signed municipal authority record certifying completion of all inspections and final permit approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signOffId: str(),
    permitApplicationId: str(),
    authoritySignature: str(),
    signOffTimestamp: ts(),
    isWitnessSigned: bool(),
    certificateNumber: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionMetadata = defineObject({
  apiName: "JurisdictionMetadata",
  displayName: "Jurisdiction Metadata",
  pluralDisplayName: "Jurisdiction Metadatas",
  description: "Reference data describing a municipal jurisdiction including its regulatory requirements and RPC endpoints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    rpcEndpoint: str(),
    regulatoryTier: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConstructionPhase = defineObject({
  apiName: "ConstructionPhase",
  displayName: "Construction Phase",
  pluralDisplayName: "Construction Phases",
  description: "A discrete phase of construction work requiring inspection and sign-off within the permitting workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    phaseOrder: int(),
    requiredInspections: int(),
    completedInspections: int(),
    phaseDescription: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPermitLedgerEntry = defineObject({
  apiName: "PermitLedgerEntry",
  displayName: "Permit Ledger Entry",
  pluralDisplayName: "Permit Ledger Entrys",
  description: "An immutable ledger entry recording a state transition or event in the permitting lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ledgerSequence: int(),
    eventType: str(),
    eventTimestamp: ts(),
    actorNode: str(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasPermitApplication = defineLink({
  apiName: "hasPermitApplication",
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
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasInspectionSchedule = defineLink({
  apiName: "hasInspectionSchedule",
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
      apiName: "permitApplication",
      displayName: "permitApplication",
      pluralDisplayName: "permitApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoversConstructionPhase = defineLink({
  apiName: "coversConstructionPhase",
  one: {
    object: objInspectionSchedule,
    metadata: {
      apiName: "constructionPhases",
      displayName: "constructionPhases",
      pluralDisplayName: "constructionPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstructionPhase,
    metadata: {
      apiName: "inspectionSchedule",
      displayName: "inspectionSchedule",
      pluralDisplayName: "inspectionSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResultsInSignOff = defineLink({
  apiName: "resultsInSignOff",
  one: {
    object: objPermitApplication,
    metadata: {
      apiName: "signOffRecords",
      displayName: "signOffRecords",
      pluralDisplayName: "signOffRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinalSignOffRecord,
    metadata: {
      apiName: "permitApplication",
      displayName: "permitApplication",
      pluralDisplayName: "permitApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecordedInLedger = defineLink({
  apiName: "recordedInLedger",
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
      apiName: "permitApplication",
      displayName: "permitApplication",
      pluralDisplayName: "permitApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitPermitApplication = defineCreateObjectAction({
  objectType: objPermitApplication,
  apiName: "submit-permit-application",
  displayName: "Submit Permit Application",
  description: "Creates a new permit application record and submits it to the jurisdiction building department via RPC.",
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
  description: "Creates or updates an inspection schedule entry for a construction phase within an approved permit application.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleId: reqStr(),
    permitApplicationId: reqStr(),
    currentPhase: reqStr(),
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
  description: "Records the witness-signed municipal authority approval and issues the certificate of completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signOffId: reqStr(),
    permitApplicationId: reqStr(),
    authoritySignature: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterJurisdiction = defineCreateObjectAction({
  objectType: objJurisdictionMetadata,
  apiName: "register-jurisdiction",
  displayName: "Register Jurisdiction",
  description: "Registers a new municipal jurisdiction with its RPC endpoint and regulatory tier for permit processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    jurisdictionName: reqStr(),
    rpcEndpoint: reqStr(),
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
  description: "Appends an immutable event entry to the permit ledger for audit trail and state machine verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ledgerSequence: reqInt(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
