import {
  TestAutomationMetric,
  OrchestratedRepositoryInfo,
  PipelineArchitectureStage,
  ProprietaryToolingModule,
  FullStackArchitectureFeature,
  WorkExperienceRecord,
  SkillDomainCategory,
} from "../types/portfolioTypes";

export const candidateProfileData = {
  fullName: "Abdullah Chaniago",
  professionalTitle: "Senior QA & Test Automation Architect // Full-Stack Systems Engineer",
  systemRevision: "PUBLIC-PORTFOLIO",
  geographicLocation: "Indonesia · Remote",
  publicContactEmail: "abdullah.chaniago92@gmail.com",
  professionalBioSummary:
    "Test automation architect with 7+ years building quality infrastructure and distributed CI/CD execution for enterprise web and mobile platforms. Architected dynamic, capacity-aware parallel test execution engines across 8 mobile applications and 1 central web portal, reducing regression duration by up to 90%. Full-stack engineer designing high-concurrency educational systems with NestJS and Next.js, specializing in transactional integrity and hardware integration.",
};

export const corePerformanceMetricsList: TestAutomationMetric[] = [
  {
    metricIdentifier: "experience-duration",
    metricCode: "EXP-01",
    metricLabel: "Production Track Record",
    metricValue: "7+ YRS",
    metricDescription: "Continuous delivery of enterprise test architecture across distributed web portals, mobile apps, and microservices.",
  },
  {
    metricIdentifier: "regression-time-reduction",
    metricCode: "OPT-02",
    metricLabel: "Regression Duration Delta",
    metricValue: "90%",
    metricDescription: "Compression of multi-day regression suites into minutes via runtime capacity-aware parallel lane distribution.",
  },
  {
    metricIdentifier: "orchestrated-repositories",
    metricCode: "FLT-03",
    metricLabel: "Multi-Repo Pipeline Fleet",
    metricValue: "09 REPOS",
    metricDescription: "Unified orchestration covering 8 Android mobile repositories and 1 enterprise web portal repository.",
  },
  {
    metricIdentifier: "active-users-scale",
    metricCode: "SCL-04",
    metricLabel: "Target User Footprint",
    metricValue: "200K+ USERS",
    metricDescription: "Architected deterministic automated gates and k6 stress tests protecting national automotive ERP workloads.",
  },
  {
    metricIdentifier: "automated-test-cases",
    metricCode: "INV-05",
    metricLabel: "Automated Suite Inventory",
    metricValue: "2,000+ CASES",
    metricDescription: "Deterministic Page Object Model (POM) suites executing UI, business flows, transactions, and REST APIs.",
  },
  {
    metricIdentifier: "performance-bottlenecks",
    metricCode: "PRF-06",
    metricLabel: "Stress Deadlocks Solved",
    metricValue: "50+ RESOLVED",
    metricDescription: "Diagnosed and resolved critical database deadlocks, connection leaks, and API latency spikes via k6.",
  },
];

