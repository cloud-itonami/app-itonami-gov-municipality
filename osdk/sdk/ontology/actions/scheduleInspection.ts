import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    inspectorAssigned: {
      displayName: 'InspectorAssigned';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isPhaseComplete: {
      displayName: 'IsPhaseComplete';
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
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scheduleId: {
      displayName: 'ScheduleId';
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
   * Creates or updates an inspection schedule entry for a construction phase within an approved permit application.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectorAssigned?: ActionParam.PrimitiveType<'string'> | null;

    readonly isPhaseComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly permitApplicationId: ActionParam.PrimitiveType<'string'>;

    readonly scheduledDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scheduleId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates an inspection schedule entry for a construction phase within an approved permit application.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates an inspection schedule entry for a construction phase within an approved permit application.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentPhase
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [inspectorAssigned]
 * @param {ActionParam.PrimitiveType<"boolean">} [isPhaseComplete]
 * @param {ActionParam.PrimitiveType<"string">} permitApplicationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledDate]
 * @param {ActionParam.PrimitiveType<"string">} scheduleId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleInspection extends ActionDefinition<scheduleInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleInspection';
    description: 'Creates or updates an inspection schedule entry for a construction phase within an approved permit application.';
    displayName: 'Schedule Inspection';
    modifiedEntities: {
      InspectionSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleInspection.ParamsDefinition;
    rid: 'ri.action.schedule-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-inspection';

    signatures: scheduleInspection.Signatures;
  };
  apiName: 'scheduleInspection';
  type: 'action';
  unsanitizedApiName: 'schedule-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleInspection: scheduleInspection = {
  apiName: 'scheduleInspection',
  type: 'action',
  unsanitizedApiName: 'schedule-inspection',
  osdkMetadata: $osdkMetadata,
};
