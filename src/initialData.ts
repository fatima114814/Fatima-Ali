import {
  Region,
  Country,
  UserRole,
  ReportStatus,
  HrcStatus,
  HRC,
  ResponseContext,
  ResponseTargets,
  SectorUpdates,
  SupplyChain,
  Staffing,
  BeneficiaryReachState,
  ClusterCoordination,
  CountryFocalPoints,
  SubmissionWorkflow,
  AuditLogEntry,
  UserProfile
} from "./types";

export const DEFAULT_USERS: UserProfile[] = [
  {
    email: "Aakif.Nazeer@savethechildren.org",
    name: "Aakif Nazeer",
    role: UserRole.Editor,
    countries: [Country.Afghanistan, Country.Ethiopia]
  },
  {
    email: "Basira.Afzal@savethechildren.org",
    name: "Basira Afzal",
    role: UserRole.Editor,
    countries: [Country.Afghanistan]
  },
  {
    email: "Hassan.Qaiser@savethechildren.org",
    name: "Muhammad Hassan Qaiser",
    role: UserRole.Reviewer,
    countries: [Country.Afghanistan, Country.Somalia]
  },
  {
    email: "Taimoor.Khankhel@savethechildren.org",
    name: "Taimoor Khankhel",
    role: UserRole.Approver,
    countries: [Country.Afghanistan, Country.GazaOpt]
  },
  {
    email: "Samira.Sayed@savethechildren.org",
    name: "Samira Sayed",
    role: UserRole.Approver,
    countries: [Country.Afghanistan, Country.Ethiopia]
  }
];

export const INITIAL_HRCS: HRC[] = [
  {
    id: "afg-eq-25",
    code: "AFG-EQ1-25",
    name: "Afghanistan - Earthquake Response 2025",
    country: Country.Afghanistan,
    region: Region.Asia,
    status: HrcStatus.Active
  },
  {
    id: "afg-cf-26",
    code: "AFG-CF1-26",
    name: "Afghanistan - AFG PAK Conflict Displacement Response 2026",
    country: Country.Afghanistan,
    region: Region.Asia,
    status: HrcStatus.Active
  },
  {
    id: "som-fl-26",
    code: "SOM-FL1-26",
    name: "Somalia - River Juba Flood Response 2026",
    country: Country.Somalia,
    region: Region.EastAndSouthernAfrica,
    status: HrcStatus.Active
  },
  {
    id: "som-ch-25",
    code: "SOM-CH1-25",
    name: "Somalia - Cholera & AWD Outbreak Response 2025",
    country: Country.Somalia,
    region: Region.EastAndSouthernAfrica,
    status: HrcStatus.PreClosure
  },
  {
    id: "gza-co-24",
    code: "GZA-CO1-24",
    name: "Gaza - oPt Conflict Emergency Response 2024",
    country: Country.GazaOpt,
    region: Region.MiddleEastAndEasternEurope,
    status: HrcStatus.Active
  },
  {
    id: "eth-dr-25",
    code: "ETH-DR1-25",
    name: "Ethiopia - Tigray Drought Relief Response 2025",
    country: Country.Ethiopia,
    region: Region.EastAndSouthernAfrica,
    status: HrcStatus.Active
  }
];

export const INITIAL_CONTEXT: Record<string, ResponseContext> = {
  "afg-eq-25": {
    hrcId: "afg-eq-25",
    responseUpdate: "The earthquake response continues to scale in remote districts of Herat and Badghis provinces. Standard winterized tents have been provided to displacement settlements, but permanent mud-brick dwelling reconstructions remain slow. Primary healthcare support and psychosocial first aid have been set up near key water distribution networks, with high satisfaction rates recorded during joint evaluations.",
    internalUpdates: "The UN Humanitarian Response Fund is reviewing our supplementary budget request of $1.5M for nutrition programs. Security restrictions on local partners have slightly eased in the north, but strict female staff transit protocols remain a daily operational risk. Fleet movements require clearance 24 hours prior.",
    isComplete: true,
    updatedAt: "2026-06-22",
    updatedBy: "Aakif Nazeer"
  },
  "afg-cf-26": {
    hrcId: "afg-cf-26",
    responseUpdate: "Emergency multi-sector assistance is being directed to family displacement sites along the AFG-PAK border crossing points. Mobile health teams are registering up to 250 arrivals daily, displaying symptoms of severe exhaustion and heat-related dehydration. Over 1,500 child-friendly protection kits have been dispatched.",
    internalUpdates: "Close monitoring of active border closures is underway. Coordination with UNICEF regarding nutrition supply stocks is stabilized. There is an immediate funding deficit of $500k to sustain health service tents beyond next month.",
    isComplete: true,
    updatedAt: "2026-06-21",
    updatedBy: "Basira Afzal"
  }
};

