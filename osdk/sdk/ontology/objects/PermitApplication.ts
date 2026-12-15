import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { JurisdictionMetadata } from './JurisdictionMetadata.js';
import type { InspectionSchedule } from './InspectionSchedule.js';
import type { FinalSignOffRecord } from './FinalSignOffRecord.js';
import type { PermitLedgerEntry } from './PermitLedgerEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PermitApplication {
  export type PropertyKeys =
    | 'applicationId'
    | 'buildingType'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedCost'
    | 'executionMode'
    | 'governanceStatus'
    | 'grossFloorArea'
    | 'siteLocation'
    | 'submissionTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly inspectionSchedules: InspectionSchedule.ObjectSet;
    readonly jurisdiction: $SingleLinkAccessor<JurisdictionMetadata>;
    readonly ledgerEntries: PermitLedgerEntry.ObjectSet;
    readonly signOffRecords: FinalSignOffRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApplicationId'
     */
    readonly applicationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BuildingType'
     */
    readonly buildingType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EstimatedCost'
     */
    readonly estimatedCost: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GrossFloorArea'
     */
    readonly grossFloorArea: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteLocation'
     */
    readonly siteLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmissionTimestamp'
     */
    readonly submissionTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PermitApplication, PermitApplication.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PermitApplication.Props = keyof PermitApplication.Props,
  > = $Osdk.Instance<PermitApplication, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PermitApplication.Props = keyof PermitApplication.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PermitApplication extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PermitApplication';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PermitApplication.ObjectSet;
    props: PermitApplication.Props;
    linksType: PermitApplication.Links;
    strictProps: PermitApplication.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PermitApplication';
    description: 'A submitted building permit application for a construction project within a municipal jurisdiction.';
    displayName: 'Building Permit Application';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      inspectionSchedules: $ObjectMetadata.Link<InspectionSchedule, true>;
      jurisdiction: $ObjectMetadata.Link<JurisdictionMetadata, false>;
      ledgerEntries: $ObjectMetadata.Link<PermitLedgerEntry, true>;
      signOffRecords: $ObjectMetadata.Link<FinalSignOffRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApplicationId'
       */
      applicationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BuildingType'
       */
      buildingType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedCost'
       */
      estimatedCost: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GrossFloorArea'
       */
      grossFloorArea: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteLocation'
       */
      siteLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionTimestamp'
       */
      submissionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PermitApplication';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PermitApplication = {
  type: 'object',
  apiName: 'PermitApplication',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PermitApplication',
  },
} satisfies PermitApplication & { internalDoNotUseMetadata: { rid: string } } as PermitApplication;
