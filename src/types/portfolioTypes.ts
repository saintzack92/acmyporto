export interface TestAutomationMetric {
  metricIdentifier: string;
  metricCode: string;
  metricLabel: string;
  metricValue: string;
  metricDescription: string;
}

export interface OrchestratedRepositoryInfo {
  repositoryName: string;
  repositoryType: "web" | "mobile";
  domainCoverage: string;
  frameworkStack: string;
  executionEnvironment: string;
  coreResponsibilities: string[];
}

export interface PipelineArchitectureStage {
  stageOrderNumber: number;
  stageName: string;
  stageSummary: string;
  stageExecutionDetail: string;
  associatedPlatform: "Azure DevOps" | "Jenkins" | "Hybrid";
  keyScriptOrTool: string;
}

export interface ProprietaryToolingModule {
  moduleCode: string;
  moduleName: string;
  businessDomain: string;
  technicalCapabilities: string[];
}

export interface FullStackArchitectureFeature {
  featureTitle: string;
  architecturalPattern: string;
  technicalImplementation: string;
  reliabilityBenefit: string;
}

export interface WorkExperienceRecord {
  companyName: string;
  companyWebsite: string;
  jobTitle: string;
  employmentPeriod: string;
  operationalSummary: string;
  keyResponsibilitiesAndAchievements: string[];
  appliedTechnologyStack: string[];
}

export interface SkillItemDetail {
  skillName: string;
  competencyLevel: "Architect" | "Advanced" | "Proficient";
  practicalUseCases: string;
}

export interface SkillDomainCategory {
  domainIdentifier: string;
  domainTitle: string;
  domainDescription: string;
  skillsList: SkillItemDetail[];
}