export const INITIAL_TARGETS: Record<string, ResponseTargets> = {
  "afg-eq-25": {
    hrcId: "afg-eq-25",
    totalAffected: 125000,
    affectedChildren: 68000,
    targetReach: 45000,
    targetChildrenReach: 24000,
    fundingTarget: 8500000,
    fundingSecured: 5200000,
    spendToDate: 3100000,
    crisisModifier: 500000,
    isComplete: true,
    updatedAt: "2026-06-22",
    updatedBy: "Aakif Nazeer"
  },
  "afg-cf-26": {
    hrcId: "afg-cf-26",
    totalAffected: 95000,
    affectedChildren: 52000,
    targetReach: 30000,
    targetChildrenReach: 18000,
    fundingTarget: 4000000,
    fundingSecured: 1800000,
    spendToDate: 1200000,
    crisisModifier: 0,
    isComplete: false,
    updatedAt: "2026-06-21",
    updatedBy: "Basira Afzal"
  }
};

export const INITIAL_SECTORS: Record<string, SectorUpdates> = {
  "afg-eq-25": {
    hrcId: "afg-eq-25",
    updates: {
      "Health": "Mobile health clinics sustained operations across 14 vulnerable locations, providing 4,800 medical consultations. Main treatments are respiratory infections and maternal prenatal guidance. Distributed 800 family first-aid packages.",
      "Nutrition": "Screened 1,850 under-five children; admitted 78 cases of severe acute malnutrition (SAM) with full Therapeutic Feeding Kits. Provided supplementary feeding sachets to 1,200 pregnant and lactating women.",
      "WASH": "Delivered clean water trucking to 6 displacement sites daily. Displaced water storage bladders (5,000L). Promoted hygiene campaigns targeting 3,200 community members.",
      "Shelter": "Completed primary winter protection support. Standard construction kits were distributed to 320 families to support repair of damaged outer walls before the seasonal rains.",
      "Food Security & Livelihood": "Distributed emergency multi-purpose cash assistance of $120 to 1,400 vulnerable households, facilitating access to local markets.",
      "Child Protection": "Set up 4 temporary Child Safe Areas, engaging over 950 local children in safe recreational play. Directed 22 child protection cases to specialized rehabilitation services.",
      "Education": "Facilitated temporary learning classrooms for 850 boys and girls. Coordinated school-in-a-box distributions and rehabilitated water facilities in 3 local schools.",
      "MEAL": "Conducted regular telephone feedback collection and onsite suggestion boxes. Post-Distribution Monitoring (PDM) shows cash transfers were successfully prioritized for food and warmth."
    },
    isComplete: true,
    updatedAt: "2026-06-22",
    updatedBy: "Aakif Nazeer"
  },
  "afg-cf-26": {
    hrcId: "afg-cf-26",
    updates: {
      "Health": "Deployed 2 new emergency clinic tents near transit hubs. Handled 310 trauma/dehydration reports.",
      "Nutrition": "Distributed 500 emergency supplementary nutrition packs.",
      "WASH": "Installed 8 emergency communal latrines.",
      "Shelter": "Provided basic thermal blankets to 1,200 newly displaced individuals.",
      "Food Security & Livelihood": "N/A",
      "Child Protection": "Registered 15 unaccompanied minors and re-connected them with direct family networks.",
      "Education": "N/A",
      "MEAL": "Setting up localized complaints mechanisms near border points."
    },
    isComplete: false,
    updatedAt: "2026-06-19",
    updatedBy: "Basira Afzal"
  }
};

export const INITIAL_SUPPLY_CHAIN: Record<string, SupplyChain> = {
  "afg-eq-25": {
    hrcId: "afg-eq-25",
    prePositionedUsed: true,
    isComplete: true,
    updatedAt: "2026-06-22",
    updatedBy: "Aakif Nazeer"
  },
  "afg-cf-26": {
    hrcId: "afg-cf-26",
    prePositionedUsed: false,
    isComplete: true,
    updatedAt: "2026-06-21",
    updatedBy: "Basira Afzal"
  }
};

export const INITIAL_STAFFING: Record<string, Staffing> = {
  "afg-eq-25": {
    hrcId: "afg-eq-25",
    nationalStaff: 42,
    internationalStaff: 4,
    trackerUrl: "https://me-tracker.savethechildren.net/hrc/afg-eq1-25",
    isComplete: true,
    updatedAt: "2026-06-22",
    updatedBy: "Aakif Nazeer"
  },
  "afg-cf-26": {
    hrcId: "afg-cf-26",
    nationalStaff: 18,
    internationalStaff: 1,
    trackerUrl: "https://me-tracker.savethechildren.net/hrc/afg-cf1-26",
    isComplete: true,
    updatedAt: "2026-06-21",
    updatedBy: "Basira Afzal"
  }
};

export const INITIAL_BENEFICIARY_REACH: Record<string, BeneficiaryReachState> = {
  "afg-eq-25": {
    hrcId: "afg-eq-25",
    isOverlap: true,
    boys: 12500,
    girls: 11200,
    men: 6800,
    women: 7500,
    isComplete: true,
    updatedAt: "2026-06-22",
    updatedBy: "Aakif Nazeer"
  },
  "afg-cf-26": {
    hrcId: "afg-cf-26",
    isOverlap: false,
    boys: 4500,
    girls: 4200,
    men: 2100,
    women: 2400,
    isComplete: true,
    updatedAt: "2026-06-21",
    updatedBy: "Basira Afzal"
  }
};

