import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeActorSession {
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
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    proposedActionCount: {
      displayName: 'ProposedActionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    revokedAt: {
      displayName: 'RevokedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sessionToken: {
      displayName: 'SessionToken';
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
   * Revokes an active actor session, preventing further action proposals.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRevoked: ActionParam.PrimitiveType<'boolean'>;

    readonly proposedActionCount: ActionParam.PrimitiveType<'integer'>;

    readonly revokedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sessionToken: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revokes an active actor session, preventing further action proposals.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeActorSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeActorSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revokes an active actor session, preventing further action proposals.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isRevoked
 * @param {ActionParam.PrimitiveType<"integer">} proposedActionCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [revokedAt]
 * @param {ActionParam.PrimitiveType<"string">} sessionToken
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeActorSession extends ActionDefinition<revokeActorSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeActorSession';
    description: 'Revokes an active actor session, preventing further action proposals.';
    displayName: 'Revoke Actor Session';
    modifiedEntities: {
      ActorSession: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeActorSession.ParamsDefinition;
    rid: 'ri.action.revoke-actor-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-actor-session';

    signatures: revokeActorSession.Signatures;
  };
  apiName: 'revokeActorSession';
  type: 'action';
  unsanitizedApiName: 'revoke-actor-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeActorSession: revokeActorSession = {
  apiName: 'revokeActorSession',
  type: 'action',
  unsanitizedApiName: 'revoke-actor-session',
  osdkMetadata: $osdkMetadata,
};
