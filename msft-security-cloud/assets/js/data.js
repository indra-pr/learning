/* Cloud, secured: content. Every fact carries source keys (s: [...]) that resolve to SOURCES; the page shows them as citation chips. */
window.SITE = (function () {
  "use strict";

  /* Sources. pub = publisher, t = title (kept in English), d = date ("25 Nov 2026", "Read 3 Dec 2026", "Updated 11 Aug 2026"), u = URL.
     Microsoft Learn pages (learn.microsoft.com) are listed in the Learn index on the Sources tab, grouped by solution. */
  const SOURCES = {
    estimator: { pub: "Microsoft", t: "Cloud Security Cost Estimator", d: "Read 3 Dec 2026", u: "https://www.microsoft.com/en-us/security/business/cloud-security/cost-estimator" },
    learnDwuCost: { pub: "Microsoft Learn", t: "Estimate and track cost with new Cloud security billing model in Defender portal", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/defender-portal/estimate-track-costs" },
    learnPlanChanges: { pub: "Microsoft Learn", t: "What changes when managing cloud security plans in the Defender portal", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/defender-portal/plan-management-changes-defender-portal" },
    learnArgStarter: { pub: "Microsoft Learn", t: "Starter Resource Graph query samples", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/governance/resource-graph/samples/starter" },
    learnArgPortal: { pub: "Microsoft Learn", t: "Quickstart: Run Resource Graph query using Azure portal", d: "Read 4 Dec 2026", u: "https://learn.microsoft.com/azure/governance/resource-graph/first-query-portal" },
    learnArgVm: { pub: "Microsoft Learn", t: "Azure Resource Graph sample queries for Azure Virtual Machines", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/virtual-machines/resource-graph-samples" },
    learnFinopsAks: { pub: "Microsoft Learn", t: "Compute best practices: Azure Kubernetes Service", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/cloud-computing/finops/best-practices/compute#azure-kubernetes-service" },
    learnServerlessCont: { pub: "Microsoft Learn", t: "Discovery and posture for serverless container workloads", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/posture-for-serverless-containers" },
    learnOnDemandScan: { pub: "Microsoft Learn", t: "On-demand malware scanning in Defender for Storage", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/on-demand-malware-scanning" },
    learnPortalFaq: { pub: "Microsoft Learn", t: "FAQ for Defender portal", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/defender-portal/integration-faq" },
    tcIgnite: { pub: "Microsoft Tech Community", t: "Ignite 2026: What's new in Microsoft Defender & Sentinel", d: "17 Nov 2026", u: "https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/ignite-2026-whats-new-in-microsoft-defender--sentinel/4569975" },
    bon: { pub: "Microsoft", t: "Microsoft Ignite 2026 Book of News", d: "Nov 2026", u: "https://news.microsoft.com/events/ignite/2026/book-of-news/" },
    learnIntro: { pub: "Microsoft Learn", t: "What is Microsoft Defender for Cloud?", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/defender-for-cloud-introduction" },
    learnCspm: { pub: "Microsoft Learn", t: "What is Cloud Security Posture Management (CSPM)", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/concept-cloud-security-posture-management" },
    learnAttackPath: { pub: "Microsoft Learn", t: "Security explorer and attack paths in Microsoft Defender for Cloud", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/concept-attack-path" },
    learnManageAttackPath: { pub: "Microsoft Learn", t: "Identify and remediate attack paths in Microsoft Defender for Cloud", d: "Read 4 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/how-to-manage-attack-path" },
    emAttackPaths: { pub: "Microsoft Learn", t: "Work with attack paths", d: "Read 4 Dec 2026", u: "https://learn.microsoft.com/security-exposure-management/work-attack-paths-overview" },
    learnNetRecs: { pub: "Microsoft Learn", t: "Networking security recommendations", d: "Read 4 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/recommendations-reference-networking" },
    learnAiSpm: { pub: "Microsoft Learn", t: "Overview - AI security posture management", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/ai-security-posture" },
    learnAiThreat: { pub: "Microsoft Learn", t: "AI threat protection in Microsoft Defender for Cloud", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/ai-threat-protection" },
    learnCiem: { pub: "Microsoft Learn", t: "Enable cloud infrastructure entitlement management (CIEM)", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/enable-permissions-management" },
    learnServers: { pub: "Microsoft Learn", t: "Defender for Servers", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/defender-for-servers-overview" },
    learnServersPlan: { pub: "Microsoft Learn", t: "Select a Defender for Servers plan and deployment scope", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/plan-defender-for-servers-select-plan" },
    learnContainers: { pub: "Microsoft Learn", t: "Introduction to Microsoft Defender for Containers", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/defender-for-containers-introduction" },
    learnStorage: { pub: "Microsoft Learn", t: "What is Microsoft Defender for Storage", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/defender-for-storage-introduction" },
    learnNonAzure: { pub: "Microsoft Learn", t: "Connect your non-Azure machines to Microsoft Defender for Cloud", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-machines" },
    learnRegions: { pub: "Microsoft Learn", t: "Regional availability for Microsoft Defender for Cloud plans", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/regional-availability" },
    learnRelNotes: { pub: "Microsoft Learn", t: "What's new in Defender for Cloud features", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/release-notes" },
    learnScore: { pub: "Microsoft Learn", t: "Secure score in Defender for Cloud", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/secure-score-security-controls" },
    learnExempt: { pub: "Microsoft Learn", t: "Exempt resources from recommendations", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/exempt-resource" },
    learnAdvisor: { pub: "Microsoft Learn", t: "Security recommendations in Azure Advisor", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/advisor/advisor-security-recommendations" },
    learnShared: { pub: "Microsoft Learn", t: "Shared responsibility in the cloud", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/security/fundamentals/shared-responsibility" },
    learnIngest: { pub: "Microsoft Learn", t: "Data ingestion benefit (Defender for Servers Plan 2)", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/data-ingestion-benefit" },
    learnExport: { pub: "Microsoft Learn", t: "Continuously export Defender for Cloud data", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/continuous-export" },
    learnCompliance: { pub: "Microsoft Learn", t: "Regulatory compliance standards in Defender for Cloud", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/concept-regulatory-compliance-standards" },
    learnXdr: { pub: "Microsoft Learn", t: "Defender for Cloud in the Defender portal", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/defender-portal/defender-for-cloud-defender-portal" },
    learnDisrupt: { pub: "Microsoft Learn", t: "Automatic attack disruption in Microsoft Defender", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/defender-xdr/automatic-attack-disruption" },
    learnPercOverview: { pub: "Microsoft Learn", t: "What is Perception?", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/security/agentic-security/agentic-security-overview" },
    learnPercCats: { pub: "Microsoft Learn", t: "Agent categories in Perception", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/security/agentic-security/agentic-security-agent-categories" },
    learnPercPlay: { pub: "Microsoft Learn", t: "Work with playbooks in Perception", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/security/agentic-security/agentic-security-playbooks" },
    learnPosture: { pub: "Microsoft Learn", t: "Posture Prioritization Agent", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/security/agentic-security/posture-prioritization-agent" },
    learnRiskRed: { pub: "Microsoft Learn", t: "Risk Reduction Agent", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/security/agentic-security/risk-reduction-agent" },
    learnRecon: { pub: "Microsoft Learn", t: "Use the Recon Agent in Microsoft Perception", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/security/agentic-security/recon-agent" },
    mcsr: { pub: "Microsoft", t: "2024 State of Multicloud Security Risk Report", d: "2024", u: "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/final/en-us/microsoft-product-and-services/security/pdf/2024-State-of-Multicloud-Security-Risk-Report.pdf" },
    mcsrBlog: { pub: "Microsoft Security Blog", t: "6 insights from Microsoft’s 2024 state of multicloud risk report to evolve your security strategy", d: "29 May 2024", u: "https://www.microsoft.com/en-us/security/blog/2024/05/29/6-insights-from-microsofts-2024-state-of-multicloud-risk-report-to-evolve-your-security-strategy/" },
    mddr: { pub: "Microsoft", t: "Microsoft Digital Defense Report 2025", d: "Oct 2025", u: "https://www.microsoft.com/en-us/security/security-insider/threat-landscape/microsoft-digital-defense-report-2025" },
    mddr26Pdf: { pub: "Microsoft", t: "Microsoft Digital Defense Report 2026 (PDF)", d: "Oct 2026", u: "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/Microsoft-Digital-Defense-Report-2026-v1.1.pdf" },
    storm0501: { pub: "Microsoft Threat Intelligence", t: "Storm-0501’s evolving techniques lead to cloud-based ransomware", d: "27 Aug 2025", u: "https://www.microsoft.com/en-us/security/blog/2025/08/27/storm-0501s-evolving-techniques-lead-to-cloud-based-ransomware/" },
    mddrPdf: { pub: "Microsoft", t: "Microsoft Digital Defense Report 2025 (PDF)", d: "Oct 2025", u: "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/security/Microsoft-Digital-Defense-Report-2025-v5-21Nov25.pdf" },
    learnMatrix: { pub: "Microsoft Learn", t: "Multicloud support matrix for Defender for Cloud", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/multicloud-support-matrix" },
    learnCiemOv: { pub: "Microsoft Learn", t: "Permissions management (CIEM) in Defender for Cloud", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/permissions-management" },
    learnIdRec: { pub: "Microsoft Learn", t: "Identity and access recommendations", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/recommendations-reference-identity-access" },
    learnIea: { pub: "Microsoft Learn", t: "Internet exposure analysis", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/internet-exposure-analysis" },
    learnEasm: { pub: "Microsoft Learn", t: "External attack surface management in Defender for Cloud", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/concept-easm" },
    learnSrvMatrix: { pub: "Microsoft Learn", t: "Support matrix for Defender for Servers", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/support-matrix-defender-for-servers" },
    learnDirect: { pub: "Microsoft Learn", t: "Onboard machines with Defender for Endpoint: feature limits", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/onboard-machines-with-defender-for-endpoint#feature-limits" },
    learnCtrMatrix: { pub: "Microsoft Learn", t: "Support matrix for Defender for Containers", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/support-matrix-defender-for-containers" },
    learnCtrArch: { pub: "Microsoft Learn", t: "Defender for Containers architecture", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/defender-for-containers-architecture" },
    learnServerless: { pub: "Microsoft Learn", t: "Serverless protection in Defender for Cloud", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/serverless-protection" },
    learnApis: { pub: "Microsoft Learn", t: "About Defender for APIs", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/defender-for-apis-introduction" },
    learnDspm: { pub: "Microsoft Learn", t: "Prepare for data security posture management", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/concept-data-security-posture-prepare" },
    learnSqlm: { pub: "Microsoft Learn", t: "Defender for SQL servers on machines", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/defender-for-sql-on-machines-overview" },
    learnDevops: { pub: "Microsoft Learn", t: "DevOps security support and prerequisites", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/devops-support" },
    learnDevopsIntro: { pub: "Microsoft Learn", t: "Overview of Microsoft Defender for Cloud DevOps security", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/defender-for-devops-introduction" },
    learnArm: { pub: "Microsoft Learn", t: "Overview of Defender for Resource Manager", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/defender-for-resource-manager-introduction" },
    learnAkv: { pub: "Microsoft Learn", t: "Overview of Defender for Key Vault", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/defender-for-key-vault-introduction" },
    learnSecrets: { pub: "Microsoft Learn", t: "Protect secrets in Defender for Cloud", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/secrets-scanning" },
    learnXdrInt: { pub: "Microsoft Learn", t: "Alerts and incidents in Microsoft Defender XDR", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/concept-integration-365" },
    learnArc: { pub: "Microsoft Learn", t: "Azure Arc overview", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/azure-arc/overview" },
    learnMcsbNs: { pub: "Microsoft Learn", t: "Microsoft cloud security benchmark v2: network security", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/security/benchmark/azure/mcsb-v2-network-security#ns-7-manage-network-security-centrally-and-effectively" },
    learnMcsbAm: { pub: "Microsoft Learn", t: "Microsoft cloud security benchmark v2: asset management", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/security/benchmark/azure/mcsb-v2-asset-management#am-1-track-asset-inventory-and-their-risks" },
    learnMcsbLt: { pub: "Microsoft Learn", t: "Microsoft cloud security benchmark v2: logging and threat detection", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/security/benchmark/azure/mcsb-v2-logging-threat-detection#lt-5-centralize-security-log-management-and-analysis" },
    learnAgentless: { pub: "Microsoft Learn", t: "Agentless machine scanning", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/concept-agentless-data-collection" },
    learnSecretsSrv: { pub: "Microsoft Learn", t: "Protect secrets on machines", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/secrets-scanning-servers" },
    learnAgentlessMal: { pub: "Microsoft Learn", t: "Agentless malware scanning for machines", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/agentless-malware-scanning" },
    learnMdeInt: { pub: "Microsoft Learn", t: "Defender for Endpoint integration", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/integration-defender-for-endpoint" },
    learnFim: { pub: "Microsoft Learn", t: "File integrity monitoring", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/file-integrity-monitoring-overview" },
    learnJit: { pub: "Microsoft Learn", t: "Just-in-time machine access", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/just-in-time-access-overview" },
    learnOsBase: { pub: "Microsoft Learn", t: "Operating system misconfiguration recommendations", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/operating-system-misconfiguration" },
    learnGated: { pub: "Microsoft Learn", t: "Gated deployment for Kubernetes", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/runtime-gated-overview" },
    learnAwsOnboard: { pub: "Microsoft Learn", t: "Connect your AWS account to Defender for Cloud", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-aws" },
    learnGhOnboard: { pub: "Microsoft Learn", t: "Connect your GitHub environment", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-github" },
    learnAdoOnboard: { pub: "Microsoft Learn", t: "Connect your Azure DevOps environment", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-devops" },
    learnGlOnboard: { pub: "Microsoft Learn", t: "Connect your GitLab environment", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-gitlab" },
    learnGhas: { pub: "Microsoft Learn", t: "GitHub Advanced Security integration with Defender for Cloud", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/github-advanced-security-overview" },
    learnPrAnn: { pub: "Microsoft Learn", t: "Enable pull request annotations", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/enable-pull-request-annotations" },
    learnMsdo: { pub: "Microsoft Learn", t: "Configure the Microsoft Security DevOps Azure DevOps extension", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/configure-azure-devops-extension" },
    learnMsdoGh: { pub: "Microsoft Learn", t: "Configure the Microsoft Security DevOps GitHub Action", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/github-action" },
    learnSecretsCode: { pub: "Microsoft Learn", t: "Protect code repository secrets with Microsoft Defender for Cloud", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/secrets-scanning-code" },
    learnConnectSub: { pub: "Microsoft Learn", t: "Connect your Azure subscriptions", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/connect-azure-subscription" },
    learnCosmos: { pub: "Microsoft Learn", t: "Overview of Defender for Azure Cosmos DB", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/concept-defender-for-cosmos" },
    learnAgentlessCode: { pub: "Microsoft Learn", t: "Agentless code scanning", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/agentless-code-scanning" },
    learnApiPosture: { pub: "Microsoft Learn", t: "API security posture management", d: "Read 3 Dec 2026", u: "https://learn.microsoft.com/azure/defender-for-cloud/api-security-posture-overview" }
  };
  // Short labels for citation chips; the publisher name is used when a key is missing.
  const SHORT = {
    estimator: "Cost estimator",
    learnDwuCost: "Learn: DWU cost", learnPlanChanges: "Learn: plan changes", learnArgStarter: "Learn: Resource Graph", learnArgPortal: "Learn: Resource Graph Explorer",
    learnArgVm: "Learn: VM queries", learnFinopsAks: "Learn: AKS nodes", learnServerlessCont: "Learn: serverless containers",
    learnOnDemandScan: "Learn: malware scanning", learnPortalFaq: "Learn: portal FAQ",
    tcIgnite: "Ignite 2026 blog", bon: "Book of News", learnIntro: "Learn: Defender for Cloud", learnCspm: "Learn: CSPM",
    learnAttackPath: "Learn: attack paths", learnManageAttackPath: "Learn: remediate attack paths", emAttackPaths: "Learn: choke points", learnNetRecs: "Learn: networking recommendations", learnAiSpm: "Learn: AI posture", learnAiThreat: "Learn: AI threat protection",
    learnCiem: "Learn: CIEM", learnServers: "Learn: Defender for Servers", learnServersPlan: "Learn: Servers plans",
    learnContainers: "Learn: Defender for Containers", learnStorage: "Learn: Defender for Storage", learnNonAzure: "Learn: non-Azure machines",
    learnRegions: "Learn: regions", learnRelNotes: "Learn: what’s new", learnScore: "Learn: secure score", learnExempt: "Learn: exemptions",
    learnAdvisor: "Learn: Azure Advisor", learnShared: "Learn: shared responsibility", learnIngest: "Learn: 500 MB benefit",
    learnExport: "Learn: continuous export", learnCompliance: "Learn: compliance", learnXdr: "Learn: Defender portal",
    learnDisrupt: "Learn: attack disruption", learnPercOverview: "Learn: Perception", learnPercCats: "Learn: agent categories",
    learnPercPlay: "Learn: playbooks", learnPosture: "Learn: Posture Prioritization", learnRiskRed: "Learn: Risk Reduction", learnRecon: "Learn: Recon Agent",
    mcsr: "Multicloud risk report 2024", mcsrBlog: "Microsoft Security Blog", mddr: "Digital Defense Report 2025", mddrPdf: "MDDR 2025 (PDF)", mddr26Pdf: "MDDR 2026", storm0501: "Microsoft Threat Intelligence",
    learnMatrix: "Learn: multicloud matrix", learnCiemOv: "Learn: CIEM", learnIdRec: "Learn: identity recommendations", learnIea: "Learn: internet exposure",
    learnEasm: "Learn: EASM", learnSrvMatrix: "Learn: Servers matrix", learnDirect: "Learn: direct onboarding", learnCtrMatrix: "Learn: Containers matrix",
    learnCtrArch: "Learn: Containers architecture", learnServerless: "Learn: serverless", learnApis: "Learn: Defender for APIs", learnDspm: "Learn: data posture",
    learnSqlm: "Learn: SQL on machines", learnDevops: "Learn: DevOps support", learnDevopsIntro: "Learn: DevOps security", learnArm: "Learn: Resource Manager",
    learnAkv: "Learn: Key Vault", learnSecrets: "Learn: secrets scanning", learnXdrInt: "Learn: Defender XDR", learnArc: "Learn: Azure Arc",
    learnMcsbNs: "Learn: MCSB network", learnMcsbAm: "Learn: MCSB assets", learnMcsbLt: "Learn: MCSB logging",
    learnAgentless: "Learn: agentless scanning", learnSecretsSrv: "Learn: machine secrets", learnAgentlessMal: "Learn: agentless malware", learnMdeInt: "Learn: Defender for Endpoint", learnFim: "Learn: FIM", learnJit: "Learn: just-in-time", learnOsBase: "Learn: OS baseline", learnGated: "Learn: gated deployment", learnAwsOnboard: "Learn: connect AWS", learnGhOnboard: "Learn: connect GitHub", learnAdoOnboard: "Learn: connect Azure DevOps", learnGlOnboard: "Learn: connect GitLab", learnGhas: "Learn: GHAS integration", learnPrAnn: "Learn: PR annotations", learnMsdo: "Learn: MSDO for Azure DevOps", learnMsdoGh: "Learn: MSDO for GitHub", learnSecretsCode: "Learn: code secrets", learnConnectSub: "Learn: connect subscriptions", learnCosmos: "Learn: Cosmos DB", learnAgentlessCode: "Learn: agentless code scanning", learnApiPosture: "Learn: API posture"
  };
  // Order of the source list on the Sources tab (Learn pages are excluded here and shown in the Learn index).
  const SOURCE_GROUPS = [
    ["Government advisories", []],
    ["Microsoft (public)", ["mddr26Pdf", "storm0501", "mddrPdf", "mcsr", "mcsrBlog", "bon", "tcIgnite", "estimator"]],
    ["Independent research", []]
  ];

  /* Agentic SOC tab: the loop (component "fixflow", same look as "flow"). */
  const FIXFLOW = [
    { ic: "p:defender-for-cloud", n: "Defender for Cloud", h: "Find", p: "Recommendations, attack paths and vulnerabilities across your clouds.", sig: "Input: posture findings", s: ["learnCspm", "learnAttackPath"] },
    { ic: "data_trending", n: "Posture Prioritization Agent", h: "Prioritise", p: "Ranks posture issues by real-world risk, exposure, exploitability and asset criticality, and says what to fix first and why.", sig: "Output: a ranked list", s: ["learnPosture", "learnPercPlay"] },
    { ic: "list", n: "Risk Reduction Agent", h: "Plan", p: "Turns the top findings into remediation or temporary protection options, with the expected risk reduction and business impact.", sig: "Output: a plan to review", s: ["learnRiskRed", "bon"] },
    { ic: "person", n: "You", h: "Approve", p: "High-impact actions need explicit approval, and the agent explains its reasoning and trade-offs.", sig: "Human in the loop", s: ["learnRiskRed"] },
    { ic: "p:intune", n: "Microsoft Intune, or a shield", h: "Fix or shield", p: "Patch through Microsoft Intune with IT in control of deployment, or shield the vulnerability while the permanent fix waits.", sig: "Playbook: Reduce exposure risk", pv: true, s: ["bon", "learnRiskRed"] },
    { ic: "arrow_sync", n: "Defender for Cloud", h: "Verify", p: "Follow the plan’s validation guidance, then check the recommendation at the next assessment: resources are evaluated every 12 to 24 hours.", sig: "Signal: healthy resources", s: ["learnRiskRed", "learnExempt"] }
  ];

  /* Microsoft Perception, in the shape of ARTEX's agent gallery and playbook table (containers pc-team and pc-when).
     Only the agents and playbooks that matter most for cloud posture; Microsoft Learn has the full list. team: red, blue or green.
     Availability follows the Ignite 2026 Book of News (Perception generally available; Reduce exposure risk playbook in preview),
     because Learn's Perception pages still carry an older preview banner. Learn's category page doesn't list the Risk Reduction
     Agent yet; it sits with the green team here because green team agents remediate and harden posture. */
  const PERCEPTION = {
    teams: {
      red: { n: "Red team", d: "Sees your estate the way an attacker does" },
      blue: { n: "Blue team", d: "Detects, triages and investigates" },
      green: { n: "Green team", d: "Remediates and hardens" }
    },
    agents: [
      { id: "recon", team: "red", ic: "scan_camera", n: "Recon Agent", d: "Scouts like an attacker: maps your environment, attack paths, choke points, valuable assets, configuration issues and excess permissions.", vs: "Defender CSPM already shows attack paths. Recon adds an attacker’s view of an Azure subscription: how someone could move to valuable assets, and the choke points worth closing first.", s: ["learnPercCats", "learnRecon", "learnPercPlay"] },
      { id: "ti", team: "blue", ic: "document_search", n: "Threat Intelligence Agent", d: "Breaks a threat report down into attack patterns, indicators and key intelligence objects, with how to defend and respond.", vs: "A new report about attacks on a cloud service becomes structured intelligence you can check your own estate against.", s: ["learnPercCats", "bon"] },
      { id: "triage", team: "blue", ic: "clipboard_task", n: "Triage Agent", d: "Classifies alerts as true or false positives, explains why, and learns from your feedback.", vs: "Defender for Cloud alerts land in the same Microsoft Defender queue. Triage now covers about 80% of alerts in a typical queue, and handles AWS alerts too.", s: ["learnPercCats", "bon", "learnXdr"] },
      { id: "inv", team: "blue", ic: "search", n: "Attack Investigation Agent", d: "Reconstructs the full attack story: verdict, timeline, techniques, indicators and affected entities.", vs: "It follows an attack across endpoints, identities, email, Active Directory and cloud resources, and can reason over AWS data.", s: ["learnPercCats", "bon"] },
      { id: "det", team: "blue", ic: "code_block", n: "Detection Authoring Agent", d: "Finds gaps in detection coverage and writes detection rules to close them.", vs: "It can reason over AWS data as well, so new detections aren’t limited to one cloud.", s: ["learnPercCats", "bon"] },
      { id: "posture", team: "green", ic: "data_trending", n: "Posture Prioritization Agent", d: "Ranks posture issues by real-world risk, exposure, exploitability and asset criticality: what to fix first, and why.", vs: "It weighs the posture findings and Defender signals across your environment, cloud and devices included, and returns a focused, prioritised set of risks.", s: ["learnPercCats", "learnPosture"] },
      { id: "riskred", team: "green", ic: "wrench", n: "Risk Reduction Agent", pv: true, d: "Turns prioritised findings into remediation or temporary protection plans, with the expected risk reduction and business impact. High-impact actions need explicit approval.", vs: "In the Reduce exposure risk playbook it can coordinate patching through Microsoft Intune, with IT in control of deployment, or shield a vulnerability while the permanent fix waits.", s: ["learnRiskRed", "bon"] }
    ],
    /* Playbooks as listed on Microsoft Learn (Reduce exposure risk from the Book of News), with their participating agents. */
    playbooks: [
      { n: "Plan for posture remediation", in: "", tr: "Manual", a: ["posture"], d: "Builds a prioritised remediation plan across clouds, devices and AI, weighing exposure, exploitability and asset context.", s: ["learnPercPlay", "learnPosture"] },
      { n: "Protect against a threat", in: "Threat intelligence article", tr: "Manual", a: ["ti", "recon", "posture", "det"], d: "Takes a threat intelligence source and produces attack path analysis, posture findings, prioritised remediation and detection recommendations.", s: ["learnPercPlay"] },
      { n: "Reduce exposure risk", pv: true, in: "Prioritised exposures, such as selected recommendations or CVEs", tr: "Manual", a: ["riskred"], d: "Assesses the available ways to reduce a risk and recommends one: patching through Microsoft Intune, or a temporary shield when patching isn’t possible yet.", s: ["bon", "learnRiskRed"] },
      { n: "Identify attack paths", in: "Azure subscription", tr: "Manual", a: ["recon"], d: "Maps how an attacker could move through your Azure environment to valuable assets, with choke points and fixes.", s: ["learnPercPlay"] },
      { n: "Assess identity risks", in: "Azure subscription, managed identity", tr: "Manual", a: ["recon"], d: "Evaluates identity exposure and lateral movement risks in your Azure environment.", s: ["learnPercPlay"] },
      { n: "Detect emerging threats", in: "Threat intelligence article", tr: "Manual", a: ["ti", "det"], d: "Analyses a threat intelligence article and recommends tenant-aware KQL detections.", s: ["learnPercPlay"] },
      { n: "Triage alert", in: "Alert", tr: "Manual, event", a: ["triage"], d: "Validates an alert for false positives so real threats get attention.", s: ["learnPercPlay"] },
      { n: "Investigate attack", in: "Incident or alert", tr: "Manual", a: ["inv"], d: "An autonomous tier-2 investigation of a Defender incident: verdict, timeline and remediation actions.", s: ["learnPercPlay"] }
    ],
    /* What is happening, and which playbooks to run. */
    when: [
      { ic: "document_text", h: "A new cloud threat report lands", p: "Check whether you’re exposed, and get ranked fixes and detections for your estate.", pb: ["Protect against a threat", "Detect emerging threats"] },
      { ic: "branch_fork", h: "Before an attacker maps your cloud", p: "Find the paths and identities an attacker would use, and close the ones that matter most.", pb: ["Identify attack paths", "Assess identity risks", "Plan for posture remediation"] },
      { ic: "flash", h: "A critical CVE, and patching has to wait", p: "Rank the exposure, then patch through Microsoft Intune or shield it until the change window.", pb: ["Plan for posture remediation", "Reduce exposure risk"] },
      { ic: "alert", h: "Cloud alerts start firing", p: "Separate real attacks from noise, then get the full attack story.", pb: ["Triage alert", "Investigate attack"] }
    ]
  };

  /* FAQ & action: questions heard in the field, answered from public sources (component "faq"). */
  const FAQ = [
    ["Is Defender for Cloud only for Azure?", "No. It connects AWS accounts and Google Cloud projects, on-premises machines through Azure Arc, and GitHub, Azure DevOps and GitLab.", ["learnIntro", "learnNonAzure", "learnCspm"]],
    ["What do we get for free?", "Foundational CSPM: continuous assessment, security recommendations, secure score and the Microsoft cloud security benchmark across Azure, AWS and Google Cloud, plus DevOps posture visibility.", ["learnCspm"]],
    ["What does Defender CSPM add?", "Risk prioritisation, attack path analysis and the cloud security graph, agentless vulnerability scanning, data-aware posture, AI security posture, permissions management (CIEM) and code-to-cloud context.", ["learnCspm", "learnCiem"]],
    ["Where do Azure Advisor’s security recommendations come from?", "From Defender for Cloud, so you can review and act on them in Defender for Cloud itself.", ["learnAdvisor"]],
    ["Why did our secure score drop after we turned on more plans?", "Secure score compares healthy and unhealthy resources for the recommendations that apply. More coverage brings more recommendations into view, so an early dip usually means you can see more.", ["learnScore"]],
    ["How fast do changes show up?", "Defender for Cloud evaluates resources every 12 to 24 hours, and an exemption can take up to 24 hours to take effect.", ["learnExempt"]],
    ["Can we exempt a recommendation that doesn’t apply to us?", "Yes. A “mitigated” exemption counts the resource as healthy; a “waiver” takes it out of the secure score calculation. Preview recommendations don’t affect the score either way.", ["learnExempt"]],
    ["Plan 1 or Plan 2 for servers?", "Plan 2 adds premium vulnerability management, agentless malware and secrets scanning, file integrity monitoring, just-in-time access, the network map and 500 MB of free data ingestion a day.", ["learnServers"]],
    ["How do we protect servers outside Azure?", "Onboard them with Azure Arc, which Microsoft recommends, or onboard them directly to Defender for Endpoint.", ["learnNonAzure"]],
    ["Can we protect only some servers?", "You choose the scope when you plan the rollout. In the Defender portal model, plans are set per tenant, management group or subscription, not per resource, and new resources inherit protection.", ["learnServersPlan", "learnPlanChanges"]],
    ["What is the 500 MB benefit?", "Defender for Servers Plan 2 includes 500 MB of free data ingestion per server per day into Log Analytics, for specific security data types only.", ["learnIngest"]],
    ["Can our other SIEM get Defender for Cloud data?", "Yes. Continuous export streams recommendations and alerts to a Log Analytics workspace or Azure Event Hubs.", ["learnExport"]],
    ["Is every plan available in every Azure region?", "No. Availability differs by plan and region, so check the regional availability page for your regions.", ["learnRegions"]],
    ["What changed in Defender for Servers billing on 1 November 2026?", "Plan 1 no longer bills desktop client devices as servers, and servers are identified for billing at a more granular level, which can change the billed count.", ["learnRelNotes"]],
    ["AI security posture or Defender for AI Services?", "AI security posture management (in Defender CSPM) finds risky configurations in AI apps and agents. Defender for AI Services detects threats to them at runtime.", ["learnAiSpm", "learnAiThreat"]],
    ["What is vulnerability shielding?", "A new capability in Microsoft Defender that applies targeted, temporary protection to vulnerable systems until the patch is deployed. It extends automatic attack disruption: during an active attack it applies controls autonomously.", ["tcIgnite", "bon", "learnDisrupt"], true],
    ["How do we estimate the cost?", "Count your workloads with the checklist on the Plans & cost tab, then enter the numbers in the official Cloud Security Cost Estimator.", ["estimator", "learnDwuCost"]],
    ["Where does Microsoft Perception fit?", "Its agents rank what to fix first and plan the fix, and a person approves high-impact actions.", ["learnPercOverview", "learnPosture", "learnRiskRed"]]
  ];

  /* Readiness check (component "ready"): l = tab to open for help. */
  const READINESS = [
    { k: "Everything connected", q: "Every Azure subscription, AWS account and Google Cloud project is connected to Defender for Cloud, and on-premises servers come in through Azure Arc.", l: "how" },
    { k: "Owned recommendations", q: "Someone owns the recommendations for each subscription and reviews them regularly.", l: "how" },
    { k: "Attack paths in use", q: "We use attack paths to decide what to fix first.", l: "simulate" },
    { k: "Secrets cleaned up", q: "We scan machines and code for exposed secrets, and rotate what we find.", l: "coverage" },
    { k: "Servers protected", q: "Critical servers in every cloud and on-premises are protected by Defender for Servers.", l: "coverage" },
    { k: "Data and AI covered", q: "We know where sensitive data and AI apps live, and the storage, databases and AI services behind them are protected.", l: "coverage" },
    { k: "Alerts triaged", q: "Cloud alerts reach the Microsoft Defender portal or our SIEM, and someone triages them every day.", l: "coverage" },
    { k: "Fast path for fixes", q: "We can patch or shield an exposed critical vulnerability within days, even during a change freeze.", l: "fix" },
    { k: "Regions checked", q: "We have checked which plans our regions support, and agreed where security data is stored.", l: "cost" },
    { k: "Cost estimated", q: "We have counted our workloads and estimated cost with the official estimator.", l: "cost" }
  ];

  /* 30/60/90 plan (component "plan"): each action is [text, sources, question number that adds it (0 = everyone)]. */
  const PLAN = [
    { ic: "search", h: "Days 1–30", t: "See everything", c: "atk", i: [
      ["Connect every Azure subscription, AWS account and Google Cloud project, and bring on-premises servers in through Azure Arc.", ["learnIntro", "learnNonAzure"], 1],
      ["Give every subscription an owner for its recommendations and agree a weekly review.", ["learnCspm"], 2],
      ["Find secrets on machines and in code, remove them and rotate them.", ["learnServers", "learnIntro"], 4],
      ["Check each plan’s regional availability against your data residency rules.", ["learnRegions"], 9],
      ["Count your workloads and estimate cost with the official estimator before you turn on paid plans.", ["estimator", "learnDwuCost"], 10]
    ] },
    { ic: "branch_fork", h: "Days 31–60", t: "Close the paths", c: "vio", i: [
      ["Turn on Defender CSPM for production and close the attack paths that reach sensitive data first.", ["learnAttackPath", "learnCspm"], 3],
      ["Protect critical servers with Defender for Servers, choosing Plan 2 where you need scanning, file integrity monitoring and just-in-time access.", ["learnServers"], 5],
      ["Protect the storage, databases, containers and AI services that hold or process sensitive data.", ["learnStorage", "learnContainers", "learnAiThreat"], 6],
      ["Route cloud alerts into the Microsoft Defender portal and agree who triages them every day.", ["learnXdr"], 7]
    ] },
    { ic: "shield_checkmark", h: "Days 61–90", t: "Fix at speed", c: "def", i: [
      ["Agree a fast path for critical exposure: who can approve an urgent patch or a temporary shield during a change freeze.", ["learnRiskRed", "tcIgnite"], 8],
      ["Try Microsoft Perception’s posture playbooks to rank what to fix first and plan it, with a person approving each change.", ["learnPosture", "learnRiskRed"], 8],
      ["Connect GitHub, Azure DevOps or GitLab so code findings sit next to the cloud resources they deploy.", ["learnIntro"], 0],
      ["Track progress with secure score and compliance reports, and review cost each month in the Cost & usage report.", ["learnScore", "learnCompliance", "learnDwuCost"], 0]
    ] }
  ];

  /* What to take to leadership (component "leaders"). */
  const LEADERSHIP = [
    { ic: "branch_fork", h: "Fund paths, not lists", p: "Ask for the attack paths that reach your most sensitive data, and fund closing those first.", s: ["learnAttackPath"] },
    { ic: "flash", h: "Decide the fast path now", p: "Agree before an incident who can approve an urgent patch or a temporary shield during a change freeze.", s: ["learnRiskRed", "tcIgnite"] },
    { ic: "globe", h: "One view across clouds", p: "Ask whether every cloud account and on-premises server is in the same inventory, and who owns what is missing.", s: ["learnIntro", "learnNonAzure"] },
    { ic: "money", h: "Budget from real counts", p: "Base the budget on counted workloads and the official estimator, then review actual cost every month.", s: ["estimator", "learnDwuCost"] }
  ];

  /* Extra Microsoft Learn starting points for the Sources tab: [name, note, url, icon]. */
  const LEARN_MORE = [
    ["Microsoft Defender for Cloud documentation", "Start here", "https://learn.microsoft.com/azure/defender-for-cloud/", "shield_checkmark"],
    ["Microsoft Perception documentation", "Agents and playbooks", "https://learn.microsoft.com/security/agentic-security/agentic-security-overview", "sparkle"]
  ];

  /* Coverage tab: headline numbers on multicloud risk (component "numbers", data-k="COV_NUMBERS"). */
  const COV_NUMBERS = [
    { ic: "branch_fork", v: 351, l: "exploitable attack paths to high-value assets in the average multicloud estate", s: ["mcsrBlog"] },
    { ic: "key_multiple", v: 2, unit: "%", l: "of human and workload identity permissions were used in 2023; the other 98% were unnecessary risk", s: ["mcsrBlog"] },
    { ic: "server", v: 40, unit: "%+", l: "of ransomware attacks have a hybrid component; two years earlier, less than 5% did", s: ["mddr", "mddrPdf"] },
    { ic: "globe", v: 6.5, dec: 1, unit: "×", l: "greater chance of compromise for internet-exposed virtual machines than for machines that aren’t exposed", s: ["mcsr"] }
  ];

  /* Coverage tab: the layer explorer (component "layers"). risks: [text, sources]; helps: t = posture | protect | ops;
     env: [label, status (yes | part | no | na), note]; envs = sources for the environment notes; note = [text, sources]. */
  const LAYERS = [
    { id: "identity", ic: "person_key", n: "Identity and permissions",
      risks: [
        ["Each cloud has its own permission model, and unused, risky permissions pile up: of 51,000 permissions granted, only 2% were used and 50% were considered high-risk.", ["mcsr"]],
        ["Workload identities often hold elevated privileges without enough security controls, and 40% of them are inactive.", ["mddrPdf", "mcsrBlog"]],
        ["Attacks on identity infrastructure (Microsoft Entra, Okta, identity providers and hybrid components) are still rare but increasingly varied, often targeting paths from on-premises into the cloud.", ["mddrPdf"]]
      ],
      helps: [
        { t: "posture", n: "CIEM in Defender CSPM", p: "One view of Microsoft Entra ID, AWS IAM and Google Cloud IAM: inactive, over-provisioned and no-MFA identities, with identity risk shown on attack paths.", s: ["learnCiemOv"] },
        { t: "posture", n: "Identity recommendations", p: "Rotate AWS access keys and Google Cloud service account keys.", s: ["learnIdRec"] }
      ],
      env: [["Azure", "yes", "Microsoft Entra ID"], ["AWS", "part", "AWS IAM; SAML and SSO identities need CloudTrail ingestion, in preview"], ["Google Cloud", "part", "Google Cloud IAM; needs Cloud Logging ingestion, in preview"], ["On-premises", "no", "On-premises Active Directory isn’t in CIEM’s supported list"]],
      envs: ["learnRelNotes", "learnCiemOv"] },
    { id: "network", ic: "globe", n: "Network and internet exposure",
      risks: [
        ["Internet-exposed virtual machines have a 6.5 times greater chance of compromise, and 15% of internet-exposed machines are targeted by brute-force attacks.", ["mcsr"]],
        ["When network rules are managed separately in each environment, rule sets fragment and policy gaps appear.", ["learnMcsbNs"]],
        ["Indirect internet exposure is hard to see in complex multicloud architectures.", ["learnIea"]]
      ],
      helps: [
        { t: "posture", n: "Internet exposure analysis in Defender CSPM", p: "Checks configuration and network paths to find what is reachable from the internet: virtual machines, databases, storage and AKS, EKS or GKE clusters in Azure, AWS and Google Cloud.", s: ["learnIea"] },
        { t: "posture", n: "Attack paths and external attack surface", p: "Attack paths show where exposure leads; Defender EASM scans your estate from the outside in, across clouds.", s: ["learnAttackPath", "learnEasm"] },
        { t: "protect", n: "Just-in-time VM access", p: "Defender for Servers Plan 2 keeps management ports closed until someone needs them.", s: ["learnMatrix", "learnJit"] }
      ],
      env: [["Azure", "yes", "Including the network map and network-layer threat detection, which are Azure-only"], ["AWS", "yes", "Exposure analysis and just-in-time access"], ["Google Cloud", "part", "No just-in-time access"], ["On-premises", "part", "Azure Arc servers get no just-in-time access, network alerts or network assessment"]],
      envs: ["learnMatrix", "learnSrvMatrix"] },
    { id: "compute", ic: "server", n: "Virtual machines and servers",
      risks: [
        ["Every cloud and data centre has its own management console, so asset visibility fragments and blind spots appear.", ["learnMcsbAm"]],
        ["Each environment and cloud comes with its own management tools, which makes it hard to control and govern machines consistently.", ["learnArc"]]
      ],
      helps: [
        { t: "protect", n: "Defender for Servers", p: "Plan 1 and Plan 2 on Azure, AWS and Google Cloud: Defender for Endpoint EDR and vulnerability scanning. Plan 2 adds agentless vulnerability, secrets and malware scanning, file integrity monitoring and OS update checks.", s: ["learnMatrix", "learnServers"] },
        { t: "posture", n: "Azure Arc for on-premises machines", p: "Brings on-premises servers into the free inventory, recommendations and secure score.", s: ["learnCspm", "learnNonAzure"] }
      ],
      env: [["Azure", "yes", "Plan 1 and Plan 2"], ["AWS", "part", "Plan 1 and Plan 2 through Azure Arc, which the connector can install for you; no network map or network-based alerts"], ["Google Cloud", "part", "Plan 1 and Plan 2 through Azure Arc, which the connector can install for you; no just-in-time access, network map or network-based alerts"], ["On-premises", "part", "Through Azure Arc, without agentless scanning. Onboarding through Defender for Endpoint alone gives Plan 1 and part of Plan 2"]],
      envs: ["learnMatrix", "learnDirect", "learnAwsOnboard"] },
    { id: "containers", ic: "cube", n: "Containers and Kubernetes",
      risks: [
        ["An image stored in one cloud’s registry but run in another, such as Amazon ECR images deployed on AKS, opens the door to a cross-cloud supply chain attack.", ["mcsr"]],
        ["About 10% of Azure Kubernetes clusters use cloud services from a different provider.", ["mcsr"]],
        ["Kubernetes audit logs live in each provider’s own service, so detection is wired cloud by cloud.", ["learnCtrArch"]]
      ],
      helps: [
        { t: "protect", n: "Defender for Containers", p: "On AKS, EKS and GKE: vulnerability assessment for registry and running images (Azure Container Registry, Amazon ECR, Google Artifact Registry and Container Registry, Docker Hub, JFrog), control-plane and workload threat detection, anti-malware, binary drift detection and hardening. Drift blocking is in preview, though the containers support matrix lists it as GA, so check.", s: ["learnMatrix", "learnContainers", "learnCtrMatrix"] },
        { t: "posture", n: "Defender CSPM", p: "Adds attack paths and code-to-cloud mapping of images. Agentless Kubernetes discovery comes with either plan.", s: ["learnMatrix", "learnCtrMatrix"] }
      ],
      env: [["Azure", "yes", "AKS; response actions in Defender XDR are in preview"], ["AWS", "yes", "EKS; response actions in Defender XDR are in preview"], ["Google Cloud", "yes", "GKE; response actions in Defender XDR are in preview"], ["On-premises", "part", "Azure Arc-enabled clusters: detections in preview; no binary drift or malware detection, response actions, agentless discovery or attack paths"]],
      envs: ["learnCtrMatrix"] },
    { id: "apps", ic: "plug_connected", n: "Serverless, PaaS apps and APIs",
      risks: [
        ["Separate point tools can’t connect a chain across workloads, such as a compromised API that leads to a storage account.", ["mcsr"]],
        ["Functions and web apps change constantly, with risks such as public endpoints, weak authentication, missing encryption and insecure dependencies.", ["learnServerless"]]
      ],
      helps: [
        { t: "posture", n: "Serverless protection in Defender CSPM", p: "Azure Functions, Azure Web Apps and AWS Lambda: inventory, posture, package vulnerability assessment and attack paths.", s: ["learnServerless"] },
        { t: "protect", n: "Defender for App Service and Defender for APIs", p: "Threat detection for App Service. Defender for APIs finds external, unused or unauthenticated APIs and sensitive data, and detects OWASP API Top 10 threats for APIs published in Azure API Management.", s: ["learnApis", "learnMatrix"] }
      ],
      env: [["Azure", "yes", "Functions, Web Apps, App Service and API Management"], ["AWS", "part", "AWS Lambda posture only"], ["Google Cloud", "no", "No serverless protection; App Service and API plans are Azure-only"], ["On-premises", "na", "Not applicable"]],
      envs: ["learnMatrix"] },
    { id: "data", ic: "database", n: "Data: storage and databases",
      risks: [
        ["74% of organisations had at least one data security incident in which business data was exposed.", ["mcsr"]],
        ["Data crosses clouds, such as Kubernetes workloads on AKS that store data in AWS S3.", ["mcsr"]],
        ["In Azure, attempts to extract sensitive data from storage accounts and databases rose 58% between the first and second 100 days of 2025.", ["mddrPdf"]]
      ],
      helps: [
        { t: "posture", n: "Data security posture in Defender CSPM", p: "Agentless discovery of sensitive data in Azure Blob, Files, Data Lake and SQL, AWS S3, Aurora and RDS, and Google Cloud Storage, with Microsoft Purview labels and exposure insights.", s: ["learnDspm"] },
        { t: "protect", n: "Defender for Databases", p: "SQL Server on machines in Azure, AWS, Google Cloud and on-premises through Azure Arc; open-source relational databases on Azure and AWS.", s: ["learnSqlm", "learnMatrix"] },
        { t: "protect", n: "Defender for Storage", p: "Malware scanning and threat detection for Azure Storage.", s: ["learnStorage"] }
      ],
      env: [["Azure", "yes", "Storage, Azure SQL, Cosmos DB, open-source databases"], ["AWS", "part", "S3, Aurora and RDS posture; open-source databases and SQL Server on machines protected; no storage threat protection"], ["Google Cloud", "part", "Cloud Storage posture; SQL Server on machines protected"], ["On-premises", "part", "SQL Server through Azure Arc"]],
      envs: ["learnMatrix", "learnDspm", "learnSqlm"],
      note: ["Sensitive data discovery in S3 isn’t supported in some AWS regions, including Asia Pacific (Malaysia), (Thailand) and (Taipei).", ["learnDspm"]] },
    { id: "ai", ic: "bot_sparkle", n: "AI services and agents",
      risks: [
        ["Grounding and fine-tuning data can be exposed, including when data and compute are spread across Azure, AWS and Google Cloud.", ["learnAiSpm"]],
        ["An externally reachable AI endpoint with weak or missing authentication raises the impact of an attack path.", ["learnAiSpm"]],
        ["At runtime: data leakage, data poisoning, jailbreak and credential theft.", ["learnAiThreat"]]
      ],
      helps: [
        { t: "posture", n: "AI security posture in Defender CSPM", p: "An AI bill of materials across Azure OpenAI, Azure AI Foundry, Azure Machine Learning, Amazon Bedrock and Google Vertex AI, with recommendations, infrastructure-as-code checks and attack paths. Coverage of AI agents, in preview, needs a Microsoft Agent 365 licence from 1 July 2026; Defender CSPM still discovers Foundry accounts and projects.", s: ["learnAiSpm"] },
        { t: "protect", n: "Defender for AI Services", p: "Real-time alerts that combine Prompt Shields with threat intelligence, investigated in Defender XDR.", s: ["learnAiThreat"] }
      ],
      env: [["Azure", "yes", "Posture and runtime protection (Azure OpenAI and Azure AI Model Inference models, text tokens)"], ["AWS", "part", "Amazon Bedrock: posture only"], ["Google Cloud", "part", "Vertex AI: posture only. The multicloud support matrix marks AI posture for Google Cloud as not supported, so check before you plan"], ["On-premises", "na", "Not applicable"]],
      envs: ["learnAiSpm", "learnAiThreat", "learnMatrix", "learnCspm"] },
    { id: "code", ic: "code", n: "Code and pipelines",
      risks: [
        ["23% of code repositories contained exposed secrets such as passwords and API keys in 2023, which can open a way into a multicloud environment.", ["mcsr"]],
        ["65% of code repositories contained source code vulnerabilities in 2023, and they stayed in the code for 58 days on average.", ["mcsrBlog"]],
        ["A misconfigured infrastructure-as-code template or container image can carry cloud misconfigurations into production.", ["learnDevopsIntro"]]
      ],
      helps: [
        { t: "posture", n: "DevOps security, free in Foundational CSPM", p: "Inventory of Azure DevOps, GitHub and GitLab, misconfiguration recommendations for Azure DevOps and GitHub, and code, infrastructure-as-code, secret and dependency findings. Agentless code scanning (preview) finds code and infrastructure-as-code issues in Azure DevOps and GitHub without pipeline changes.", s: ["learnDevops", "learnAgentlessCode"] },
        { t: "posture", n: "Defender CSPM", p: "Adds attack paths and the cloud security explorer, plus code-to-cloud mapping, pull request annotations and SBOM on Azure DevOps and GitHub.", s: ["learnDevops"] }
      ],
      env: [["Azure DevOps", "yes", "Azure DevOps Services; secret and dependency findings need GitHub Advanced Security for Azure DevOps"], ["GitHub", "yes", "Cloud-hosted GitHub without data residency; secret and dependency findings need GitHub Advanced Security. Pull request annotations need GitHub Advanced Security and the Microsoft Security DevOps action; the DevOps support table doesn’t list them, so check"], ["GitLab", "part", "Needs GitLab Ultimate; no agentless scanning or pull request annotations; attack paths with Defender CSPM"], ["Self-hosted", "no", "SaaS only: Azure DevOps Services, cloud-hosted GitHub and GitLab SaaS"]],
      envs: ["learnDevops", "learnMatrix", "learnPrAnn"],
      note: ["Data residency: the only Asian region listed for DevOps security is East Asia.", ["learnDevops"]] },
    { id: "control", ic: "key_multiple", n: "Control plane, keys and secrets",
      risks: [
        ["The cloud management layer connects to every resource, which makes it a target.", ["learnArm"]],
        ["Secrets end up across multicloud deployments: in files, on virtual machine disks and in containers.", ["learnSecrets"]],
        ["In Azure, credential and access key theft attempts rose 23% between the first and second 100 days of 2025.", ["mddrPdf"]]
      ],
      helps: [
        { t: "protect", n: "Defender for Resource Manager", p: "Detects suspicious management operations, and lateral movement from the management layer into resources.", s: ["learnArm"] },
        { t: "protect", n: "Defender for Key Vault", p: "Detects unusual and potentially harmful attempts to access or exploit Key Vault accounts.", s: ["learnAkv"] },
        { t: "posture", n: "Agentless secrets scanning", p: "Finds secrets on virtual machines in Azure, AWS and Google Cloud.", s: ["learnSecrets", "learnMatrix"] }
      ],
      env: [["Azure", "yes", "Resource Manager, Key Vault and secrets scanning"], ["AWS", "part", "Secrets scanning on virtual machines; no threat detection plan documented for AWS key stores"], ["Google Cloud", "part", "Secrets scanning and Cloud KMS recommendations; no threat detection plan documented for key stores"], ["On-premises", "no", "No agentless secrets scanning on-premises"]],
      envs: ["learnMatrix", "learnIdRec", "learnSecretsSrv", "learnAgentless"] },
    { id: "ops", ic: "pulse", n: "Security operations and visibility",
      risks: [
        ["Logs scattered across services and regions stop you correlating multi-stage attacks, and delay detection.", ["learnMcsbLt"]],
        ["Many organisations lack visibility across all their clouds, and overlapping tools duplicate alerts.", ["mcsr"]],
        ["About 6.5% of Defender for Cloud alerts were connected to other security domains.", ["mcsrBlog"]]
      ],
      helps: [
        { t: "ops", n: "Defender XDR integration", p: "Every Defender for Cloud alert, multicloud included, appears in the Microsoft Defender portal and is correlated into incidents; informational alerts are left out to reduce noise.", s: ["learnXdrInt"] },
        { t: "ops", n: "Continuous export", p: "Free with Foundational CSPM, on-premises included, to a Log Analytics workspace or Azure Event Hubs.", s: ["learnMatrix", "learnExport"] }
      ],
      env: [["Azure", "yes", "All alerts"], ["AWS", "part", "No network-based or control-plane alerts for machines"], ["Google Cloud", "part", "No network-based or control-plane alerts for machines"], ["On-premises", "part", "Azure Arc machines: no network-based alerts"]],
      envs: ["learnSrvMatrix"] }
  ];

  /* Coverage tab: agent or agentless (component "agentmodel"). m = agentless | agent | both | service. */
  const AGENT_MODEL = [
    { c: "Asset discovery, recommendations and secure score", p: "Foundational CSPM", m: "agentless", h: "Cloud APIs through connectors; on-premises machines through Azure Arc.", w: "Azure, AWS, Google Cloud, on-premises (Azure Arc), DevOps platforms", s: ["learnCspm", "learnAwsOnboard"] },
    { c: "Virtual machine vulnerability scanning", p: "Defender CSPM or Servers Plan 2 (agentless); Servers Plan 1 or 2 (sensor)", m: "both", h: "Agentless disk snapshots that stay in the region and are deleted after the scan, or the Defender for Endpoint sensor.", w: "Agentless: Azure, AWS, Google Cloud. Sensor: also on-premises", s: ["learnAgentless", "learnServers"] },
    { c: "Secrets scanning on machines", p: "Defender CSPM or Servers Plan 2", m: "agentless", h: "Disk snapshots; also checks whether SSH keys allow lateral movement.", w: "Azure, AWS, Google Cloud", s: ["learnSecretsSrv"] },
    { c: "Malware scanning on machines", p: "Servers Plan 2", m: "agentless", h: "The Microsoft Defender Antivirus engine scans disk snapshots.", w: "Azure, AWS, Google Cloud", s: ["learnAgentlessMal"] },
    { c: "EDR and next-generation antivirus", p: "Servers Plan 1 and Plan 2", m: "agent", h: "The Defender for Endpoint sensor, provisioned automatically.", w: "Azure, AWS, Google Cloud, on-premises", s: ["learnMdeInt"] },
    { c: "File integrity monitoring", p: "Servers Plan 2", m: "both", h: "The Defender for Endpoint sensor (near real time) plus agentless scanning (every 24 hours); change events go to a Log Analytics workspace.", w: "Azure; AWS, Google Cloud and on-premises through Azure Arc", s: ["learnFim"] },
    { c: "Just-in-time VM access", p: "Servers Plan 2", m: "agentless", h: "Network security group and Azure Firewall rules; EC2 security groups on AWS.", w: "Azure, AWS (not Google Cloud or on-premises)", s: ["learnJit"] },
    { c: "Operating system configuration baseline", p: "Servers Plan 2", m: "agent", h: "The Azure Machine Configuration extension; Azure Arc provisions it outside Azure.", w: "Azure, AWS, Google Cloud, on-premises", s: ["learnOsBase"] },
    { c: "Registry image vulnerability assessment", p: "Containers or Defender CSPM", m: "agentless", h: "Registry access, on push and periodically.", w: "Azure Container Registry, Amazon ECR, Google Artifact Registry and Container Registry, Docker Hub, JFrog", s: ["learnCtrMatrix"] },
    { c: "Kubernetes discovery", p: "Containers or Defender CSPM", m: "agentless", h: "Kubernetes API access with a dedicated role.", w: "AKS, EKS, GKE (not Azure Arc-enabled clusters)", s: ["learnCtrArch"] },
    { c: "Kubernetes runtime threat detection", p: "Containers", m: "both", h: "Control plane: audit logs, collected agentlessly on AKS, EKS and GKE (by the Defender sensor on Azure Arc-enabled clusters). Workloads: the Defender sensor, an eBPF DaemonSet.", w: "AKS, EKS, GKE; Azure Arc-enabled clusters in preview", s: ["learnCtrArch", "learnCtrMatrix"] },
    { c: "Gated deployment", p: "Containers", m: "agent", h: "The Defender sensor with an admission controller audits or denies images that have vulnerability findings.", w: "AKS, EKS, GKE (Kubernetes 1.31 and later), Azure Arc", s: ["learnGated"] },
    { c: "Sensitive data discovery", p: "Defender CSPM; Defender for Storage and Defender for Databases include it too, but without Defender CSPM only storage is scanned", m: "agentless", h: "Sampling with the Microsoft Purview classification engine; storage is scanned in its own region.", w: "Azure storage and SQL; AWS S3, Aurora and RDS; Google Cloud Storage", s: ["learnDspm"] },
    { c: "SQL Server on machines", p: "Defender for Databases", m: "agent", h: "The Defender for SQL and SQL IaaS extensions; machines outside Azure connect through Azure Arc.", w: "Azure, AWS, Google Cloud, on-premises", s: ["learnSqlm"] },
    { c: "Storage, Key Vault, Resource Manager, App Service, APIs, AI Services, Azure SQL, Cosmos DB", p: "One plan each", m: "service", h: "Turned on per subscription; Storage, Azure SQL and Cosmos DB can also be turned on per resource. Learn describes no agent for these services; the Storage pages call it agentless.", w: "Azure", s: ["learnStorage", "learnAiThreat", "learnApis", "learnConnectSub", "learnCosmos"] },
    { c: "DevOps security", p: "Foundational CSPM and Defender CSPM", m: "agentless", h: "Connectors (a GitHub app, Azure DevOps OAuth, a GitLab group), optional Microsoft Security DevOps in pipelines, and agentless code scanning in preview.", w: "Azure DevOps, GitHub, GitLab", s: ["learnDevops"] }
  ];

  /* Coverage tab: plan by environment (component "covmatrix"). Cells: [status, note]; status yes | part | pv | no | na. */
  const COV_MATRIX = {
    cols: ["Azure", "AWS", "Google Cloud", "On-premises"],
    rows: [
      ["Foundational CSPM", [["yes"], ["yes"], ["yes"], ["part", "Inventory, recommendations, secure score, export and automation through Azure Arc"]]],
      ["Defender CSPM", [["yes"], ["yes", "CloudTrail ingestion in preview"], ["part", "No serverless or API posture; data posture for Cloud Storage only"], ["part", "Registry scanning for Azure Arc clusters; no agentless VM scanning"]]],
      ["Defender for Servers Plan 1", [["yes"], ["yes", "Azure Arc provisioned by the connector, plus the AWS SSM Agent"], ["yes", "Azure Arc provisioned by the connector"], ["yes", "Through Azure Arc or Defender for Endpoint"]]],
      ["Defender for Servers Plan 2", [["yes"], ["part", "No network map or network-layer alerts; file integrity monitoring and OS updates need Azure Arc"], ["part", "No just-in-time access, network map or network alerts; file integrity monitoring and OS updates need Azure Arc"], ["part", "No agentless scanning, just-in-time access or network alerts"]]],
      ["Defender for Containers", [["yes", "AKS"], ["yes", "EKS"], ["yes", "GKE Standard"], ["part", "Azure Arc-enabled Kubernetes: registry scanning, gated deployment and hardening; runtime detection in preview; no agentless discovery or attack paths"]]],
      ["Defender for Databases: SQL Server on machines", [["yes"], ["yes", "Through Azure Arc"], ["yes", "Through Azure Arc"], ["yes", "Azure Arc-enabled SQL Server"]]],
      ["Defender for Databases: open-source relational", [["yes"], ["yes", "RDS and Aurora"], ["no"], ["no"]]],
      ["Defender for Databases: Azure SQL and Cosmos DB", [["yes"], ["no"], ["no"], ["na"]]],
      ["Defender for Storage", [["yes"], ["no"], ["no"], ["na"]]],
      ["App Service, Key Vault, Resource Manager, APIs, AI Services", [["yes"], ["no"], ["no"], ["na"]]]
    ],
    devops: "DevOps security isn’t tied to a cloud: it connects Azure DevOps, GitHub and GitLab (SaaS editions).",
    s: ["learnMatrix", "learnSrvMatrix", "learnCtrMatrix", "learnCspm", "learnAwsOnboard", "learnDspm"]
  };
  const COV_LIMITS = [
    { n: "AWS", ic: "p:aws", i: [
      ["To onboard an AWS organization, use the management account; delegated administrator accounts aren’t supported. Single accounts can also be connected on their own.", ["learnAwsOnboard"]],
      ["Without the AWS SSM Agent, Azure Arc auto-provisioning stops.", ["learnAwsOnboard"]],
      ["EKS private clusters aren’t supported for runtime protection.", ["learnCtrMatrix"]],
      ["Open-source database protection covers every public AWS region except Tel Aviv, Milan, Jakarta, Spain and Bahrain.", ["learnAwsOnboard"]]
    ] },
    { n: "Google Cloud", ic: "p:google-cloud", i: [
      ["No just-in-time access, network map or network-layer alerts for machines.", ["learnMatrix"]],
      ["GKE Autopilot and private clusters aren’t supported for runtime protection.", ["learnCtrMatrix"]],
      ["Data posture covers Cloud Storage only; there’s no open-source database plan.", ["learnDspm", "learnMatrix"]]
    ] },
    { n: "On-premises", ic: "building_multiple", i: [
      ["Onboard through Azure Arc, which Microsoft recommends, or directly through Defender for Endpoint.", ["learnNonAzure"]],
      ["Agentless scanning is documented only for Azure, AWS and Google Cloud machines.", ["learnAgentless"]],
      ["Azure Arc machines get no just-in-time access, network alerts or network assessments.", ["learnSrvMatrix"]]
    ] }
  ];

  /* Coverage tab: DevOps security (component "devops"). */
  const DEVOPS = {
    platforms: [
      { n: "GitHub", ic: "code", who: "An organization owner installs the Defender for Cloud GitHub app.", need: "Cloud-hosted GitHub on the Free, Pro, Team or Enterprise Cloud plan, including Enterprise Managed Users (the support page names only GitHub Enterprise Cloud). Not with data residency.", get: "Secret, code and dependency findings from GitHub Advanced Security; infrastructure-as-code findings from Microsoft Security DevOps or agentless code scanning (preview).", plus: "The GitHub Advanced Security integration maps code to runtime and shows runtime risk in GitHub (needs Defender CSPM).", s: ["learnGhOnboard", "learnDevops", "learnGhas"] },
      { n: "Azure DevOps", ic: "p:devops", who: "A Project Collection Administrator with Basic access; third-party application access via OAuth must be on.", need: "Azure DevOps Services in the cloud. Resources appear within about 8 hours.", get: "Secret, code and dependency findings from GitHub Advanced Security for Azure DevOps; infrastructure-as-code findings from Microsoft Security DevOps or agentless code scanning.", plus: "Pull request annotations for infrastructure-as-code findings; attack paths for exposed secrets exist only for Azure DevOps repositories.", s: ["learnAdoOnboard", "learnDevops", "learnPrAnn", "learnSecretsCode"] },
      { n: "GitLab", ic: "code_block", who: "A group owner connects the group. Each GitLab group can be onboarded only once per Azure tenant.", need: "GitLab SaaS with a GitLab Ultimate licence for the group, which connecting needs.", get: "Code, infrastructure-as-code, secret and dependency findings, all of which need GitLab Ultimate.", plus: "No agentless code scanning or pull request annotations. Defender CSPM adds attack paths and the cloud security explorer; the pages differ on code-to-cloud mapping, so check.", s: ["learnGlOnboard", "learnDevops", "learnMatrix"] }
    ],
    tiers: [
      ["Foundational CSPM", "Inventory of organizations, projects and repositories; DevOps environment misconfiguration recommendations (Azure DevOps and GitHub); code, infrastructure-as-code, secret and dependency findings when the source tool is present.", ["learnDevops"]],
      ["Defender CSPM", "Attack paths and the cloud security explorer on all three platforms; code-to-cloud mapping, pull request annotations and SBOM queries on Azure DevOps and GitHub. SBOM queries need agentless code scanning, which is in preview.", ["learnDevops", "learnPrAnn"]]
    ],
    tools: ["Microsoft Security DevOps runs AntiMalware (by default on Windows agents), Bandit, BinSkim, Checkov, ESLint, Template Analyzer, Terrascan and Trivy in your pipelines, plus IaCFileScanner in Azure DevOps. Agentless code scanning, in preview, scans the default branch of Azure DevOps and GitHub repositories under 1 GB daily.", ["learnMsdo", "learnMsdoGh", "learnAgentlessCode"]]
  };

  /* How it works: the posture family (component "spm"). */
  const SPM = [
    { ic: "p:defender-for-cloud", n: "Foundational CSPM", sub: "Free", p: "Recommendations based on the Microsoft cloud security benchmark, secure score, inventory, workbooks, continuous export and automation.", cov: "Azure, AWS, Google Cloud, Azure Arc, Docker Hub, JFrog", s: ["learnCspm"] },
    { ic: "branch_fork", n: "Defender CSPM", sub: "Paid plan", p: "Adds agentless machine scanning, attack paths and the cloud security explorer, risk prioritisation, internet exposure analysis, governance, regulatory compliance and most of the posture areas below (DevOps and Kubernetes posture have free parts).", cov: "Azure, AWS, Google Cloud, DevOps platforms, Docker Hub, JFrog and some Azure Arc resources", s: ["learnCspm"] },
    { ic: "key_multiple", n: "CIEM", sub: "Permissions", p: "Finds excessive, unused or misconfigured permissions, such as over-provisioned identities and inactive identities whose permissions should be revoked, and shows lateral movement on attack paths.", cov: "Microsoft Entra ID, AWS IAM, Google Cloud IAM", s: ["learnCiemOv"] },
    { ic: "database", n: "DSPM", sub: "Data", p: "Finds sensitive data stores using Microsoft Purview sensitive information types and labels, shows their exposure, and adds attack paths that lead to them.", cov: "Azure Blob, Files, Data Lake and SQL; AWS S3, Aurora and RDS; Google Cloud Storage", s: ["learnDspm"] },
    { ic: "bot_sparkle", n: "AI-SPM", sub: "AI", p: "Builds an AI bill of materials and finds AI misconfigurations, infrastructure-as-code issues, exposed AI endpoints and AI attack paths. AI agent discovery and posture, in preview, need a Microsoft Agent 365 licence from 1 July 2026.", cov: "Azure OpenAI, Azure AI Foundry, Azure Machine Learning, Amazon Bedrock, Google Vertex AI (the multicloud support matrix marks Google Cloud as not supported, so check)", s: ["learnAiSpm", "learnMatrix"] },
    { ic: "plug_connected", n: "API security posture", sub: "APIs", p: "Finds unauthenticated, internet-exposed, dormant and unencrypted APIs, sensitive data in API traffic (API Management only), and API attack paths.", cov: "Azure API Management, Function Apps and Logic Apps (Azure only)", s: ["learnApiPosture"] },
    { ic: "code", n: "DevOps posture", sub: "Code to cloud", p: "DevOps misconfigurations (Azure DevOps and GitHub) plus code, secret, dependency and infrastructure-as-code findings. Defender CSPM adds attack paths and the cloud security explorer on all three platforms, and code-to-cloud mapping, pull request annotations and SBOM on Azure DevOps and GitHub.", cov: "Azure DevOps, GitHub, GitLab", s: ["learnDevops"] },
    { ic: "cube", n: "Kubernetes posture", sub: "Containers", p: "Discovery, control-plane and workload hardening, container misconfiguration recommendations and the CIS benchmark for AKS.", cov: "AKS, EKS, GKE (the support matrices differ on EKS control-plane hardening); Azure Arc-enabled clusters in part", s: ["learnCtrMatrix", "learnRelNotes"] },
    { ic: "flash", n: "Serverless posture", sub: "Serverless", p: "Inventory, misconfigurations such as public endpoints and weak authentication, vulnerable dependencies and attack paths.", cov: "Azure Web Apps and Functions, AWS Lambda, Azure Container Apps and Container Instances, Amazon ECS on Fargate (not Google Cloud)", s: ["learnServerless", "learnServerlessCont"] },
    { ic: "globe", n: "External attack surface", sub: "EASM", p: "A Defender EASM scan from the outside in finds internet-facing resources, and attack paths can start from exposed IP addresses.", cov: "Azure, AWS, Google Cloud", s: ["learnEasm"] },
    { ic: "search", n: "Attack paths and cloud security explorer", sub: "Graph", p: "The cloud security graph links findings into paths from external entry points to critical targets such as sensitive databases; paths can run through storage, containers, serverless, repositories, APIs and AI agents. It needs agentless VM scanning or vulnerability assessment from Defender for Servers.", cov: "Azure, AWS, Google Cloud, registries, DevOps", s: ["learnAttackPath"] }
  ];

  /* Learn index on the Sources tab: Defender for Cloud pages get their own group. Rules are checked in order. */
  const LEARN_CATS = [
    { k: "mdc", n: "Microsoft Defender for Cloud", d: "Posture, workload protection, DevOps and AI security across clouds", ic: "p:defender-for-cloud" },
    { k: "perception", n: "Microsoft Perception", d: "Red, blue and green team agents working through playbooks", ic: "sparkle" },
    { k: "defender", n: "Microsoft Defender", d: "XDR, automatic attack disruption and Exposure Management", ic: "shield_checkmark" },
    { k: "azure", n: "Azure", d: "Shared responsibility, Azure Advisor and Azure Resource Graph", ic: "cloud" },
    { k: "other", n: "Other Microsoft Learn pages", d: "", ic: "document_text" }
  ];
  const LEARN_RULES = [
    ["perception", "/agentic-security/"],
    ["mdc", "/defender-for-cloud"],
    ["defender", "/defender-|/security-exposure-management/"],
    ["azure", "/azure/"]
  ];

  /* Plans and cost: a counting checklist that mirrors the rows of the official Cloud Security Cost Estimator.
     No prices or unit conversions here on purpose: the estimator applies them (after sign-in).
     n and unit stay English so readers can match the estimator's rows. q = Azure Resource Graph queries: [label, query]. */
  const Q_VM = "Resources\n| where type in~ ('microsoft.compute/virtualmachines', 'microsoft.hybridcompute/machines')\n| summarize count() by type";
  const Q_VMSS = "// Uniform scale sets only: VMs in flexible scale sets already appear in the query above\nResources\n| where type =~ 'microsoft.compute/virtualmachinescalesets'\n| summarize instances = sum(toint(sku.capacity))";
  const Q_AKS = "Resources\n| where type =~ 'microsoft.containerservice/managedclusters'\n| mv-expand pool = properties.agentPoolProfiles\n| summarize nodes = sum(toint(pool['count']))";
  const Q_DB = "Resources\n| where type in~ ('microsoft.sql/servers/databases', 'microsoft.sql/managedinstances', 'microsoft.dbforpostgresql/flexibleservers', 'microsoft.dbformysql/flexibleservers')\n| where name != 'master'\n| summarize count() by type";
  const Q_ST = "Resources\n| where type =~ 'microsoft.storage/storageaccounts'\n| count";
  const COUNT = {
    groups: [
      { k: "cspm", n: "Posture: Defender CSPM", ic: "shield_checkmark", d: "Cloud security posture across your environments. Count each resource type once." },
      { k: "cwp", n: "Workload protection plans", ic: "shield_lock", d: "Count only for the plans you want to turn on, and skip the rest." }
    ],
    rows: [
      { id: "cspm-srv", g: "cspm", ic: "server", n: "Servers and Kubernetes nodes", unit: "Servers",
        what: "Virtual machines, scale set instances, Azure Arc-enabled servers and Kubernetes nodes, plus matching instances in connected AWS and Google Cloud environments.",
        q: [["Virtual machines and Azure Arc-enabled servers", Q_VM], ["Scale set instances", Q_VMSS], ["AKS nodes", Q_AKS]],
        tip: "Add the instance and node counts from your AWS and Google Cloud consoles.", s: ["estimator", "learnArgVm", "learnFinopsAks"] },
      { id: "cspm-db", g: "cspm", ic: "database", n: "Databases", unit: "Database instances",
        what: "Azure SQL and SQL managed instances, open-source databases such as Azure Database for PostgreSQL and MySQL, and SQL Server on machines, plus managed databases in connected clouds.",
        q: [["Azure database instances", Q_DB]], tip: "The query is a starting point; the estimator's info icon describes exactly what counts.", s: ["estimator"] },
      { id: "cspm-st", g: "cspm", ic: "storage", n: "Storage", unit: "Accounts",
        what: "Azure storage accounts, plus storage buckets in connected AWS and Google Cloud environments.",
        q: [["Azure storage accounts", Q_ST]], s: ["estimator", "learnArgStarter"] },
      { id: "cspm-fn", g: "cspm", ic: "flash", n: "Serverless Compute", unit: "Resources",
        what: "Azure Functions apps and Azure App Service web apps, plus AWS Lambda functions. Count each one; the estimator does the conversion.",
        q: [["Function apps and web apps", "Resources\n| where type =~ 'microsoft.web/sites'\n| summarize count() by kind"]], s: ["estimator"] },
      { id: "cspm-sc", g: "cspm", ic: "cube", n: "Serverless Containers", unit: "Resources",
        what: "Running serverless containers in Azure Container Apps, Azure Container Instances and Amazon ECS on AWS Fargate.",
        q: [["Container apps and container groups", "Resources\n| where type in~ ('microsoft.app/containerapps', 'microsoft.containerinstance/containergroups')\n| summarize count() by type"]],
        tip: "Apps that scale out run several containers; use your typical running count.", s: ["learnServerlessCont", "estimator"] },
      { id: "cwp-srv", g: "cwp", ic: "server", n: "Servers", unit: "Servers",
        what: "Machines you protect with Defender for Servers: Azure virtual machines (including scale sets) and on-premises servers. The estimator assumes Plan 2, which has more capabilities than Plan 1.",
        q: [["Virtual machines and Azure Arc-enabled servers", Q_VM], ["Scale set instances", Q_VMSS]], s: ["estimator", "learnArgVm"] },
      { id: "cwp-app", g: "cwp", ic: "globe", n: "App Services", unit: "Instances",
        what: "App Service plan instances that run the web apps you protect with Defender for App Service.",
        q: [["App Service plan instances", "Resources\n| where type =~ 'microsoft.web/serverfarms'\n| summarize instances = sum(toint(sku.capacity))"]], s: ["estimator"] },
      { id: "cwp-k8s", g: "cwp", ic: "cube", n: "Containers", unit: "Container nodes",
        what: "Kubernetes nodes you protect with Defender for Containers: AKS, Amazon EKS, Google GKE and Azure Arc-enabled Kubernetes. Billing is per node in the new model.",
        q: [["AKS nodes", Q_AKS]], tip: "Add node counts for EKS, GKE and Arc-enabled clusters.", s: ["learnPlanChanges", "learnFinopsAks"] },
      { id: "cwp-img", g: "cwp", ic: "image", n: "Container Images", unit: "Image scans",
        what: "Container images scanned each month across your registries. An estimate from your monthly image pushes is fine.",
        tip: "Use your registry's push statistics for a typical month.", s: ["learnPlanChanges"] },
      { id: "cwp-db", g: "cwp", ic: "database", n: "Databases", unit: "Database instances",
        what: "Database instances you protect with the consolidated Defender for Databases plan: Azure SQL, SQL Server on machines and open-source relational databases.",
        q: [["Azure database instances", Q_DB]], s: ["learnPlanChanges"] },
      { id: "cwp-cosmos", g: "cwp", ic: "data_usage", n: "Cosmos DB", unit: "RUs",
        what: "Provisioned throughput (request units) of the Azure Cosmos DB accounts you protect.",
        q: [["Azure Cosmos DB accounts", "Resources\n| where type =~ 'microsoft.documentdb/databaseaccounts'\n| count"]],
        tip: "Read each account's provisioned throughput from its metrics.", s: ["estimator"] },
      { id: "cwp-api", g: "cwp", ic: "plug_connected", n: "API", unit: "API calls",
        what: "Monthly API calls to the Azure API Management APIs you protect with Defender for APIs.",
        q: [["API Management services", "Resources\n| where type =~ 'microsoft.apimanagement/service'\n| count"]],
        tip: "Read monthly request counts from API Management analytics.", s: ["learnPlanChanges"] },
      { id: "cwp-st", g: "cwp", ic: "storage", n: "Storage", unit: "Accounts",
        what: "Storage accounts you protect with Defender for Storage. Billing is per storage account in the new model.",
        q: [["Azure storage accounts", Q_ST]], s: ["learnPlanChanges", "learnArgStarter"] },
      { id: "cwp-stx", g: "cwp", ic: "arrow_sync", n: "Storage Overage Transactions", unit: "Transactions",
        what: "Only for very busy storage accounts: monthly transactions above the included amount. Most accounts need nothing here.",
        tip: "Check the Transactions metric of your busiest storage accounts.", s: ["estimator"] },
      { id: "cwp-mal", g: "cwp", ic: "bug", n: "Storage Malware Scanning", unit: "GB data scanned",
        what: "Gigabytes of blob data uploaded or changed each month (scanned on upload), plus any data you scan on demand.",
        tip: "Use the Ingress metric of the storage accounts you plan to scan.", s: ["estimator", "learnOnDemandScan"] },
      { id: "cwp-kv", g: "cwp", ic: "key", n: "Key Vaults", unit: "Vaults",
        what: "Azure Key Vault vaults you protect with Defender for Key Vault.",
        q: [["Key vaults", "Resources\n| where type =~ 'microsoft.keyvault/vaults'\n| count"]], s: ["learnArgStarter"] },
      { id: "cwp-ai", g: "cwp", ic: "bot_sparkle", n: "AI workloads", unit: "Tokens",
        what: "Monthly tokens processed by the Azure AI services you protect with Defender for AI Services.",
        tip: "Read monthly token usage from your AI resources' metrics.", s: ["estimator"] },
      { id: "cwp-arm", g: "cwp", ic: "key_multiple", n: "Resource Manager", unit: "Subscriptions",
        what: "Azure subscriptions you protect with Defender for Resource Manager. Billing is per subscription in the new model.",
        q: [["Subscriptions", "ResourceContainers\n| where type =~ 'microsoft.resources/subscriptions'\n| count"]], s: ["learnPlanChanges", "learnArgStarter"] }
    ]
  };

  /* Overview: three takeaway cards (component "cards"). ic = Fluent icon name or "p:<product-icon-file>". */
  /* Coverage: how Defender for Cloud sees a machine (component "howsee"): two modes, each a short animated chain of steps. */
  const HOWSEE = [
    { k: "agentless", n: "Agentless scan", d: "Posture without an agent: no install, no network connection, no effect on the machine. For Azure VMs, AWS EC2 and Google Cloud compute instances, in Defender CSPM and Defender for Servers Plan 2.",
      steps: [
        { ic: "copy", h: "Snapshot", p: "Defender for Cloud takes a snapshot of the machine’s disks. Nothing is installed, and the scan doesn’t affect the machine.", s: ["learnAgentless"] },
        { ic: "scan", h: "Scan in the region", p: "The copy stays in the same region as the machine and is analysed out of band, in a regional, isolated scanning environment.", s: ["learnAgentless"] },
        { ic: "dismiss", h: "Delete the copy", p: "As soon as the metadata is collected, the copy is deleted, typically within a few minutes.", s: ["learnAgentless"] },
        { ic: "clipboard_task", h: "Findings", p: "Vulnerabilities and software inventory from Defender Vulnerability Management, plus secrets, EDR settings and, with Defender for Servers Plan 2, malware.", s: ["learnAgentless", "learnAgentlessMal"] }
      ] },
    { k: "sensor", n: "Sensor at runtime", d: "Protection while workloads run: a sensor on the server or Kubernetes node sees activity as it happens and raises alerts.",
      steps: [
        { ic: "server", h: "Sensor on the workload", p: "On servers, Defender for Servers provisions the Microsoft Defender for Endpoint sensor. On Kubernetes nodes, the Defender sensor runs as an eBPF DaemonSet.", s: ["learnMdeInt", "learnCtrArch"] },
        { ic: "pulse", h: "Watch at runtime", p: "The sensor reports activity on the machine or node while it runs, not only when a scan comes round.", s: ["learnMdeInt", "learnCtrArch"] },
        { ic: "alert", h: "Detect", p: "Suspicious behaviour, such as a web shell in a container or a download from a known malicious source, raises a security alert.", s: ["learnServers", "learnContainers"] },
        { ic: "shield_checkmark", h: "Respond", p: "Alerts become incidents in the Microsoft Defender portal next to endpoint, identity and email alerts, where automatic attack disruption can contain an attack.", s: ["learnXdr", "learnDisrupt"] }
      ] }
  ];

  /* Bottom of every page: where the story goes next (component "pager"), in tab order. */
  const PAGER = {
    overview: "Why act now: a cloud breach in six moves, and what changes with Defender for Cloud.",
    how: "What it does: connect your clouds, see the risk, protect workloads and prove compliance.",
    coverage: "Where it works: which plan covers which cloud, with or without an agent.",
    simulate: "See it in action: switch components on and run an attacker’s agent against them.",
    fix: "From finding to fix: Microsoft Perception’s agents plan the fix, and a person approves it.",
    cost: "Plan it: count your estate for the official estimator, then manage coverage.",
    action: "Act on it: answers, a readiness check and your 30/60/90-day plan.",
    sources: "Every public source behind this site."
  };

  /* Overview: a cloud breach, move by move (component "breach"). An illustrative composite: the company and the timeline are invented
     to connect patterns the sources describe, and every number comes from the source (and report page) given.
     v + l = the number and what it measures (s, pg = its source and page); ps = source for the scene; stop = what Defender for Cloud
     does about that move. next = the closing step. */
  const BREACH = {
    acts: [
      { t: "Hour 0", ic: "code", h: "A routine package update",
        p: "Your developers merge a routine dependency update. Overnight, one open-source package in it was hijacked, and it now reaches for the cloud keys your build pipeline uses.",
        v: "≈ every 10 days", l: "a major developer ecosystem such as npm, PyPI or GitHub Actions was attacked over the past year, with a clear acceleration through the second quarter of 2026.", pg: "59", s: ["mddr26Pdf"],
        loot: "Cloud keys from the build pipeline",
        stop: { n: "DevOps security", p: "Connects GitHub, Azure DevOps and GitLab and shows the secret, dependency and code findings from your repositories. Defender CSPM maps that code to the cloud resources it runs on, for Azure DevOps and GitHub.", s: ["learnDevops"] } },
      { t: "Hour 5", ic: "cube", h: "A new container is found",
        p: "For the weekend sale, the team starts a new container. Its image still has a default password, an exposed API and unpatched packages. Automated scanners find it the same afternoon.",
        v: "5.3 hours", l: "is the median time from a container starting to its first exploit attempt, and more than half of compromised containers are exploited within 24 hours. Default credentials, exposed APIs and unpatched images drive most successful compromises.", pg: "60", s: ["mddr26Pdf"],
        loot: "A shell inside a container",
        stop: { n: "Defender for Containers", p: "Finds vulnerabilities in images, can deny vulnerable images at deployment with gated deployment, and detects runtime threats such as web shell activity in a running container.", s: ["learnContainers", "learnGated"] } },
      { t: "Hour 9", ic: "person_key", h: "The front door gives way",
        p: "Meanwhile, automated password spraying hits your cloud sign-in. A forgotten admin account without multifactor authentication lets it in, and one more successful sign-in looks like any other.",
        v: "Over 99%", l: "of observed cloud initial access efforts were password spray attacks: more than 124 million alerts in 180 days, from December 2025 to June 2026.", pg: "73", s: ["mddr26Pdf"],
        loot: "A cloud admin account",
        stop: { n: "CIEM in Defender CSPM", p: "Shows inactive, over-provisioned and no-MFA identities across Microsoft Entra ID, AWS IAM and Google Cloud IAM, so a forgotten admin account is a finding before it is a foothold.", s: ["learnCiemOv"] } },
      { t: "Day 1", ic: "key_multiple", h: "Owner of every subscription",
        p: "With that account, the attacker elevates its access, makes itself Owner of every Azure subscription and maps where your data and backups live.",
        v: "Every subscription", l: "Microsoft Threat Intelligence described Storm-0501 assigning itself the Owner role over all of a victim’s Azure subscriptions, then searching for data stores and backups.", s: ["storm0501"],
        loot: "Owner rights on every subscription",
        stop: { n: "Defender for Resource Manager", p: "Monitors management operations and raises alerts such as “Suspicious elevate access operation” and “Suspicious Azure role assignment detected (Preview)”, which Microsoft listed for this attack.", s: ["learnArm", "storm0501"] } },
      { t: "Day 2", ic: "storage", h: "Your data walks out",
        p: "Private storage accounts are opened to the internet, their access keys are listed, and the data leaves through an ordinary copy tool. None of it looks like malware.",
        v: "19.5 million", l: "alerts for threats targeting or leveraging Azure Blob Storage in 180 days. Attackers exploit misconfigurations, exposed credentials and overly permissive shared keys or SAS tokens.", pg: "73–74", s: ["mddr26Pdf"], ps: ["storm0501"],
        loot: "Your customer data",
        stop: { n: "Defender for Storage and data security posture", p: "Defender for Storage raises alerts such as “Unusual amount of data extracted from a storage account” and flags sensitive containers switched to public access. Data security posture management shows where sensitive data sits, so you protect it first.", s: ["learnStorage", "storm0501", "learnDspm"] } },
      { t: "Day 3", ic: "warning", h: "No backups, and a message in Teams",
        p: "Snapshots, restore points and whole storage accounts are deleted. Then a message arrives in Microsoft Teams, sent from one of your own compromised accounts, demanding a ransom.",
        v: "No malware", l: "Cloud-based ransomware needs none: Storm-0501 exfiltrated data, destroyed data and backups in the victim’s environment and demanded a ransom, using cloud-native capabilities.", s: ["storm0501"],
        loot: "Your backups",
        stop: { n: "Defender for Resource Manager and Defender for Storage", p: "Alerts such as “Suspicious backup resource deletion (Preview)” and “Unusual deletion in a storage account” fire as the deletions start. In the Microsoft Defender portal, they become incidents next to endpoint, identity and email alerts.", s: ["storm0501", "learnXdr"] } }
    ],
    next: { t: "What’s next", h: "And it is getting faster", p: "Three more findings from the Microsoft Digital Defense Report 2026 to keep on your radar.",
      i: [
        { ic: "flash", v: "Well under 24 hours", l: "is now the median time from a vulnerability’s discovery in the wild to its weaponization.", pg: "14", s: ["mddr26Pdf"] },
        { ic: "bot_sparkle", v: "39%", l: "of attacked AI subscriptions involved OpenAI or Azure OpenAI, and custom agents, copilots and LLM apps another 31%. Defender for AI Services detects threats to them at runtime.", pg: "60", s: ["mddr26Pdf", "learnAiThreat"] },
        { ic: "shield_error", v: "Your own alerts", l: "With a highly privileged cloud identity, Storm-2885 closed alerts, downgraded incidents and resolved detections as false positives before the security team could respond.", pg: "61", s: ["mddr26Pdf"] }
      ] }
  };

  const CARDS = [
    { ic: "flash", h: "Attackers now move at machine speed", p: "AI speeds up how fast vulnerabilities are found and exploited: attackers can exploit within hours, while patching often takes days or weeks.", s: ["tcIgnite"] },
    { ic: "branch_fork", h: "See the path, not just the list", p: "Defender for Cloud connects findings into attack paths across Azure, AWS, Google Cloud and on-premises, so you fix the few issues that open a real route to your data first.", s: ["learnAttackPath", "learnIntro"] },
    { ic: "shield_checkmark", h: "From finding to fix, at the same speed", p: "Workload protection detects and stops attacks in progress, and Microsoft Perception agents prioritise exposure and plan the fix with a person approving it.", s: ["learnIntro", "bon"] }
  ];

  /* Overview: big numbers (component "numbers"), each with a public source. */
  const NUMBERS = [
    { ic: "bug", v: 1413, l: "CVEs disclosed in October 2026 alone, the largest Patch Tuesday on record", s: ["tcIgnite"] },
    { ic: "bot_sparkle", v: 80, pre: "≈", unit: "%", l: "of alerts in a typical Microsoft Defender queue are now covered by Microsoft Perception’s Triage Agent", s: ["bon"] },
    { ic: "server", v: 500, unit: " MB", l: "of free security data ingestion per server per day with Defender for Servers Plan 2", s: ["learnServers", "learnIngest"] }
  ];

  /* Overview: myth vs fact (component "myths"). */
  const MYTHS = [
    { ic: "cloud", m: "Azure Advisor recommends Defender plans, so Azure must be less secure.", f: "In the cloud, security is shared: the provider secures the platform and you secure your workloads, identities and data. Advisor’s security recommendations come from Defender for Cloud’s assessment of your resources.", s: ["learnShared", "learnAdvisor"] },
    { ic: "data_trending", m: "Our secure score dropped after we turned on more protection, so we got worse.", f: "Secure score compares healthy resources with the recommendations that apply to them. More coverage brings more recommendations into view, so an early dip usually means you can see more.", s: ["learnScore"] },
    { ic: "globe", m: "Defender for Cloud only protects Azure.", f: "It connects AWS accounts and Google Cloud projects, on-premises machines through Azure Arc, and GitHub, Azure DevOps and GitLab for code.", s: ["learnIntro", "learnNonAzure", "learnCspm"] }
  ];

  /* A process flow (component "flow"): numbered cards joined by arrows. n = small label above the title (often a product). */
  const FLOW = [
    { ic: "plug_connected", n: "Connectors", h: "Connect", p: "Azure subscriptions, AWS accounts, Google Cloud projects, on-premises machines through Azure Arc, and code platforms.", sig: "Signal: everything in one inventory" },
    { ic: "eye", n: "Foundational CSPM (free)", h: "See", p: "Continuous assessment against the Microsoft cloud security benchmark, recommendations and secure score.", sig: "Signal: recommendations" },
    { ic: "branch_fork", n: "Defender CSPM", h: "Prioritise", p: "The cloud security graph links findings into attack paths, with agentless scanning, permissions, data and AI context.", sig: "Signal: attack paths ranked by risk" },
    { ic: "shield_lock", n: "Workload protection plans", h: "Protect", p: "Plans for servers, containers, databases, storage, App Service, Key Vault, Resource Manager, APIs and AI services.", sig: "Signal: security alerts" },
    { ic: "shield_checkmark", n: "Microsoft Defender portal", h: "Respond", p: "Cloud alerts join endpoint, identity and email signals in Defender XDR incidents, where attack disruption can contain an attack.", sig: "Signal: incidents" },
    { ic: "document_text", n: "Regulatory compliance", h: "Prove", p: "Track posture against regulatory and industry standards and keep the evidence for audits.", sig: "Signal: compliance reports" }
  ];

  /* Stages as a chevron strip (component "stages"), e.g. MITRE ATT&CK tactics or a kill chain. The first chevron has a flat left side. */
  const STAGES = [
    { ic: "eye", n: "Posture", sub: "CSPM", x: "Finds misconfigurations and risky exposure across your clouds, and ranks them by how much they matter.", see: ["Recommendations and secure score (free)", "Attack paths and the cloud security explorer (Defender CSPM)", "Agentless vulnerability and secrets scanning of machines (Defender CSPM)"], help: ["Foundational CSPM, free", "Defender CSPM for risk prioritisation and attack paths"] },
    { ic: "key_multiple", n: "Permissions", sub: "CIEM", x: "Shows who or what can reach each resource, and helps cut access down to least privilege for people and workload identities.", see: ["Over-permissioned and inactive identities", "Permissions across Azure, AWS and Google Cloud"], help: ["Defender CSPM (CIEM)"] },
    { ic: "database", n: "Data", sub: "DSPM", x: "Finds where sensitive data sits in your cloud stores, so attack paths can be ranked by the data at risk.", see: ["Sensitive data in storage and databases", "Paths that lead to sensitive data"], help: ["Defender CSPM (data-aware posture)", "Defender for Storage (threats to data)"] },
    { ic: "bot_sparkle", n: "AI", sub: "AI-SPM", x: "Maps your generative AI apps and agents from code to cloud and flags risky configurations, then watches AI workloads at runtime.", see: ["AI bill of materials and externally reachable AI endpoints", "Alerts for jailbreak, data leakage and credential theft"], help: ["Defender CSPM (AI security posture)", "Defender for AI Services (threat protection)"] },
    { ic: "code", n: "Code", sub: "DevOps", x: "Brings findings from GitHub, Azure DevOps and GitLab, such as exposed secrets and infrastructure-as-code misconfigurations, next to the cloud resources they deploy.", see: ["Exposed secrets and IaC misconfigurations", "Code-to-cloud context on findings"], help: ["DevOps security in Defender for Cloud"] },
    { ic: "shield_lock", n: "Workloads", sub: "CWPP", x: "Detects attacks on running workloads: servers, containers, databases, storage, App Service, Key Vault, Resource Manager, APIs and AI.", see: ["Security alerts mapped to MITRE ATT&CK", "Vulnerabilities and malware on machines and images"], help: ["Defender for Servers, Containers, Databases, Storage and other plans"] },
    { ic: "shield_checkmark", n: "Response", sub: "XDR", x: "Cloud alerts flow into the Microsoft Defender portal, so one incident can show the whole attack across cloud, endpoints, identities and email.", see: ["Correlated incidents", "Automatic attack disruption of compromised assets"], help: ["Microsoft Defender XDR", "Microsoft Sentinel"] }
  ];

  /* How it works: Foundational vs Defender CSPM (component "compare"). v: [free, paid] where 1 = included. */
  const COMPARE = {
    cols: ["Foundational CSPM", "Defender CSPM"],
    tags: ["Free", "Paid plan"],
    rows: [
      ["Asset inventory and continuous assessment", [1, 1], ["learnCspm"]],
      ["Recommendations and secure score (Microsoft cloud security benchmark)", [1, 1], ["learnCspm"]],
      ["Azure, AWS and Google Cloud coverage", [1, 1], ["learnCspm"]],
      ["DevOps posture visibility and infrastructure-as-code security", [1, 1], ["learnCspm"]],
      ["Risk prioritisation", [0, 1], ["learnCspm"]],
      ["Attack path analysis and the cloud security graph", [0, 1], ["learnCspm", "learnAttackPath"]],
      ["Agentless vulnerability scanning", [0, 1], ["learnCspm"]],
      ["Data-aware security posture", [0, 1], ["learnCspm"]],
      ["AI security posture", [0, 1], ["learnCspm", "learnAiSpm"]],
      ["Code-to-cloud context", [0, 1], ["learnCspm"]]
    ],
    note: "Foundational CSPM comes with Defender for Cloud. Defender CSPM is a paid plan: use the official estimator for your scenario.",
    s: ["learnCspm"]
  };

  return { SOURCES, SHORT, SOURCE_GROUPS, HOWSEE, PAGER, BREACH, CARDS, NUMBERS, MYTHS, FLOW, STAGES, COMPARE, COV_NUMBERS, LAYERS, AGENT_MODEL, COV_MATRIX, COV_LIMITS, DEVOPS, SPM, FIXFLOW, PERCEPTION, FAQ, READINESS, PLAN, LEADERSHIP, LEARN_MORE, LEARN_CATS, LEARN_RULES, COUNT };
})();
