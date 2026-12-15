export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7120-cyberassurance" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-712-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cyberassuranceisic7120" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7120Cybera" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cybersecurity Assurance Integrity Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 7120 cybersecurity assurance operations covering certification readiness, vulnerability assessment, SBOM production, and integrity governance over LLM-assisted assurance workfl" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cyberassurance-isic-7120-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AssuranceEngagement": "entityId",
  "VulnerabilityFinding": "entityId",
  "SoftwareBillOfMaterials": "entityId",
  "IntegrityGovernanceRecord": "entityId",
  "CertificationReadinessAssessment": "entityId",
  "AssurancePhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "open-assurance-engagement": {
    "objectType": "AssuranceEngagement",
    "primaryKey": "entityId"
  },
  "record-vulnerability-finding": {
    "objectType": "VulnerabilityFinding",
    "primaryKey": "entityId"
  },
  "generate-software-bill-of-materials": {
    "objectType": "SoftwareBillOfMaterials",
    "primaryKey": "entityId"
  },
  "approve-governance-decision": {
    "objectType": "IntegrityGovernanceRecord",
    "primaryKey": "entityId"
  },
  "complete-certification-readiness": {
    "objectType": "CertificationReadinessAssessment",
    "primaryKey": "entityId"
  },
  "advance-assurance-phase": {
    "objectType": "AssurancePhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