export const INITIAL_CLUSTER_COORDINATION: Record<string, ClusterCoordination> = {
  "afg-eq-25": {
    hrcId: "afg-eq-25",
    workingWithLnas: true,
    representedOnHct: true,
    educationClusterActivated: true,
    staffInPlace: true,
    coLeadsCluster: true,
    staffTimePercentage: 60,
    isComplete: true,
    updatedAt: "2026-06-22",
    updatedBy: "Aakif Nazeer"
  },
  "afg-cf-26": {
    hrcId: "afg-cf-26",
    workingWithLnas: true,
    representedOnHct: false,
    educationClusterActivated: true,
    staffInPlace: false,
    coLeadsCluster: false,
    staffTimePercentage: 20,
    isComplete: true,
    updatedAt: "2026-06-21",
    updatedBy: "Basira Afzal"
  }
};

export const INITIAL_FOCAL_POINTS: Record<string, CountryFocalPoints> = {
  [Country.Afghanistan]: {
    country: Country.Afghanistan,
    deputyLead: "Aakif Nazeer (Aakif.Nazeer@savethechildren.org)",
    deputyLeadPdq: "Basira Afzal (Basira.Afzal@savethechildren.org)",
    operationsLead: "Fahim Mayar (Fahim.Mayar@savethechildren.org)",
    healthLead: "Rahimi Nadinga (Rahimi.Nadinga@savethechildren.org)",
    nutritionLead: "Muhammad Hassan Qaiser (Hassan.Qaiser@savethechildren.org)",
    washLead: "Nafisa Rahimi (Nafisa.Rahimi@savethechildren.org)",
    shelterLead: "Taimoor Khankhel (Taimoor.Khankhel@savethechildren.org)",
    educationLead: "Samira Sayed (Samira.Sayed@savethechildren.org)",
    isComplete: true,
    updatedAt: "2026-06-22",
    updatedBy: "Aakif Nazeer"
  },
  [Country.Somalia]: {
    country: Country.Somalia,
    deputyLead: "Ismail Duale",
    deputyLeadPdq: "Amina Gure",
    operationsLead: "Zakarie Warsame",
    healthLead: "Dr. Farhan Yusuf",
    nutritionLead: "Hassan Qaiser",
    washLead: "Khadra Elmi",
    shelterLead: "Mustafe Abdi",
    educationLead: "Sahra Hersi",
    isComplete: true,
    updatedAt: "2026-06-18",
    updatedBy: "System"
  }
};

export const INITIAL_WORKFLOWS: Record<string, SubmissionWorkflow> = {
  "afg-eq-25": {
    hrcId: "afg-eq-25",
    status: ReportStatus.Draft,
    draftedBy: "Aakif Nazeer",
    draftedDate: "2026-06-22",
    submittedBy: "",
    submittedDate: "",
    reviewedBy: "",
    reviewedDate: "",
    approvedBy: "",
    approvedDate: "",
    comments: ""
  },
  "afg-cf-26": {
    hrcId: "afg-cf-26",
    status: ReportStatus.Published,
    draftedBy: "Basira Afzal",
    draftedDate: "2026-06-18",
    submittedBy: "Basira Afzal",
    submittedDate: "2026-06-19",
    reviewedBy: "Muhammad Hassan Qaiser",
    reviewedDate: "2026-06-20",
    approvedBy: "Taimoor Khankhel",
    approvedDate: "2026-06-21",
    comments: "All targets, gender and reach indices check out. High priority output published."
  }
};

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: "log-1",
    hrcId: "afg-eq-25",
    action: "Report Created",
    user: "Aakif Nazeer",
    timestamp: "2026-06-22T08:00:00-07:00",
    details: "Initialized draft report for August 2026 on Afghanistan Earthquake Response."
  },
  {
    id: "log-2",
    hrcId: "afg-cf-26",
    action: "Report Draft Created",
    user: "Basira Afzal",
    timestamp: "2026-06-18T10:30:00-07:00",
    details: "Initialized draft update."
  },
  {
    id: "log-3",
    hrcId: "afg-cf-26",
    action: "Report Submitted",
    user: "Basira Afzal",
    timestamp: "2026-06-19T14:20:00-07:00",
    details: "Submitted report for technical review stage."
  },
  {
    id: "log-4",
    hrcId: "afg-cf-26",
    action: "Report Reviewed & Approved for Publication",
    user: "Muhammad Hassan Qaiser",
    timestamp: "2026-06-20T11:15:00-07:00",
    details: "Reviewed and endorsed. Recommended to final approver."
  },
  {
    id: "log-5",
    hrcId: "afg-cf-26",
    action: "Report Published",
    user: "Taimoor Khankhel",
    timestamp: "2026-06-21T16:45:00-07:00",
    details: "Approved and published report to global database. Available for factsheet export."
  }
];

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export const YEARS = ["2026", "2025", "2024"];
