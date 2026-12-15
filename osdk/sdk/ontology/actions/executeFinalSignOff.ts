import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeFinalSignOff {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authoritySignature: {
      displayName: 'AuthoritySignature';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certificateNumber: {
      displayName: 'CertificateNumber';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    isWitnessSigned: {
      displayName: 'IsWitnessSigned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    permitApplicationId: {
      displayName: 'PermitApplicationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signOffId: {
      displayName: 'SignOffId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signOffTimestamp: {
      displayName: 'SignOffTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Records the witness-signed municipal authority approval and issues the certificate of completion.
   */
  export interface Params {
    readonly authoritySignature: ActionParam.PrimitiveType<'string'>;

    readonly certificateNumber?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWitnessSigned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly permitApplicationId: ActionParam.PrimitiveType<'string'>;

    readonly signOffId: ActionParam.PrimitiveType<'string'>;

    readonly signOffTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the witness-signed municipal authority approval and issues the certificate of completion.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeFinalSignOff.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeFinalSignOff.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the witness-signed municipal authority approval and issues the certificate of completion.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authoritySignature
 * @param {ActionParam.PrimitiveType<"string">} [certificateNumber]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isWitnessSigned]
 * @param {ActionParam.PrimitiveType<"string">} permitApplicationId
 * @param {ActionParam.PrimitiveType<"string">} signOffId
 * @param {ActionParam.PrimitiveType<"timestamp">} [signOffTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeFinalSignOff extends ActionDefinition<executeFinalSignOff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeFinalSignOff';
    description: 'Records the witness-signed municipal authority approval and issues the certificate of completion.';
    displayName: 'Execute Final Sign-Off';
    modifiedEntities: {
      FinalSignOffRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: executeFinalSignOff.ParamsDefinition;
    rid: 'ri.action.execute-final-sign-off';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-final-sign-off';

    signatures: executeFinalSignOff.Signatures;
  };
  apiName: 'executeFinalSignOff';
  type: 'action';
  unsanitizedApiName: 'execute-final-sign-off';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeFinalSignOff: executeFinalSignOff = {
  apiName: 'executeFinalSignOff',
  type: 'action',
  unsanitizedApiName: 'execute-final-sign-off',
  osdkMetadata: $osdkMetadata,
};
