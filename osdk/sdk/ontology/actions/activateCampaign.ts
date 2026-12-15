import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateCampaign {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    budgetAmount: {
      displayName: 'BudgetAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    campaignName: {
      displayName: 'CampaignName';
      multiplicity: false;
      nullable: false;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Sets a campaign record to active status, enabling associated print jobs and installations.
   */
  export interface Params {
    readonly budgetAmount: ActionParam.PrimitiveType<'double'>;

    readonly campaignName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets a campaign record to active status, enabling associated print jobs and installations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateCampaign.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateCampaign.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets a campaign record to active status, enabling associated print jobs and installations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} budgetAmount
 * @param {ActionParam.PrimitiveType<"string">} campaignName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateCampaign extends ActionDefinition<activateCampaign.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateCampaign';
    description: 'Sets a campaign record to active status, enabling associated print jobs and installations.';
    displayName: 'Activate Campaign';
    modifiedEntities: {
      CampaignRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: activateCampaign.ParamsDefinition;
    rid: 'ri.action.activate-campaign';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-campaign';

    signatures: activateCampaign.Signatures;
  };
  apiName: 'activateCampaign';
  type: 'action';
  unsanitizedApiName: 'activate-campaign';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateCampaign: activateCampaign = {
  apiName: 'activateCampaign',
  type: 'action',
  unsanitizedApiName: 'activate-campaign',
  osdkMetadata: $osdkMetadata,
};
