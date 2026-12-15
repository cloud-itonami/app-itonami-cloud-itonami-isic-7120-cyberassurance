import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeCertificationReadiness {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessedAt: {
      displayName: 'AssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    controlCount: {
      displayName: 'ControlCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    gapCount: {
      displayName: 'GapCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    readinessScore: {
      displayName: 'ReadinessScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    targetCertification: {
      displayName: 'TargetCertification';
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
   * Finalizes a certification readiness assessment by computing the composite readiness score and recording gaps.
   */
  export interface Params {
    readonly assessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly controlCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gapCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly readinessScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly targetCertification: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes a certification readiness assessment by computing the composite readiness score and recording gaps.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeCertificationReadiness.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeCertificationReadiness.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes a certification readiness assessment by computing the composite readiness score and recording gaps.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessedAt]
 * @param {ActionParam.PrimitiveType<"integer">} controlCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} gapCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [readinessScore]
 * @param {ActionParam.PrimitiveType<"string">} targetCertification
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeCertificationReadiness extends ActionDefinition<completeCertificationReadiness.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeCertificationReadiness';
    description: 'Finalizes a certification readiness assessment by computing the composite readiness score and recording gaps.';
    displayName: 'Complete Readiness Assessment';
    modifiedEntities: {
      CertificationReadinessAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: completeCertificationReadiness.ParamsDefinition;
    rid: 'ri.action.complete-certification-readiness';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-certification-readiness';

    signatures: completeCertificationReadiness.Signatures;
  };
  apiName: 'completeCertificationReadiness';
  type: 'action';
  unsanitizedApiName: 'complete-certification-readiness';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeCertificationReadiness: completeCertificationReadiness = {
  apiName: 'completeCertificationReadiness',
  type: 'action',
  unsanitizedApiName: 'complete-certification-readiness',
  osdkMetadata: $osdkMetadata,
};
