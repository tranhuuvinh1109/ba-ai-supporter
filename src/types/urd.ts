export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'SOAP';

export interface RelatedDoc {
  id: string;
  name: string;
  versionOrFigma: string;
  note: string;
}

export interface GlossaryItem {
  id: string;
  term: string;
  definition: string;
}

export interface ActorItem {
  id: string;
  name: string;
  description: string;
  interactionScope: string;
}

export interface SubProcessItem {
  id: string;
  name: string;
  description: string;
}

export interface SubsystemItem {
  id: string;
  name: string;
  urdCode: string;
  subProcesses: SubProcessItem[];
}

export interface InternalApiItem {
  id: string;
  endpoint: string;
  method: HttpMethod;
  description: string;
}

export interface ExternalApiItem {
  id: string;
  name: string;
  method: HttpMethod;
  providingSystem: string;
  description: string;
}

export interface FunctionalStepItem {
  id: string;
  stepNumber: number;
  actor: string;
  action: string;
}

export interface SubFunctionItem {
  id: string;
  name: string;
  objective: string;
  steps: FunctionalStepItem[];
  figmaUrl: string;
  businessRules: string;
  uiFields?: string;
}

export interface ReportItem {
  id: string;
  groupName: string;
  name: string;
  objective: string;
  filters: string;
  processingLogic: string;
  outputs: string;
}

export interface JobItem {
  id: string;
  name: string;
  objective: string;
  businessLogic: string;
  configParams: string;
}

export interface MilestoneItem {
  id: string;
  taskName: string;
  leadUnit: string;
  coordinatingUnit: string;
  expectedTimeline: string;
}

export interface AiDirectives {
  proactiveExceptions: boolean;
  generateFlowDiagrams: boolean;
  strictVnptStandard: boolean;
}

export interface CoverMetadata {
  systemName: string;
  systemCode: string;
  featureName: string;
  featureCode: string;
  version: string;
  unit: string;
  effectiveDate: string;
}

export interface SectionAOverview {
  objective: string;
  scope: string;
  relatedDocs: RelatedDoc[];
  glossary: GlossaryItem[];
}

export interface SectionBSystem {
  currentStatus: string;
  solutionValue: string;
  actors: ActorItem[];
}

export interface SectionCWorkflow {
  overallWorkflow: string;
  subsystems: SubsystemItem[];
}

export interface SectionDFunctional {
  functional: {
    internalApis: InternalApiItem[];
    externalApis: ExternalApiItem[];
    subFunctions: SubFunctionItem[];
  };
  report: {
    enabled: boolean;
    reports: ReportItem[];
  };
  job: {
    enabled: boolean;
    jobs: JobItem[];
  };
}

export interface SectionENfr {
  selectedNfrs: string[];
  customNfr: string;
}

export interface SectionFPlan {
  milestones: MilestoneItem[];
  riskManagement: string;
  aiDirectives: AiDirectives;
}

export interface UrdFormData {
  cover: CoverMetadata;
  sectionA: SectionAOverview;
  sectionB: SectionBSystem;
  sectionC: SectionCWorkflow;
  sectionD: SectionDFunctional;
  sectionE: SectionENfr;
  sectionF: SectionFPlan;
}

export type TocSectionId =
  | 'cover'
  | 'section-a'
  | 'section-b'
  | 'section-c'
  | 'section-d'
  | 'section-e'
  | 'section-f';

export interface TocItem {
  id: string;
  code: string;
  title: string;
  level: 1 | 2 | 3;
  targetId: string;
  sectionKey: keyof UrdFormData | 'cover';
  checkFilled: (data: UrdFormData) => boolean;
}

export interface SectionProgress {
  key: keyof UrdFormData;
  label: string;
  code: string;
  percent: number;
  isComplete: boolean;
}
