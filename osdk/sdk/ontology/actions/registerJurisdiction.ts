import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerJurisdiction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionName: {
      displayName: 'JurisdictionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regulatoryTier: {
      displayName: 'RegulatoryTier';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    rpcEndpoint: {
      displayName: 'RpcEndpoint';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Registers a new municipal jurisdiction with its RPC endpoint and regulatory tier for permit processing.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionName: ActionParam.PrimitiveType<'string'>;

    readonly regulatoryTier?: ActionParam.PrimitiveType<'integer'> | null;

    readonly rpcEndpoint: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new municipal jurisdiction with its RPC endpoint and regulatory tier for permit processing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerJurisdiction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerJurisdiction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new municipal jurisdiction with its RPC endpoint and regulatory tier for permit processing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionName
 * @param {ActionParam.PrimitiveType<"integer">} [regulatoryTier]
 * @param {ActionParam.PrimitiveType<"string">} rpcEndpoint
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerJurisdiction extends ActionDefinition<registerJurisdiction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerJurisdiction';
    description: 'Registers a new municipal jurisdiction with its RPC endpoint and regulatory tier for permit processing.';
    displayName: 'Register Jurisdiction';
    modifiedEntities: {
      JurisdictionMetadata: {
        created: true;
        modified: false;
      };
    };
    parameters: registerJurisdiction.ParamsDefinition;
    rid: 'ri.action.register-jurisdiction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-jurisdiction';

    signatures: registerJurisdiction.Signatures;
  };
  apiName: 'registerJurisdiction';
  type: 'action';
  unsanitizedApiName: 'register-jurisdiction';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerJurisdiction: registerJurisdiction = {
  apiName: 'registerJurisdiction',
  type: 'action',
  unsanitizedApiName: 'register-jurisdiction',
  osdkMetadata: $osdkMetadata,
};
