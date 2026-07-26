---
title: Defender for Cloud — Overview
description: >-
  Microsoft Defender for Cloud — the cloud-native application protection
  platform (CNAPP) that combines CSPM, CIEM, CWPP, and DevSecOps across Azure,
  AWS, GCP, on-premises, and your code pipelines. Grounded in Microsoft Learn.
---

# Microsoft Defender for Cloud

!!! info "Complexity: Low to read · Est. time: ~15 min"
    This is the module map for **Defender for Cloud**. Each discipline below has its own deep-dive page with prerequisites, a lab-data script, recommended policy, surface-by-surface walkthroughs, and validation steps.

## What Defender for Cloud is

Microsoft Defender for Cloud is a **Cloud Native Application Protection Platform (CNAPP)** — a unified solution that combines multiple cloud security tools to protect applications across their entire lifecycle, from code to runtime. It gives you a comprehensive view of your security posture across cloud and on-premises resources, secures multicloud and hybrid environments, and integrates security into DevOps workflows.

It has three core components, plus a DevSecOps layer that ties them back to source code:

- **Cloud Security Posture Management (CSPM)** — checks and improves the security posture of cloud resources.
- **Cloud Infrastructure Entitlement Management (CIEM)** — discovers, assesses, and right-sizes identity and access entitlements across clouds.
- **Cloud Workload Protection Platform (CWPP)** — defends workloads such as virtual machines, containers, storage, databases, and serverless functions from threats.
- **Development Security Operations (DevSecOps)** — manages code-level security across multicloud and multi-pipeline environments.

```mermaid
flowchart LR
    CSPM["CSPM<br/>recommendations · secure score<br/>compliance · attack paths"] --> HUB
    CIEM["CIEM<br/>entitlements · effective permissions<br/>least privilege"] --> HUB
    CWPP["CWPP<br/>servers · containers · storage<br/>databases · APIs · AI"] --> HUB
    DEV["DevSecOps<br/>IaC · secrets · pipelines"] --> HUB
    HUB["Defender for Cloud<br/>Azure portal · Defender portal"] --> SS[Secure score]
    HUB --> RC[Regulatory compliance]
    HUB --> AL["Security alerts & incidents<br/>(Defender XDR)"]
    HUB --> GR["Governance rules<br/>owners & remediation SLA"]
```

!!! tip "Posture and protection are different jobs"
    CSPM and CIEM answer *"what could go wrong?"* — misconfigurations, excess permissions, exploitable paths. CWPP answers *"what is going wrong right now?"* — runtime threat detection and alerts. You need both, and they share one cloud security graph.

## The three disciplines in this module

<div class="grid cards" markdown>

-   :material-shield-search:{ .lg .middle } __Cloud Security Posture Management__

    ---

    Continuously assess Azure, AWS, and GCP against the Microsoft cloud security benchmark, drive remediation with secure score, attack paths, and governance rules.

    [:octicons-arrow-right-24: Open the CSPM lab](cspm.md)

-   :material-account-key:{ .lg .middle } __Cloud Infrastructure Entitlement Management__

    ---

    Discover every human and workload identity with access to your clouds, find overprovisioned and inactive entitlements, and enforce least privilege.

    [:octicons-arrow-right-24: Open the CIEM lab](ciem.md)

-   :material-server-security:{ .lg .middle } __Cloud Workload Protection__

    ---

    Runtime threat detection for servers, containers, storage, databases, App Service, Key Vault, APIs, and AI services.

    [:octicons-arrow-right-24: Open the CWPP labs](cwpp/index.md)

</div>

## Plans at a glance

Foundational CSPM is on by default the moment you enable Defender for Cloud. Every other plan is opt-in, per subscription (or per AWS account / GCP project), and billed on consumption.