export const orchestratedRepositoriesList: OrchestratedRepositoryInfo[] = [
  {
    repositoryName: "Enterprise Web Portal Automation",
    repositoryType: "web",
    domainCoverage: "Core Dealership Management & Central Web Portal",
    frameworkStack: "Playwright, Node.js, Custom Batch Orchestrator",
    executionEnvironment: "Selenium Grid Cluster / Remote Browser-Server WebSocket",
    coreResponsibilities: [
      "Coordinates browser and mobile test orchestration with a capacity-aware lane scheduler.",
      "Implements modular Page Object Model (POM) architecture across more than 20 business workflows.",
      "Routes browser sessions to isolated execution agents without exposing internal infrastructure details.",
      "Separates test accounts, environment configuration, and reporting for repeatable CI execution.",
    ],
  },
  {
    repositoryName: "Mobile Sales Automation",
    repositoryType: "mobile",
    domainCoverage: "Vehicle Quotation & Sales Ordering",
    frameworkStack: "WebdriverIO, Appium, Android SDK",
    executionEnvironment: "Appium Device Farm (Physical Android Handsets)",
    coreResponsibilities: [
      "Automates vehicle quotation, discount workflows, and customer-order scenarios using mobile POM screens.",
      "Stages application builds for isolated mobile execution waves.",
      "Simulates offline synchronization and complex field-operations workflows.",
    ],
  },
  {
    repositoryName: "Mobile Warehouse Automation",
    repositoryType: "mobile",
    domainCoverage: "Parts Inventory, Bin Location Staging & Stock Opname",
    frameworkStack: "WebdriverIO, Appium, Android SDK",
    executionEnvironment: "Appium Device Farm",
    coreResponsibilities: [
      "Automates goods-receipt, barcode-scanning, and inventory workflows.",
      "Validates synchronization between mobile workflows and enterprise back-end services.",
    ],
  },
  {
    repositoryName: "Mobile Workshop Automation",
    repositoryType: "mobile",
    domainCoverage: "Service Workshop Execution & Work Orders",
    frameworkStack: "WebdriverIO, Appium, Android SDK",
    executionEnvironment: "Appium Device Farm",
    coreResponsibilities: [
      "Simulates technician checklists and work-order state transitions.",
      "Tests billable labor tracking and service workflow reliability.",
    ],
  },
  {
    repositoryName: "Mobile Delivery Automation",
    repositoryType: "mobile",
    domainCoverage: "Vehicle Handover & Digital Certificate of Delivery",
    frameworkStack: "WebdriverIO, Appium, Android SDK",
    executionEnvironment: "Appium Device Farm",
    coreResponsibilities: [
      "Tests digital handover verification and vehicle-delivery workflows.",
      "Validates final release gates and customer handover records.",
    ],
  },
  {
    repositoryName: "Mobile Parts Automation",
    repositoryType: "mobile",
    domainCoverage: "Spare Parts Requests & Fulfillment",
    frameworkStack: "WebdriverIO, Appium, Android SDK",
    executionEnvironment: "Appium Device Farm",
    coreResponsibilities: [
      "Automates parts allocation against open service orders with inventory validation.",
      "Tests back-order generation, substitutions, and pricing verification.",
    ],
  },
  {
    repositoryName: "Mobile Inspection Automation",
    repositoryType: "mobile",
    domainCoverage: "Pre-Delivery Inspection & Defect Audit Checks",
    frameworkStack: "WebdriverIO, Appium, Android SDK",
    executionEnvironment: "Appium Device Farm",
    coreResponsibilities: [
      "Validates multi-point inspection workflows and defect-evidence uploads.",
      "Tests approval escalations before final distribution.",
    ],
  },
  {
    repositoryName: "Mobile Kiosk Automation",
    repositoryType: "mobile",
    domainCoverage: "Dealership Customer Self-Service & Queueing",
    frameworkStack: "WebdriverIO, Appium, Android SDK",
    executionEnvironment: "Appium Device Farm",
    coreResponsibilities: [
      "Tests self-service check-in and queue-management flows.",
      "Validates queue ticketing and service-display integrations.",
    ],
  },
  {
    repositoryName: "Mobile Business Operations Automation",
    repositoryType: "mobile",
    domainCoverage: "Branch Operational Metrics & Executive Approvals",
    frameworkStack: "WebdriverIO, Appium, Android SDK",
    executionEnvironment: "Appium Device Farm",
    coreResponsibilities: [
      "Automates executive approval workflows for special pricing structures.",
      "Validates operational KPIs, revenue summaries, and multi-branch rollups.",
    ],
  },
];

