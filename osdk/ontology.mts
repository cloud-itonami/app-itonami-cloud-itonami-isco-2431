import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objCampaignRecord = defineObject({
  apiName: "CampaignRecord",
  displayName: "Campaign Record",
  pluralDisplayName: "Campaign Records",
  description: "A marketing campaign owned by the practice, tracking objectives, budget, and compliance status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignName: str(),
    budgetAmount: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrintJob = defineObject({
  apiName: "PrintJob",
  displayName: "Print Job",
  pluralDisplayName: "Print Jobs",
  description: "A physical proof printing or signage production job executed by the print-and-signage robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobType: str(),
    materialSpec: str(),
    robotStatus: str(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGate = defineObject({
  apiName: "ComplianceGate",
  displayName: "Compliance Gate",
  pluralDisplayName: "Compliance Gates",
  description: "A governor-gated approval checkpoint that must be passed before an action or publication proceeds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateLevel: str(),
    isApproved: bool(),
    reviewerId: str(),
    approvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSignageInstallation = defineObject({
  apiName: "SignageInstallation",
  displayName: "Signage Installation",
  pluralDisplayName: "Signage Installations",
  description: "A physical signage installation task performed by the robot at a target location.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteAddress: str(),
    installationType: str(),
    isCompleted: bool(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorProfile = defineObject({
  apiName: "GovernorProfile",
  displayName: "Governor Profile",
  pluralDisplayName: "Governor Profiles",
  description: "The Advertising Marketing Governor profile that gates actions and enforces policy boundaries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileId: str(),
    policyVersion: str(),
    isEnforcing: bool(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorSession = defineObject({
  apiName: "ActorSession",
  displayName: "Actor Session",
  pluralDisplayName: "Actor Sessions",
  description: "A session of the actor that proposes actions on behalf of the practice under governor oversight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionToken: str(),
    proposedActionCount: int(),
    isRevoked: bool(),
    revokedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCampaignHasPrintJob = defineLink({
  apiName: "campaignHasPrintJob",
  one: {
    object: objCampaignRecord,
    metadata: {
      apiName: "printJobs",
      displayName: "printJobs",
      pluralDisplayName: "printJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrintJob,
    metadata: {
      apiName: "parentCampaign",
      displayName: "parentCampaign",
      pluralDisplayName: "parentCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPrintJobRequiresGate = defineLink({
  apiName: "printJobRequiresGate",
  one: {
    object: objPrintJob,
    metadata: {
      apiName: "requiredGates",
      displayName: "requiredGates",
      pluralDisplayName: "requiredGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGate,
    metadata: {
      apiName: "gatingJob",
      displayName: "gatingJob",
      pluralDisplayName: "gatingJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignHasInstallation = defineLink({
  apiName: "campaignHasInstallation",
  one: {
    object: objCampaignRecord,
    metadata: {
      apiName: "installations",
      displayName: "installations",
      pluralDisplayName: "installations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSignageInstallation,
    metadata: {
      apiName: "parentCampaign",
      displayName: "parentCampaign",
      pluralDisplayName: "parentCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorOverseesActor = defineLink({
  apiName: "governorOverseesActor",
  one: {
    object: objGovernorProfile,
    metadata: {
      apiName: "overseenSessions",
      displayName: "overseenSessions",
      pluralDisplayName: "overseenSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorSession,
    metadata: {
      apiName: "overseeingGovernor",
      displayName: "overseeingGovernor",
      pluralDisplayName: "overseeingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorSessionProposedJob = defineLink({
  apiName: "actorSessionProposedJob",
  one: {
    object: objActorSession,
    metadata: {
      apiName: "proposedJobs",
      displayName: "proposedJobs",
      pluralDisplayName: "proposedJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrintJob,
    metadata: {
      apiName: "proposingSession",
      displayName: "proposingSession",
      pluralDisplayName: "proposingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveComplianceGate = defineCreateObjectAction({
  objectType: objComplianceGate,
  apiName: "approve-compliance-gate",
  displayName: "Approve Compliance Gate",
  description: "Marks a compliance gate as approved by the governor, allowing downstream actions to proceed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateLevel: reqStr(),
    isApproved: reqBool(),
    reviewerId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchPrintJob = defineCreateObjectAction({
  objectType: objPrintJob,
  apiName: "dispatch-print-job",
  displayName: "Dispatch Print Job",
  description: "Sends a print job to the print-and-signage robot for physical execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobType: reqStr(),
    materialSpec: reqStr(),
    robotStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteSignageInstallation = defineCreateObjectAction({
  objectType: objSignageInstallation,
  apiName: "complete-signage-installation",
  displayName: "Complete Signage Installation",
  description: "Records the completion of a physical signage installation performed by the robot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteAddress: reqStr(),
    installationType: reqStr(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeActorSession = defineCreateObjectAction({
  objectType: objActorSession,
  apiName: "revoke-actor-session",
  displayName: "Revoke Actor Session",
  description: "Revokes an active actor session, preventing further action proposals.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionToken: reqStr(),
    proposedActionCount: reqInt(),
    isRevoked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateCampaign = defineCreateObjectAction({
  objectType: objCampaignRecord,
  apiName: "activate-campaign",
  displayName: "Activate Campaign",
  description: "Sets a campaign record to active status, enabling associated print jobs and installations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignName: reqStr(),
    budgetAmount: reqDbl(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
