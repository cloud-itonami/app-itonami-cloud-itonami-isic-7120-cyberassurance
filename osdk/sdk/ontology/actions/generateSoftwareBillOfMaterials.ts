import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateSoftwareBillOfMaterials {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    componentCount: {
      displayName: 'ComponentCount';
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSigned: {
      displayName: 'IsSigned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sbomFormat: {
      displayName: 'SbomFormat';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceRepository: {
      displayName: 'SourceRepository';
      multiplicity: false;
      nullable: true;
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
   * Produces a signed SBOM artifact from the engagement's component inventory using the specified format.
   */
  export interface Params {
    readonly componentCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSigned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sbomFormat: ActionParam.PrimitiveType<'string'>;

    readonly sourceRepository?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a signed SBOM artifact from the engagement's component inventory using the specified format.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateSoftwareBillOfMaterials.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateSoftwareBillOfMaterials.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a signed SBOM artifact from the engagement's component inventory using the specified format.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} componentCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} generatedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSigned]
 * @param {ActionParam.PrimitiveType<"string">} sbomFormat
 * @param {ActionParam.PrimitiveType<"string">} [sourceRepository]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateSoftwareBillOfMaterials extends ActionDefinition<generateSoftwareBillOfMaterials.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateSoftwareBillOfMaterials';
    description: "Produces a signed SBOM artifact from the engagement's component inventory using the specified format.";
    displayName: 'Generate SBOM';
    modifiedEntities: {
      SoftwareBillOfMaterials: {
        created: true;
        modified: false;
      };
    };
    parameters: generateSoftwareBillOfMaterials.ParamsDefinition;
    rid: 'ri.action.generate-software-bill-of-materials';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-software-bill-of-materials';

    signatures: generateSoftwareBillOfMaterials.Signatures;
  };
  apiName: 'generateSoftwareBillOfMaterials';
  type: 'action';
  unsanitizedApiName: 'generate-software-bill-of-materials';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateSoftwareBillOfMaterials: generateSoftwareBillOfMaterials = {
  apiName: 'generateSoftwareBillOfMaterials',
  type: 'action',
  unsanitizedApiName: 'generate-software-bill-of-materials',
  osdkMetadata: $osdkMetadata,
};