export const pipelineStagesList: PipelineArchitectureStage[] = [
  {
    stageOrderNumber: 1,
    stageName: "Dynamic Capacity Discovery",
    stageSummary: "Discovers available browser and mobile execution capacity before a test run.",
    stageExecutionDetail:
      "Measures available execution capacity and dynamically assigns mobile and web test lanes without exposing internal service addresses.",
    associatedPlatform: "Hybrid",
    keyScriptOrTool: "Capacity-aware lane scheduler",
  },
  {
    stageOrderNumber: 2,
    stageName: "Shallow Staging & Binary Stripping",
    stageSummary: "Uses shallow checkouts and temporary staging to reduce build-agent overhead.",
    stageExecutionDetail:
      "Uses depth-limited source retrieval and removes temporary build artifacts after staging to keep CI agents efficient.",
    associatedPlatform: "Hybrid",
    keyScriptOrTool: "git clone --depth 1 && rm -rf .git",
  },
  {
    stageOrderNumber: 3,
    stageName: "Lane Partitioning & Symlink Caching",
    stageSummary: "Partitions isolated execution lanes and reuses dependencies to reduce setup time.",
    stageExecutionDetail:
      "Generates parallel workspace directories, assigns web and mobile suites appropriately, and shares immutable dependencies across lanes.",
    associatedPlatform: "Azure DevOps",
    keyScriptOrTool: "Parallel workspace and dependency caching",
  },
  {
    stageOrderNumber: 4,
    stageName: "Environment Isolation",
    stageSummary: "Creates isolated runtime configuration for each test lane.",
    stageExecutionDetail:
      "Injects configuration through protected CI variables and assigns independent test data contexts so concurrent executions remain isolated.",
    associatedPlatform: "Hybrid",
    keyScriptOrTool: "Protected CI variables and isolated test data",
  },
  {
    stageOrderNumber: 5,
    stageName: "Parallel Batch Farm Execution",
    stageSummary: "Executes browser and mobile suites across parallel workers.",
    stageExecutionDetail:
      "Coordinates parallel test waves across browser sessions and mobile nodes while keeping execution infrastructure behind the CI boundary.",
    associatedPlatform: "Hybrid",
    keyScriptOrTool: "Parallel browser and mobile test execution",
  },
  {
    stageOrderNumber: 6,
    stageName: "Telemetry Aggregation & ADB Reset",
    stageSummary: "Aggregates test telemetry and restores clean execution state after each run.",
    stageExecutionDetail:
      "Publishes test reports and resets execution devices after completion so the next build starts from a known state.",
    associatedPlatform: "Hybrid",
    keyScriptOrTool: "Report publishing and device-state reset",
  },
];

export const proprietaryToolingModulesList: ProprietaryToolingModule[] = [
  {
    moduleCode: "ORDER",
    moduleName: "Order Data Generator",
    businessDomain: "Automotive Sales & Quotation",
    technicalCapabilities: [
      "Generates consistent synthetic order records, product selections, and pricing scenarios.",
      "Supports discount and payment validation without using real customer data.",
      "Produces deterministic payloads for UI and API automation.",
    ],
  },
  {
    moduleCode: "WORKSHOP",
    moduleName: "Service Workflow Generator",
    businessDomain: "Aftersales Workshop & Work Orders",
    technicalCapabilities: [
      "Generates service work orders, diagnostic checklists, and technician assignments.",
      "Stages synthetic mileage, service history, and billable-work scenarios.",
    ],
  },
  {
    moduleCode: "PARTS",
    moduleName: "Parts Request Generator",
    businessDomain: "Spare Parts Management & Supply Chain",
    technicalCapabilities: [
      "Matches synthetic repair-part requests against catalog scenarios.",
      "Stages stock, substitution, and back-order test conditions.",
    ],
  },
  {
    moduleCode: "FINANCE",
    moduleName: "Finance Test Data Generator",
    businessDomain: "Treasury, Cashiers & Reconciliation",
    technicalCapabilities: [
      "Creates synthetic payment and ledger scenarios for automated verification.",
      "Supports audit-trail and reconciliation testing without exposing financial records.",
    ],
  },
  {
    moduleCode: "DELIVERY",
    moduleName: "Delivery Workflow Generator",
    businessDomain: "Logistics & Customer Handover",
    technicalCapabilities: [
      "Synthesizes delivery documentation and handover verification scenarios.",
      "Prepares safe mock approval and release conditions for end-to-end tests.",
    ],
  },
  {
    moduleCode: "AUTH",
    moduleName: "Test Environment Session Manager",
    businessDomain: "Security & Test Environment Isolation",
    technicalCapabilities: [
      "Maintains isolated test sessions and protected environment configuration.",
      "Supports repeatable credential and session setup without publishing implementation details.",
    ],
  },
];

