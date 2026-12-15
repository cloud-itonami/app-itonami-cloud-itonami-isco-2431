export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2431" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-243-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.advertisingmarketingpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2431" as const;
export const ONTOLOGY_DISPLAY_NAME = "Advertising & Marketing Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent advertising and marketing practice (ISCO-08 2431) where a print-and-signage robot performs physical proof printing and signage installation under governor-gated ac" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/advertising-marketing-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CampaignRecord": "entityId",
  "PrintJob": "entityId",
  "ComplianceGate": "entityId",
  "SignageInstallation": "entityId",
  "GovernorProfile": "entityId",
  "ActorSession": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-compliance-gate": {
    "objectType": "ComplianceGate",
    "primaryKey": "entityId"
  },
  "dispatch-print-job": {
    "objectType": "PrintJob",
    "primaryKey": "entityId"
  },
  "complete-signage-installation": {
    "objectType": "SignageInstallation",
    "primaryKey": "entityId"
  },
  "revoke-actor-session": {
    "objectType": "ActorSession",
    "primaryKey": "entityId"
  },
  "activate-campaign": {
    "objectType": "CampaignRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