| Plan | What it protects | Notes |
|---|---|---|
| **[Foundational CSPM](https://learn.microsoft.com/azure/defender-for-cloud/concept-cloud-security-posture-management)** | Asset inventory, security recommendations, secure score, MCSB assessment, centralized policy, basic DevOps recommendations | **Free**, enabled by default on every onboarded subscription and account |
| **[Defender CSPM](https://learn.microsoft.com/azure/defender-for-cloud/tutorial-enable-cspm-plan)** | Advanced posture: attack path analysis, cloud security explorer, governance rules, regulatory compliance, agentless scanning, sensitive data discovery, CIEM, AI-SPM, code-to-cloud contextualization | **Paid**; billed per billable resource |
| **[Defender for Servers Plan 1](https://learn.microsoft.com/azure/defender-for-cloud/plan-defender-for-servers)** | Windows and Linux machines in Azure, AWS, GCP, and on-premises — endpoint protection via Defender for Endpoint integration | Per server/hour |
| **[Defender for Servers Plan 2](https://learn.microsoft.com/azure/defender-for-cloud/plan-defender-for-servers)** | Everything in P1 plus vulnerability assessment, file integrity monitoring, just-in-time VM access, agentless scanning, and DNS-layer detections | Per server/hour |
| **[Defender for Storage](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-storage-introduction)** | Malware in uploaded blobs, storage-specific threats, sensitive data exfiltration, SAS token misuse | [Malware scanning](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-storage-malware-scan) billed per GB scanned |
| **Defender for Azure SQL Databases** | Azure SQL Database, Azure SQL Managed Instance, Azure Synapse dedicated SQL pools — SQL injection, anomalous access, brute force | Per instance/hour |
| **Defender for SQL servers on machines** | SQL Server running on Azure VMs, Arc-enabled servers, AWS, and GCP | Per instance/hour |
| **Defender for Open-source relational databases** | Azure Database for PostgreSQL, MySQL, and MariaDB — anomalous access and brute force | Per instance/hour |
| **Defender for Azure Cosmos DB** | SQL injection, suspicious key access, and anomalous data extraction from Cosmos DB accounts | Per 100 RU/s |
| **[Defender for Containers](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-containers-introduction)** | Kubernetes clusters (AKS, EKS, GKE, Arc), registry image vulnerability assessment, runtime threat detection, Kubernetes misconfiguration enforcement | Per vCore/hour |
| **[Defender for App Service](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-app-service-introduction)** | Attacks targeting web apps and APIs hosted on Azure App Service | Per App Service plan instance |
| **[Defender for Key Vault](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-key-vault-introduction)** | Unusual or harmful attempts to access secrets, keys, and certificates | Fixed pricing model |
| **[Defender for Resource Manager](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-resource-manager-introduction)** | Suspicious control-plane operations — risky resource-management activity and exploitation toolkits | Fixed pricing model |
| **[Defender for APIs](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-apis-introduction)** | API security posture and runtime threat detection for APIs published in Azure API Management | Per API call volume |
| **[Defender for AI Services](https://learn.microsoft.com/azure/defender-for-cloud/ai-threat-protection)** | Threat protection for generative AI workloads — prompt injection, data leakage, wallet abuse | Per 1,000 requests |

!!! note "Defender for DNS is legacy"
    **Defender for DNS** is a standalone legacy plan. New subscriptions get DNS-layer detections through **Defender for Servers Plan 2** instead; the plan-enablement API now blocks new onboarding to the standalone plan, and existing subscriptions continue unchanged. See the [Defender for DNS overview](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-dns-introduction) and the [release notes](https://learn.microsoft.com/azure/defender-for-cloud/release-notes).

## Onboarding path

=== "Azure"

    Defender for Cloud is **Azure-native** — there is no agent to install to get started.

    1. Sign in to the [Azure portal](https://portal.azure.com) with **Owner** or **Contributor** on the subscription.
    2. Search for **Microsoft Defender for Cloud** and open it. On first open, foundational CSPM is enabled and the **Microsoft cloud security benchmark (MCSB)** is assigned automatically.
    3. Go to **Environment settings** → select the subscription → toggle the plans you want.
    4. Roll out at scale by enabling plans at the **management group** level so new subscriptions inherit them.

    See [Connect your Azure subscriptions](https://learn.microsoft.com/azure/defender-for-cloud/connect-azure-subscription).

=== "AWS"

    AWS accounts and organizations connect through a **security connector** backed by a CloudFormation stack.

    1. **Environment settings** → **Add environment** → **Amazon Web Services**.
    2. Choose single account or **AWS Organization** (management account) onboarding, and pick a scan interval.
    3. Select the plans (Defender CSPM, Servers, Containers, Databases) and choose the permissions type — **Default access** or **Least privilege access**.
    4. Run the generated **CloudFormation template** in the AWS account to create the roles Defender for Cloud assumes.
    5. Optionally enable **CloudTrail log ingestion** so CIEM can evaluate real permission usage.

    See [Connect your AWS account](https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-aws).

=== "GCP"

    GCP projects and organizations connect with **workload identity federation** — no long-lived keys are stored.

    1. **Environment settings** → **Add environment** → **Google Cloud Platform**.
    2. Enter the project number and ID (or the organization ID) and choose a 4/6/12/24-hour scan interval.
    3. Select plans and permissions type, then run the generated **`gcloud`** script (or Terraform) in GCP. It creates a workload identity pool, providers, service accounts, and policy bindings.
    4. Ensure `iam.googleapis.com`, `sts.googleapis.com`, `cloudresourcemanager.googleapis.com`, `iamcredentials.googleapis.com`, and `compute.googleapis.com` are enabled on the project.
    5. Optionally enable **Cloud Logging ingestion** for accurate CIEM evaluation.

    See [Connect your GCP project](https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-gcp) and the [GCP authentication architecture](https://learn.microsoft.com/azure/defender-for-cloud/authentication-architecture-google-cloud).

=== "On-premises & DevOps"

    - **On-premises and other-cloud servers** — onboard machines with **Azure Arc**, then enable Defender for Servers on the subscription that hosts the Arc resources.
    - **Kubernetes anywhere** — connect **Arc-enabled Kubernetes** clusters and enable Defender for Containers.
    - **Code pipelines** — add an **Azure DevOps**, **GitHub**, or **GitLab** connector from **Environment settings** → **Add environment**. DevOps resources appear in inventory within a few hours; advanced code-to-cloud context requires the paid Defender CSPM plan.

    See [DevOps security overview](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-devops-introduction), [Azure DevOps](https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-devops), [GitHub](https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-github), and [GitLab](https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-gitlab).

## Licensing & cost

!!! warning "Consumption billing — model the cost before you switch plans on"
    Defender for Cloud paid plans are billed on **per-resource consumption** (per server/hour, per vCore/hour, per GB scanned, per transaction), not per user. Enabling a plan across a management group can change your Azure bill immediately.

    - **30-day free trial** — enabling Defender for Cloud for the first time on a subscription starts a 30-day trial. Each subscription has its own trial, and activating a new plan later starts another 30 days for that plan. AWS accounts and GCP projects get one trial per account/project. The trial ends after 30 days **or** when the usage limit for a plan is reached, whichever comes first.
    - **Exception** — malware scanning in Defender for Storage is charged from day one and isn't included in the trial.
    - **Defender CSPM** bills on specific billable resources; the set differs per cloud.
    - Model spend with the [Defender for Cloud pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/) and the [Defender for Cloud cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator), and check the [free trial status](https://learn.microsoft.com/azure/defender-for-cloud/free-trial) per subscription.

## Suggested learning path

1. **[Cloud Security Posture Management](cspm.md)** — enable Defender for Cloud, set your secure-score baseline, turn on the Defender CSPM plan and its components, add compliance standards, and operationalize remediation with governance rules. Start here; everything else depends on it.
2. **[Cloud Infrastructure Entitlement Management](ciem.md)** — with Defender CSPM on, enable Permissions Management for Azure, AWS, and GCP, then investigate and right-size entitlements.
3. **[Cloud Workload Protection](cwpp/index.md)** — add runtime protection plans for the workloads your posture work identified as most exposed.

## Sources

- [What is Microsoft Defender for Cloud?](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-cloud-introduction)
- [What is Cloud Security Posture Management (CSPM)?](https://learn.microsoft.com/azure/defender-for-cloud/concept-cloud-security-posture-management)
- [Protect your resources with Defender CSPM](https://learn.microsoft.com/azure/defender-for-cloud/tutorial-enable-cspm-plan)
- [Cloud infrastructure entitlement management (CIEM)](https://learn.microsoft.com/azure/defender-for-cloud/permissions-management)
- [Connect your Azure subscriptions](https://learn.microsoft.com/azure/defender-for-cloud/connect-azure-subscription)
- [Connect your AWS account](https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-aws)
- [Connect your GCP project](https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-gcp)
- [Overview of Defender for Cloud DevOps security](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-devops-introduction)
- [Plan multicloud security](https://learn.microsoft.com/azure/defender-for-cloud/plan-multicloud-security-get-started)
- [Check the status of your free trial](https://learn.microsoft.com/azure/defender-for-cloud/free-trial)
- [Defender for Cloud cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator)
- [Support matrices for Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/support-matrix-defender-for-cloud)
- [What's new in Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/release-notes)