export const fullStackFeaturesList: FullStackArchitectureFeature[] = [
  {
    featureTitle: "Pessimistic Locking on Canteen Balances",
    architecturalPattern: "Pessimistic Write Locking (pessimistic_write) & Atomic Transactions",
    technicalImplementation:
      "Transactional service operations in NestJS and TypeORM use database-level write locking to protect shared records during concurrent requests.",
    reliabilityBenefit:
      "Prevents race conditions, duplicate mutations, and inconsistent balances during peak concurrent activity.",
  },
  {
    featureTitle: "Hardware Barcode/QR Scanner Buffer Interceptor",
    architecturalPattern: "Global Window Keydown Buffer Listener with Auto-Focus Recovery",
    technicalImplementation:
      "A Next.js terminal captures scanner input through a focused browser event buffer and recovers gracefully when the active field changes.",
    reliabilityBenefit:
      "Ensures fast, reliable scanning workflows even when operators change focus during a transaction.",
  },
  {
    featureTitle: "High-Contrast Transaction Verification",
    architecturalPattern: "Immediate visual confirmation after a scan or lookup",
    technicalImplementation:
      "The Next.js interface presents the relevant verification summary in a clear, high-contrast view immediately after a successful scan.",
    reliabilityBenefit:
      "Reduces mistaken identity and unauthorized workflow completion without exposing real user records.",
  },
  {
    featureTitle: "Immutable Audit Ledger & Reconciliation",
    architecturalPattern: "Append-only ledger with drift detection",
    technicalImplementation:
      "Each balance mutation records the transaction type, previous value, change, and resulting value in an append-only ledger with a reconciliation endpoint.",
    reliabilityBenefit:
      "Provides traceability and early detection of financial discrepancies without publishing schema or endpoint names.",
  },
  {
    featureTitle: "Relational Schema with Unique Constraint Soft-Deletes",
    architecturalPattern: "Normalized relational schema with indexed soft deletes",
    technicalImplementation:
      "Designed a normalized relational schema with composite indexes for high-frequency queries and safe reactivation of archived records.",
    reliabilityBenefit:
      "Improves query consistency and avoids duplicate-key conflicts when records are archived and later restored.",
  },
  {
    featureTitle: "Operational Role-Based Access Control (RBAC)",
    architecturalPattern: "Granular role and scope partitioning",
    technicalImplementation:
      "Implemented JWT-protected role guards that separate administrative workflows from operational interfaces and limit each role to its permitted scope.",
    reliabilityBenefit:
      "Reduces privilege leakage and keeps administrative configuration separate from day-to-day operations.",
  },
];

