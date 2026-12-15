import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VulnerabilityFinding } from './VulnerabilityFinding.js';
import type { SoftwareBillOfMaterials } from './SoftwareBillOfMaterials.js';
import type { AssurancePhase } from './AssurancePhase.js';
import type { CertificationReadinessAssessment } from './CertificationReadinessAssessment.js';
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

export namespace AssuranceEngagement {
  export type PropertyKeys =
    | 'assessmentScope'
    | 'createdAt'
    | 'egressPermitted'
    | 'engagementCode'
    | 'entityId'
    | 'executionMode'
    | 'frameworkCode'
    | 'governanceStatus'
    | 'startedAt'
    | 'status'
    | 'targetSystemName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly findings: VulnerabilityFinding.ObjectSet;
    readonly phases: AssurancePhase.ObjectSet;
    readonly readinessAssessments: CertificationReadinessAssessment.ObjectSet;
    readonly sboms: SoftwareBillOfMaterials.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessmentScope'
     */
    readonly assessmentScope: $PropType['string'] | undefined;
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
     *   display name: 'EngagementCode'
     */
    readonly engagementCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FrameworkCode'
     */
    readonly frameworkCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StartedAt'
     */
    readonly startedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetSystemName'
     */
    readonly targetSystemName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AssuranceEngagement, AssuranceEngagement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AssuranceEngagement.Props = keyof AssuranceEngagement.Props,
  > = $Osdk.Instance<AssuranceEngagement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AssuranceEngagement.Props = keyof AssuranceEngagement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AssuranceEngagement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AssuranceEngagement';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AssuranceEngagement.ObjectSet;
    props: AssuranceEngagement.Props;
    linksType: AssuranceEngagement.Links;
    strictProps: AssuranceEngagement.StrictProps;
    requiredProps: 'entityId';
    apiName: 'AssuranceEngagement';
    description: 'A scoped cybersecurity assurance engagement covering certification readiness assessment, vulnerability assessment, or SBOM production for a target information system.';
    displayName: 'Assurance Engagement';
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
      findings: $ObjectMetadata.Link<VulnerabilityFinding, true>;
      phases: $ObjectMetadata.Link<AssurancePhase, true>;
      readinessAssessments: $ObjectMetadata.Link<CertificationReadinessAssessment, true>;
      sboms: $ObjectMetadata.Link<SoftwareBillOfMaterials, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessmentScope'
       */
      assessmentScope: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EngagementCode'
       */
      engagementCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FrameworkCode'
       */
      frameworkCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StartedAt'
       */
      startedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetSystemName'
       */
      targetSystemName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AssuranceEngagement';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const AssuranceEngagement = {
  type: 'object',
  apiName: 'AssuranceEngagement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AssuranceEngagement',
  },
} satisfies AssuranceEngagement & { internalDoNotUseMetadata: { rid: string } } as AssuranceEngagement;
