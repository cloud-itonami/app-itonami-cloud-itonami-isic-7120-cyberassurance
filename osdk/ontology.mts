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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7120-cyberassurance under ADR-2608130100 and ADR-0093.",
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

export const objAssuranceEngagement = defineObject({
  apiName: "AssuranceEngagement",
  displayName: "Assurance Engagement",
  pluralDisplayName: "Assurance Engagements",
  description: "A scoped cybersecurity assurance engagement covering certification readiness assessment, vulnerability assessment, or SBOM production for a target information system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    engagementCode: str(),
    targetSystemName: str(),
    assessmentScope: str(),
    frameworkCode: str(),
    status: str(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVulnerabilityFinding = defineObject({
  apiName: "VulnerabilityFinding",
  displayName: "Vulnerability Finding",
  pluralDisplayName: "Vulnerability Findings",
  description: "A discrete security vulnerability identified during an assurance engagement, linked to advisory databases and severity classifications.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    advisoryId: str(),
    severityScore: dbl(),
    affectedComponent: str(),
    isRemediated: bool(),
    discoveredAt: ts(),
    remediatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSoftwareBillOfMaterials = defineObject({
  apiName: "SoftwareBillOfMaterials",
  displayName: "Software Bill of Materials",
  pluralDisplayName: "Software Bill of Materialses",
  description: "An SBOM artifact produced during an assurance engagement, cataloguing software components and their provenance for supply-chain integrity verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sbomFormat: str(),
    componentCount: int(),
    generatedAt: ts(),
    isSigned: bool(),
    sourceRepository: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntegrityGovernanceRecord = defineObject({
  apiName: "IntegrityGovernanceRecord",
  displayName: "Integrity Governance Record",
  pluralDisplayName: "Integrity Governance Records",
  description: "An append-only audit ledger entry recording governance decisions, approvals, and integrity checks applied to assurance artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governanceAction: str(),
    actorIdentity: str(),
    rationale: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertificationReadinessAssessment = defineObject({
  apiName: "CertificationReadinessAssessment",
  displayName: "Certification Readiness Assessment",
  pluralDisplayName: "Certification Readiness Assessments",
  description: "An assessment evaluating an organization's readiness to pursue a specific certification, mapping controls to evidence and identifying gaps.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetCertification: str(),
    controlCount: int(),
    gapCount: int(),
    readinessScore: dbl(),
    assessedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssurancePhase = defineObject({
  apiName: "AssurancePhase",
  displayName: "Assurance Phase",
  pluralDisplayName: "Assurance Phases",
  description: "A discrete phase within an assurance engagement lifecycle, tracking progression through planning, evidence collection, analysis, and reporting.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isCurrent: bool(),
    enteredAt: ts(),
    exitedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEngagementContainsFinding = defineLink({
  apiName: "engagementContainsFinding",
  one: {
    object: objAssuranceEngagement,
    metadata: {
      apiName: "findings",
      displayName: "findings",
      pluralDisplayName: "findings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVulnerabilityFinding,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementProducesSbom = defineLink({
  apiName: "engagementProducesSbom",
  one: {
    object: objAssuranceEngagement,
    metadata: {
      apiName: "sboms",
      displayName: "sboms",
      pluralDisplayName: "sboms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSoftwareBillOfMaterials,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementHasPhase = defineLink({
  apiName: "engagementHasPhase",
  one: {
    object: objAssuranceEngagement,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssurancePhase,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFindingGovernedByRecord = defineLink({
  apiName: "findingGovernedByRecord",
  one: {
    object: objVulnerabilityFinding,
    metadata: {
      apiName: "governanceRecords",
      displayName: "governanceRecords",
      pluralDisplayName: "governanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntegrityGovernanceRecord,
    metadata: {
      apiName: "finding",
      displayName: "finding",
      pluralDisplayName: "finding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementIncludesReadiness = defineLink({
  apiName: "engagementIncludesReadiness",
  one: {
    object: objAssuranceEngagement,
    metadata: {
      apiName: "readinessAssessments",
      displayName: "readinessAssessments",
      pluralDisplayName: "readinessAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificationReadinessAssessment,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionOpenAssuranceEngagement = defineCreateObjectAction({
  objectType: objAssuranceEngagement,
  apiName: "open-assurance-engagement",
  displayName: "Open Assurance Engagement",
  description: "Initiates a new cybersecurity assurance engagement with defined scope, framework, and target system.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    engagementCode: reqStr(),
    targetSystemName: reqStr(),
    assessmentScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordVulnerabilityFinding = defineCreateObjectAction({
  objectType: objVulnerabilityFinding,
  apiName: "record-vulnerability-finding",
  displayName: "Record Vulnerability Finding",
  description: "Logs a newly identified vulnerability with advisory reference, severity score, and affected component details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    advisoryId: reqStr(),
    severityScore: reqDbl(),
    affectedComponent: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateSoftwareBillOfMaterials = defineCreateObjectAction({
  objectType: objSoftwareBillOfMaterials,
  apiName: "generate-software-bill-of-materials",
  displayName: "Generate SBOM",
  description: "Produces a signed SBOM artifact from the engagement's component inventory using the specified format.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sbomFormat: reqStr(),
    componentCount: reqInt(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernanceDecision = defineCreateObjectAction({
  objectType: objIntegrityGovernanceRecord,
  apiName: "approve-governance-decision",
  displayName: "Approve Governance Decision",
  description: "Appends an immutable approval record to the audit ledger for a governance action on an assurance artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governanceAction: reqStr(),
    actorIdentity: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteCertificationReadiness = defineCreateObjectAction({
  objectType: objCertificationReadinessAssessment,
  apiName: "complete-certification-readiness",
  displayName: "Complete Readiness Assessment",
  description: "Finalizes a certification readiness assessment by computing the composite readiness score and recording gaps.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetCertification: reqStr(),
    controlCount: reqInt(),
    gapCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceAssurancePhase = defineCreateObjectAction({
  objectType: objAssurancePhase,
  apiName: "advance-assurance-phase",
  displayName: "Advance Assurance Phase",
  description: "Transitions the engagement to the next phase, closing the current phase and opening the subsequent one.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    isCurrent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