export const workExperienceRecordsList: WorkExperienceRecord[] = [
  {
    companyName: "PT Astra International Tbk",
    companyWebsite: "https://www.astra.co.id",
    jobTitle: "Senior Quality Assurance (Automation, CI/CD & Performance)",
    employmentPeriod: "May 2021 – Present",
    operationalSummary:
      "Senior QA and test architect owning quality infrastructure, CI/CD pipelines, and performance testing for an enterprise automotive dealership platform serving users nationwide.",
    keyResponsibilitiesAndAchievements: [
      "Architected dynamic multi-repository CI/CD orchestration in Azure DevOps Server and Jenkins, coordinating parallel testing across mobile applications and an enterprise web portal.",
      "Structured enterprise Page Object Model (POM) frameworks in Playwright and WebdriverIO across more than 20 functional workflows, separating UI selectors from test execution logic.",
      "Designed and implemented capacity-aware dynamic lane allocation, cutting enterprise regression execution time by up to 90%.",
      "Engineered centralized QA telemetry integrating Playwright, WebdriverIO, Appium, and k6 with reporting, time-series metrics, dashboards, and defect tracking.",
      "Built a Python desktop automation suite for rapid synthetic test-data generation across complex enterprise workflows.",
      "Led high-concurrency API performance engineering using k6, simulating thousands of concurrent requests to identify and remediate more than 50 critical database and API bottlenecks.",
      "Mentored automation engineers, established coding standards, and maintained 2,000+ stable automated test cases across multi-platform delivery cycles.",
    ],
    appliedTechnologyStack: [
      "Azure DevOps Server",
      "Jenkins",
      "Playwright (Page Object Model)",
      "WebdriverIO",
      "Appium",
      "Selenium Grid",
      "Appium Device Farm",
      "k6",
      "Python / Tkinter",
      "ReportPortal",
      "TimescaleDB",
      "Grafana",
      "JavaScript / TypeScript",
      "SQL / MySQL",
    ],
  },
  {
    companyName: "Garudafood Group",
    companyWebsite: "https://www.garudafood.com",
    jobTitle: "Quality Assurance Officer (Web, Mobile & API Automation)",
    employmentPeriod: "November 2018 – May 2021",
    operationalSummary:
      "Directed end-to-end quality assurance and automation frameworks for large-scale enterprise supply chain, FMCG sales distribution, and customer relationship platforms supporting 200,000+ active users.",
    keyResponsibilitiesAndAchievements: [
      "Constructed modular UI automation frameworks with Page Object Model (POM) from scratch using Selenium WebDriver and Appium across web and mobile platforms, boosting test coverage by 30%.",
      "Directed end-to-end manual and automated regression scenarios for enterprise CMS, distribution portals, and mobile field sales apps, achieving zero critical production bugs.",
      "Designed comprehensive mobile and web UI test plans, executing functional and integration suites validating REST API interactions to reach 90% scenario coverage.",
      "Collaborated closely with cross-functional engineering and product teams to integrate automated sanity gates into release delivery cycles.",
    ],
    appliedTechnologyStack: [
      "Selenium WebDriver (POM)",
      "Appium",
      "Java",
      "JavaScript",
      "Postman",
      "Newman",
      "REST API",
      "Git",
      "Jira",
      "MySQL",
    ],
  },
];

