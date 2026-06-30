export enum Region {
  Asia = "Asia",
  EastAndSouthernAfrica = "East & Southern Africa",
  WestAndCentralAfrica = "West & Central Africa",
  MiddleEastAndEasternEurope = "Middle East & Eastern Europe",
  LatinAmericaAndCaribbean = "Latin America & Caribbean",
}

export enum Country {
  Afghanistan = "Afghanistan",
  Somalia = "Somalia",
  GazaOpt = "Gaza oPt",
  Ethiopia = "Ethiopia",
  Yemen = "Yemen",
  SouthSudan = "South Sudan",
}

export enum UserRole {
  Editor = "Editor",
  Reviewer = "Reviewer",
  Approver = "Approver",
  GeneralObserver = "General Observer",
  ResponseObserver = "Response Observer",
}

export enum ReportStatus {
  Draft = "Draft",
  Submitted = "Submitted",
  Reviewed = "Reviewed",
  Approved = "Approved",
  Published = "Published",
}

export enum HrcStatus {
  Active = "Active",
  PreClosure = "Pre-Closure",
  Closed = "Closed",
}

export interface HRC {
  id: string;
  code: string;
  name: string;
  country: Country;
  region: Region;
  status: HrcStatus;
}

export interface ResponseContext {
  hrcId: string;
  responseUpdate: string;
  internalUpdates: string;
  isComplete: boolean;
  updatedAt: string;
  updatedBy: string;
}

export interface ResponseTargets {
  hrcId: string;
  totalAffected: number;
  affectedChildren: number;
  targetReach: number;
  targetChildrenReach: number;
  fundingTarget: number;
  fundingSecured: number;
  spendToDate: number;
  crisisModifier: number;
  isComplete: boolean;
  updatedAt: string;
  updatedBy: string;
}

export interface SectorUpdates {
  hrcId: string;
  updates: Record<string, string>; // Key is sector name (e.g., Health, Nutrition...)
  isComplete: boolean;
  updatedAt: string;
  updatedBy: string;
}

export interface SupplyChain {
  hrcId: string;
  prePositionedUsed: boolean;
  isComplete: boolean;
  updatedAt: string;
  updatedBy: string;
}

export interface Staffing {
  hrcId: string;
  nationalStaff: number;
  internationalStaff: number;
  trackerUrl: string;
  isComplete: boolean;
  updatedAt: string;
  updatedBy: string;
}

export interface BeneficiaryReachEntry {
  hrcId: string;
  boys: number;
  girls: number;
  men: number;
  women: number;
}

export interface BeneficiaryReachState {
  hrcId: string;
  isOverlap: boolean;
  boys: number; // For non-overlap calculations or overall stats
  girls: number;
  men: number;
  women: number;
  isComplete: boolean;
  updatedAt: string;
  updatedBy: string;
}

export interface ClusterCoordination {
  hrcId: string;
  workingWithLnas: boolean;
  representedOnHct: boolean;
  educationClusterActivated: boolean;
  staffInPlace: boolean;
  coLeadsCluster: boolean;
  staffTimePercentage: number;
  isComplete: boolean;
  updatedAt: string;
  updatedBy: string;
}

export interface SupportingImage {
  id: string;
  hrcId: string;
  name: string;
  dataUrl: string;
  caption: string;
  uploadedBy: string;
  uploadedAt: string;
  hasConsent?: boolean;
}

export interface CountryFocalPoints {
  country: Country;
  deputyLead: string;
  deputyLeadPdq: string;
  operationsLead: string;
  healthLead: string;
  nutritionLead: string;
  washLead: string;
  shelterLead: string;
  educationLead: string;
  isComplete: boolean;
  updatedAt: string;
  updatedBy: string;
}

export interface SubmissionWorkflow {
  hrcId: string;
  status: ReportStatus;
  draftedBy: string;
  draftedDate: string;
  submittedBy: string;
  submittedDate: string;
  reviewedBy: string;
  reviewedDate: string;
  approvedBy: string;
  approvedDate: string;
  comments: string;
}

export interface AuditLogEntry {
  id: string;
  hrcId: string;
  action: string;
  user: string;
  timestamp: string;
  details: string;
}

export interface UserProfile {
  email: string;
  name: string;
  role: UserRole;
  countries: Country[];
}