export const skillDomainCategoriesList: SkillDomainCategory[] = [
  {
    domainIdentifier: "cicd-testops",
    domainTitle: "CI/CD & TestOps Infrastructure",
    domainDescription: "Scalable enterprise pipeline orchestration, distributed testing farms, and automated execution lanes.",
    skillsList: [
      {
        skillName: "Azure DevOps Server (2020 & 2022.1)",
        competencyLevel: "Architect",
        practicalUseCases: "Multi-repo checkout, custom YAML pipelines, dynamic variable hydration, artifact publishing.",
      },
      {
        skillName: "Jenkins Declarative & Scripted Pipelines",
        competencyLevel: "Architect",
        practicalUseCases: "Multi-stage batch execution, Groovy scripting, parallel lane management, agent isolation.",
      },
      {
        skillName: "Dynamic Lane-Based Parallelization",
        competencyLevel: "Architect",
        practicalUseCases: "Automated lane sizing based on real-time hardware capacity, symlinked dependency sharing.",
      },
      {
        skillName: "Appium Device Farm & Selenium Grid",
        competencyLevel: "Architect",
        practicalUseCases: "Managing physical mobile device clusters, browser WebSocket routing, ADB hardware lifecycle.",
      },
      {
        skillName: "Bash & Windows PowerShell Automation",
        competencyLevel: "Advanced",
        practicalUseCases: "Agent environment configuration, process control, headless device commands, CLI scripting.",
      },
    ],
  },
  {
    domainIdentifier: "test-automation",
    domainTitle: "Test Automation & Performance",
    domainDescription: "End-to-end browser, mobile application, and high-concurrency API performance engineering.",
    skillsList: [
      {
        skillName: "Playwright (Page Object Model)",
        competencyLevel: "Architect",
        practicalUseCases: "Modular Page Object Model (POM) pattern, remote WebSocket browser routing, parallel execution, trace analysis.",
      },
      {
        skillName: "WebdriverIO & Appium (Mobile POM)",
        competencyLevel: "Architect",
        practicalUseCases: "Screen-object architecture across Android apps, custom gestures, APK staging, device state resets.",
      },
      {
        skillName: "k6 Load & Stress Engineering",
        competencyLevel: "Advanced",
        practicalUseCases: "Simulating thousands of virtual users, threshold validation, identifying database deadlocks.",
      },
      {
        skillName: "Selenium WebDriver (Enterprise POM)",
        competencyLevel: "Advanced",
        practicalUseCases: "Enterprise legacy browser automation, Page Object Model design, cross-browser compatibility.",
      },
      {
        skillName: "Postman & Newman",
        competencyLevel: "Advanced",
        practicalUseCases: "Automated API contract testing, data-driven test suites, CI/CD integration.",
      },
    ],
  },
  {
    domainIdentifier: "observability",
    domainTitle: "Observability & Defect Telemetry",
    domainDescription: "Real-time analytics, time-series metrics, defect tracking, and release quality intelligence.",
    skillsList: [
      {
        skillName: "ReportPortal (AI-Powered Test Analytics)",
        competencyLevel: "Architect",
        practicalUseCases: "Centralized execution reporting, auto-classification of test failures, historical defect trends.",
      },
      {
        skillName: "TimescaleDB & Grafana",
        competencyLevel: "Advanced",
        practicalUseCases: "Time-series test telemetry, performance latency dashboards, test duration degradation alerts.",
      },
      {
        skillName: "Jira API & Test Management Workflows",
        competencyLevel: "Advanced",
        practicalUseCases: "Automated test execution sync, bug creation on failure, test coverage traceability.",
      },
    ],
  },
  {
    domainIdentifier: "fullstack-development",
    domainTitle: "Full-Stack Development & Tooling",
    domainDescription: "Enterprise backend architecture, modern reactive frontends, and custom engineering productivity tools.",
    skillsList: [
      {
        skillName: "NestJS 11 & Node.js",
        competencyLevel: "Advanced",
        practicalUseCases: "Enterprise modular backend, TypeORM, pessimistic transaction locking, RBAC guards.",
      },
      {
        skillName: "Next.js 14/15/16 (App Router)",
        competencyLevel: "Advanced",
        practicalUseCases: "Modern reactive web applications, Tailwind CSS, hardware event listeners, anti-slop design.",
      },
      {
        skillName: "Python (Desktop Automation & Scripting)",
        competencyLevel: "Advanced",
        practicalUseCases: "Developing desktop automation tools, Tkinter interfaces, and synthetic test-data generators.",
      },
      {
        skillName: "MySQL & Database Optimization",
        competencyLevel: "Advanced",
        practicalUseCases: "Relational data modeling, composite indexing, deadlock avoidance, transactional ledgers.",
      },
      {
        skillName: "TypeScript & Modern JavaScript",
        competencyLevel: "Architect",
        practicalUseCases: "Strict type safety across test frameworks, full-stack microservices, and tooling codebases.",
      },
    ],
  },
];
