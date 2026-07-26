---
title: Cloud Security Posture Management (CSPM)
description: >-
  Microsoft Defender for Cloud CSPM — enable Foundational and Defender CSPM,
  drive secure score, add regulatory compliance standards, prioritize with
  attack path analysis and cloud security explorer, and operationalize
  remediation with governance rules across Azure, AWS, and GCP.
---

# Cloud Security Posture Management (CSPM)

*Find the misconfigurations that matter, prove compliance against the standards your auditors care about, and make remediation somebody's named job — configured, validated, and rolled out, all on this page.*

## Lab details

| Level | Audience | Estimated time | What you'll build |
|---|---|---|---|
| 200 · Intermediate | Cloud security architect / Azure administrator | ~4–4.5 hrs (all 6 surfaces) | A complete posture baseline: Defender for Cloud enabled with a scored subscription, the Defender CSPM plan and all its components, MCSB plus a regulatory standard, risk-prioritized attack paths, governance rules with owners and SLAs, and AWS + GCP + DevOps connectors |

!!! info "Complexity: Medium · Est. time: ~4–4.5 hrs total (all 6 surfaces) · ~30 min for the first scored subscription"
    Enabling Defender for Cloud takes minutes and the first recommendations appear almost immediately. The time goes into enabling the Defender CSPM components, waiting for agentless scans and the cloud security graph to populate (allow **several hours**, up to 24 for a first full picture), and agreeing who owns which remediation.

!!! warning "Foundational CSPM (free) vs Defender CSPM (paid)"
    **Foundational CSPM** is enabled by default on every onboarded subscription and account at **no cost** — inventory, security recommendations, secure score, MCSB assessment, and centralized policy.

    **Defender CSPM** is a **paid plan billed per billable resource** and adds attack path analysis, cloud security explorer, governance rules, regulatory compliance beyond the defaults, agentless scanning for machines, agentless Kubernetes discovery and container vulnerability assessment, sensitive data discovery, **Permissions Management (CIEM)**, AI security posture management, and code-to-cloud DevOps contextualization. Use cases 1 and 3 (partly) work on the free plan; use cases 2, 4, 5, and 6 require Defender CSPM. Model the cost first with the [cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator).

## Why this matters

Most cloud breaches don't start with a zero-day — they start with a storage account left open to the internet, a management port exposed to `0.0.0.0/0`, or an unpatched VM that nobody owns. CSPM continuously grades every resource against a benchmark, tells you which of the thousands of findings actually sit on an exploitable path to something valuable, and turns that into assigned, time-boxed work instead of a PDF nobody reads.

## Overview video

<div class="video-embed">
<iframe src="https://www.youtube-nocookie.com/embed/jF3NSR_OepI" title="Microsoft Mechanics: Cloud Security Posture Management with Microsoft Defender" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p class="video-caption"><strong>▶ Watch — Predict future security incidents with Cloud Security Posture Management</strong><br>Microsoft Mechanics · 9:28 — Secure score, regulatory compliance standards, the cloud security graph, and attack path analysis in Microsoft Defender for Cloud — exactly the surfaces you configure in this lab.</p>

## Introduction

**Cloud Security Posture Management** is a core feature of Microsoft Defender for Cloud. It provides continuous visibility into the security state of your cloud assets and workloads and gives actionable guidance to improve posture across **Azure, AWS, and GCP**.

Defender for Cloud continually assesses your infrastructure against the security standards assigned to your Azure subscriptions, AWS accounts, and GCP projects, then issues **security recommendations** that identify misconfigurations and risks. By default, enabling Defender for Cloud assigns the **Microsoft cloud security benchmark (MCSB)**, and the **secure score** derived from MCSB recommendations tells you where you stand — a higher score means a lower identified risk level.

```mermaid
flowchart LR
    ENV["Azure subscriptions<br/>AWS accounts · GCP projects<br/>Arc machines · DevOps repos"] --> ASSESS
    ASSESS["Continuous assessment<br/>against security standards"] --> REC[Security recommendations]
    REC --> SS[Secure score]
    REC --> RC["Regulatory compliance<br/>MCSB + assigned standards"]
    ASSESS --> GRAPH["Cloud security graph<br/>assets · exposure · permissions · vulnerabilities"]
    GRAPH --> AP[Attack path analysis]
    GRAPH --> EX[Cloud security explorer]
    AP --> PRI["Risk prioritization<br/>fix what is actually exploitable"]
    REC --> GOV["Governance rules<br/>owner + due date"]
    GOV --> AUTO["Workflow automation<br/>Logic Apps · continuous export"]
```

!!! tip "Recommendations are the unit of work"
    Everything in CSPM — score, compliance, governance, export, exemptions — hangs off recommendations. Get the recommendation workflow right once and every other capability plugs into it.

## Core concepts

| Term | What it means |
|---|---|
| **Security recommendation** | A specific, remediable finding on a resource, produced by assessing that resource against a security standard |
| **Secure score** | An aggregated score of security findings based on MCSB recommendations, grouped into security controls; higher score = lower identified risk |
| **Microsoft cloud security benchmark (MCSB)** | The default standard assigned when Defender for Cloud is enabled; applies cloud security principles with technical implementation guidance for Azure, AWS, and GCP |
| **Regulatory compliance standard** | An additional standard (ISO 27001, PCI DSS, NIST, CIS, SOC, NIS2, CMMC…) assigned to a scope and continuously assessed in the compliance dashboard |
| **Security policy / initiative** | The Azure Policy definitions behind standards; you can customize them and add **custom recommendations** |
| **Governance rule** | Automatically assigns an **owner** and a **due date** (remediation SLA) to recommendations matching a scope or tag, with email notification and grace period |
| **Attack path analysis** | A graph-based algorithm that surfaces real, externally driven, exploitable paths from an internet-exposed entry point to a business-critical target |
| **Cloud security graph** | The context engine that ingests inventory, connections, lateral movement possibilities, internet exposure, permissions, network paths, and vulnerabilities into one graph |
| **Cloud security explorer** | Query interface over the cloud security graph for proactive risk hunting, with built-in and custom queries |
| **Agentless scanning for machines** | Scans VMs for installed software, vulnerabilities, and secrets without installing an agent and without impacting machine performance |
| **Sensitive data discovery** | Agentless, smart-sampling discovery of managed cloud data resources containing sensitive data, integrated with Microsoft Purview sensitive information types and labels |
| **AI security posture management (AI-SPM)** | Discovers the generative-AI bill of materials, surfaces AI-specific recommendations and attack paths, and flags externally reachable AI endpoints |
| **DevOps security** | Code-to-cloud posture for Azure DevOps, GitHub, and GitLab — IaC misconfigurations, exposed secrets, dependency findings, and pull request annotations |
| **Exemption** | The supported way to suppress a recommendation on a resource or scope (disable rules are deprecated) |

## Prerequisites

=== "Licensing"

    - An **Azure subscription**. Foundational CSPM is free once Defender for Cloud is enabled on it.
    - **Defender CSPM** (paid) for use cases 2, 4, 5, and 6 — billed per billable resource, per cloud. See the [pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/).
    - A **30-day free trial** starts when you first enable Defender for Cloud on a subscription, and again when you activate a new plan; AWS accounts and GCP projects get one trial each. Check status per subscription in [free trial](https://learn.microsoft.com/azure/defender-for-cloud/free-trial).
    - Non-default **regulatory compliance standards** require at least one **paid plan** enabled on the subscription (any plan except Defender for Servers Plan 1 or Defender for APIs Plan 1).

=== "Roles"

    - **Owner** or **Contributor** on the subscription — to enable Defender for Cloud and toggle plans.
    - **Subscription Owner** — required for **agentless scanning** to be enabled with the Defender CSPM plan. A lower-privileged user can enable the plan, but the agentless scanner stays off, and attack paths and security explorer then won't populate with vulnerabilities.
    - **Security Admin** — to manage plans, governance rules, workflow automation, and continuous export.
    - **Owner** or **Policy Contributor** — to assign a regulatory compliance standard.
    - **Security Reader** / **Reader** — read-only review of recommendations, attack paths, and compliance. Note that the **Reader** role (not Security Reader) has access to policy compliance data.

=== "Scope & limits"

    - Plans are enabled **per subscription**, per AWS account, and per GCP project — enable at **management group** level so new subscriptions inherit them.
    - Recommendations and score refresh on their own cadence; for AWS and GCP the compliance monitoring freshness interval is **4 hours**, and GCP connector scan intervals are configurable (4/6/12/24 hours).
    - Allow **several hours** after enabling Defender CSPM components before attack paths, security explorer results, and CIEM recommendations appear.
    - DevOps resources can take up to **8 hours** to appear in inventory after connecting a repository.
    - **Grouped (sub-assessment) recommendations are deprecated on 31 July 2026** — build new governance rules, exemptions, and exports against **recommendation categories** and individual recommendations.

=== "Before you start"

    - Decide the **scope**: one lab subscription for this walkthrough, and the management group you will eventually target.
    - Agree the **owners**: who fixes storage findings, who fixes VM findings, who fixes identity findings. Governance rules are worthless without real names.
    - Pick the **standards** you must report against (for example ISO/IEC 27001:2022, PCI DSS v4.0.1, NIST CSF v2.0) before you assign anything.
    - Have a **Log Analytics workspace** ready if you plan to do continuous export in use case 5.
    - Have an **AWS account** and a **GCP project** you are allowed to onboard if you plan to do use case 6.

## What you'll accomplish

By the end of this lab you will:

- [x] Enable **Defender for Cloud** and **Foundational CSPM** on a subscription and record a **secure score baseline**
- [x] Enable the **Defender CSPM** plan and all of its components — agentless scanning, agentless Kubernetes discovery, container vulnerability assessment, and sensitive data discovery
- [x] Customize **security policies**, create a **custom recommendation**, and assign a **regulatory compliance standard** alongside MCSB
- [x] Prioritize risk with **attack path analysis** and hunt with the **cloud security explorer**
- [x] Assign accountability with **governance rules** and automate with **workflow automation** and **continuous export**
- [x] Extend posture to **AWS**, **GCP**, **DevOps pipelines**, and **AI workloads**

## Use cases covered

Each use case is one way to implement CSPM, walked through as **preconfig → configure → validate**:

| # | Surface | What you configure | Time |
|---|---|---|---|
| 1 | **Foundational CSPM** | Enable Defender for Cloud on a subscription, baseline the secure score | ~30 min |
| 2 | **Defender CSPM plan** | The paid plan plus agentless scanning, Kubernetes discovery, container VA, sensitive data discovery | ~40 min |
| 3 | **Security policies & compliance** | Custom recommendations, MCSB, and an added regulatory standard | ~45 min |
| 4 | **Risk prioritization** | Attack path analysis and cloud security explorer | ~40 min |
| 5 | **Governance & automation** | Owners, remediation SLAs, Logic Apps, continuous export | ~40 min |
| 6 | **Multicloud & code-to-cloud** | AWS and GCP connectors, DevOps security, AI-SPM | ~60 min |

## Generate lab data

"Lab data" for CSPM is a small set of **deliberately misconfigured resources** so that recommendations, secure-score movement, and attack paths actually appear. The script below creates a resource group with a public-facing storage account and a Linux VM with SSH open to the internet.

!!! danger "Use an isolated lab subscription and delete it afterwards"
    These resources are **intentionally insecure**. Create them only in a throwaway subscription or resource group that holds no real data, never in production or in a subscription peered to production. Tear the resource group down as soon as you finish the lab — the cleanup command is at the end of this section.

=== "Azure CLI"

    ```bash
    # 0. Target the lab subscription explicitly.
    az account set --subscription "<LAB_SUBSCRIPTION_ID>"

    LOCATION="southeastasia"
    RG="rg-cspm-lab"
    SA="stcspmlab$RANDOM"

    # 1. Lab resource group.
    az group create --name $RG --location $LOCATION

    # 2. Storage account with weak settings: public blob access, HTTP allowed, old TLS.
    az storage account create \
      --name $SA --resource-group $RG --location $LOCATION \
      --sku Standard_LRS --kind StorageV2 \
      --allow-blob-public-access true \
      --https-only false \
      --min-tls-version TLS1_0 \
      --default-action Allow

    # 3. A container anonymous readers can list.
    az storage container create \
      --name lab-public --account-name $SA --public-access container --auth-mode login

    # 4. Linux VM with SSH exposed to the internet (this is what makes an attack path).
    az vm create \
      --resource-group $RG --name vm-cspm-lab \
      --image Ubuntu2204 --size Standard_B1s \
      --admin-username labadmin --generate-ssh-keys \
      --public-ip-sku Standard

    az vm open-port --resource-group $RG --name vm-cspm-lab --port 22 --priority 100

    echo "Lab resources created in $RG. Recommendations appear within ~30 minutes."
    ```

=== "PowerShell"

    ```powershell
    # 0. Target the lab subscription explicitly.
    Connect-AzAccount
    Set-AzContext -Subscription "<LAB_SUBSCRIPTION_ID>"

    $location = "southeastasia"
    $rg       = "rg-cspm-lab"
    $sa       = "stcspmlab$(Get-Random -Maximum 9999)"

    # 1. Lab resource group.
    New-AzResourceGroup -Name $rg -Location $location

    # 2. Storage account with weak settings.
    New-AzStorageAccount -ResourceGroupName $rg -Name $sa -Location $location `
        -SkuName Standard_LRS -Kind StorageV2 `
        -AllowBlobPublicAccess $true `
        -EnableHttpsTrafficOnly $false `
        -MinimumTlsVersion TLS1_0

    # 3. Linux VM with SSH open to the internet.
    $cred = Get-Credential -Message "Local admin account for the lab VM"
    New-AzVM -ResourceGroupName $rg -Name "vm-cspm-lab" -Location $location `
        -Image Ubuntu2204 -Size "Standard_B1s" -Credential $cred -OpenPorts 22

    Write-Host "Lab resources created in $rg. Recommendations appear within ~30 minutes." -ForegroundColor Green
    ```

Expected findings once assessment runs (typical, not exhaustive):

| Resource | Recommendation you should see |
|---|---|
| Storage account | Secure transfer to storage accounts should be enabled |
| Storage account | Storage accounts should prevent anonymous/public blob access |
| Storage account | Storage account should use a minimum TLS version of 1.2 |
| Storage account | Storage accounts should restrict network access |
| VM / NSG | Management ports of virtual machines should be protected with just-in-time network access control |
| VM / NSG | Internet-facing virtual machines should be protected with network security groups |
| VM | Machines should have vulnerability findings resolved *(after agentless scanning runs)* |

Clean up when you finish the lab:

```bash
az group delete --name rg-cspm-lab --yes --no-wait
```

## Recommended policy setup

!!! tip "Assess everywhere, enforce narrowly, exempt explicitly"
    Turn assessment on across the whole management group from day one — visibility costs nothing on the free plan. Enable **paid** plans in waves, and when a finding genuinely doesn't apply, record an **exemption** with an expiry rather than disabling the rule.

| Setting | Recommended start |
|---|---|
| Scope for Foundational CSPM | **All subscriptions**, enabled at the management group |
| Default standard | **MCSB** — leave assigned everywhere |
| Defender CSPM plan | Pilot subscription first, then production waves |
| Agentless scanning | **On** (requires Subscription Owner) — it feeds attack paths and vulnerability data |
| Sensitive data discovery | **On** for subscriptions holding customer data; align with Purview sensitive information types |
| Added regulatory standard | One standard you actually report against — not five |
| Custom recommendations | Only where MCSB has no equivalent control |
| Suppression | **Exemptions** with an owner and an expiry date; never a blanket disable |
| Governance rules | Owner + **due date (SLA)** per recommendation category, with grace period during the pilot |
| Export | Continuous export of recommendations, secure score, and attack paths to Log Analytics or Event Hubs |

## Use case 1 — Enable Defender for Cloud and Foundational CSPM

*Turn Defender for Cloud on for the lab subscription so the **Microsoft cloud security benchmark** starts assessing every resource, then write down the **secure score** you started at — without a baseline you can't prove any of the later work moved the needle.*

### Preconfig

An Azure subscription you own (**Owner** or **Contributor**), and the lab resources from [Generate lab data](#generate-lab-data). Confirm the `Microsoft.Security` resource provider is registered on the subscription.

### Configure

=== "Azure portal"

    1. Sign in to the [Azure portal](https://portal.azure.com) and search for **Microsoft Defender for Cloud**.
    2. Opening the blade for the first time enables **Foundational CSPM** and assigns **MCSB** automatically, and starts the **30-day trial**.
    3. Go to **Environment settings** → select your subscription → confirm the **Foundational CSPM** row shows **On**.
    4. Leave all paid plans **Off** for now — use case 2 turns on Defender CSPM deliberately.
    5. Go to **Defender for Cloud** → **Overview** and note the **secure score** percentage and points.
    6. Open **Recommendations** and sort by **Risk level** to see what your lab resources triggered.

=== "Azure CLI"

    ```bash
    # Register the provider (idempotent) and confirm the current plan state.
    az provider register --namespace Microsoft.Security

    # List the pricing/plan state for the subscription.
    az security pricing list --query "value[].{plan:name, tier:pricingTier}" -o table
    ```

=== "PowerShell"

    ```powershell
    # Confirm which Defender plans are on for this subscription.
    Get-AzSecurityPricing | Select-Object Name, PricingTier | Sort-Object Name

    # Capture a secure-score baseline you can compare against later.
    Get-AzSecuritySecureScore | Select-Object DisplayName, Score
    ```

### Validate

1. **Overview** shows a populated **secure score**, an **asset inventory** count, and active recommendations. Record the score and date.
2. **Recommendations** lists at least the storage and network findings from the lab-data table above.
3. **Regulatory compliance** shows **Microsoft cloud security benchmark** assigned with pass/fail controls.
4. **Environment settings → your subscription** shows Foundational CSPM **On** and all paid plans **Off**.

!!! success "What 'good' looks like"
    You have a dated secure-score baseline, MCSB assessing every resource in the subscription, and a recommendation list that visibly reflects the misconfigurations you deliberately created.

---

## Use case 2 — Enable the Defender CSPM plan and its components

*Foundational CSPM tells you a VM is missing patches; it can't tell you that this **specific** VM is internet-exposed, holds a key to a storage account with customer data, and therefore sits on an exploitable path. Turn on **Defender CSPM** and its agentless components so the cloud security graph gets the data it needs.*

### Preconfig

Use case 1 complete. You need **Subscription Owner** for agentless scanning to enable properly — with anything less the plan turns on but the scanner stays off, and attack paths and security explorer won't populate with vulnerabilities. Confirm the cost model on the [pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/) before toggling.

### Configure

=== "Azure portal"

    1. **Defender for Cloud** → **Environment settings** → select the subscription.
    2. On the **Defender plans** page, toggle **Defender CSPM** to **On**.
    3. Select **Settings** on the Defender CSPM row and enable each component:
        - **Agentless scanning for machines** — software inventory, vulnerabilities, and secrets without an agent. Add **exclusion tags** here if some VMs must not be scanned.
        - **Agentless discovery for Kubernetes** — API-based discovery of cluster architecture, workload objects, and setup; required for Kubernetes inventory, identity and network exposure detection, and for attack path analysis.
        - **Agentless container vulnerability assessment** — vulnerability management for images in your container registries.
        - **Sensitive data discovery** — agentless, smart-sampling discovery of managed data resources containing sensitive data, integrated with Purview sensitive information types and labels.
        - **Permissions Management (CIEM)** — leave for the [CIEM lab](ciem.md), which covers it end to end.
    4. Select **Continue** → **Save**.

=== "PowerShell"

    ```powershell
    # Enable Defender CSPM and its agentless extensions in one call.
    # Note: enabling the plan without -Extension does NOT enable the agentless extensions.
    Set-AzSecurityPricing -Name "CloudPosture" -PricingTier "Standard" -Extension '[{"name":"SensitiveDataDiscovery","isEnabled":"True","additionalExtensionProperties":null},{"name":"ContainerRegistriesVulnerabilityAssessments","isEnabled":"True","additionalExtensionProperties":null},{"name":"AgentlessDiscoveryForKubernetes","isEnabled":"True","additionalExtensionProperties":null},{"name":"AgentlessVmScanning","isEnabled":"True","additionalExtensionProperties":null}]'

    # Confirm the plan state.
    Get-AzSecurityPricing -Name "CloudPosture" | Format-List Name, PricingTier, Extensions
    ```

!!! warning "Scripted enablement and extensions"
    Microsoft documents that for **CloudPosture**, enabling the plan through the cmdlet **does not** enable the agentless extensions unless you pass them explicitly. For fleet-wide rollout use Azure Policy definitions or the scripts in the [Microsoft Defender for Cloud community repository](https://github.com/Azure/Microsoft-Defender-for-Cloud) rather than clicking through each subscription.

### Validate

1. **Environment settings → subscription** shows **Defender CSPM: On**, and its **Settings** blade shows every component **On**.
2. Wait for the first agentless scan (allow several hours). Then open **Inventory** and select the lab VM — a **software inventory** and **vulnerability findings** appear with no agent installed.
3. **Cloud security explorer** and **Attack path analysis** menu items are now available in the Defender for Cloud menu.
4. If you enabled sensitive data discovery, storage resources start showing a **sensitive data** classification in inventory.

!!! success "What 'good' looks like"
    The lab VM shows vulnerabilities discovered agentlessly, and the cloud security graph pages (explorer, attack paths) load instead of prompting you to enable the plan.

---

## Use case 3 — Security policies, custom recommendations and regulatory compliance

*MCSB is a good default, but your auditor asks about **ISO/IEC 27001:2022** or **PCI DSS v4.0.1**, and your platform team has one internal rule no benchmark covers (for example "every resource must carry a `CostCenter` tag"). Assign the standard you actually report against and add the one control that's genuinely yours.*

### Preconfig

At least one **paid plan** enabled on the subscription (use case 2 satisfies this) — non-default standards require it. You need **Owner** or **Policy Contributor** to assign a standard. Decide the standard **before** you start: assigning five frameworks on day one produces a wall of red nobody triages.

### Configure

=== "Azure portal"

    **Assign a regulatory compliance standard**

    1. **Defender for Cloud** → **Regulatory compliance** → **Manage compliance policies**.
    2. Select the scope. Choose the **highest applicable scope** (management group, AWS management account, GCP organization) so compliance data aggregates across nested resources.
    3. Select **Security policies**.
    4. Find the standard you need — for example **ISO/IEC 27001:2022**, **PCI DSS v4.0.1**, **NIST CSF v2.0**, **CIS Azure Foundations v2.1.0**, **SOC 2023**, or **EU 2022 2555 (NIS2)** — and toggle it **On**.
    5. Return to **Regulatory compliance**; the standard appears as a new tab with per-control pass/fail once relevant resources are assessed.

    **Customize the security policy / add a custom recommendation**

    1. **Environment settings** → select the scope → **Security policies**.
    2. Open the **Microsoft cloud security benchmark** to review its controls; disable individual policy definitions only with a documented reason.
    3. Select **Create** → **Custom recommendation** to define your own assessment (KQL-based for Azure, AWS, and GCP), give it a severity and remediation steps, and attach it to a **custom standard**.
    4. Assign the custom standard to the same scope.

    **Record an exemption instead of suppressing**

    1. **Recommendations** → open a recommendation → **Take action** → **Exempt**.
    2. Choose the scope, category (**mitigated** or **waiver**), justification, and an **expiry date**.

!!! note "Standards need matching resources"
    If you assign a standard but the scope holds no resources it applies to, the standard won't appear on the regulatory compliance dashboard. Assess after the lab resources exist, not before.

### Validate

1. **Regulatory compliance** shows both **MCSB** and your added standard, each with controls in passed/failed state.
2. Drill into one failed control and confirm it lists the **affected lab resources** and links to the underlying recommendation.
3. Your **custom recommendation** appears in **Recommendations** filtered by your custom standard.
4. The exemption you created shows on the recommendation as **Exempted**, with the justification and expiry visible.
5. Download evidence: **Regulatory compliance** → **Download report** (PDF/CSV) or **Audit reports**.

!!! success "What 'good' looks like"
    One authoritative benchmark (MCSB) plus one reportable standard, a working custom control, and every suppression expressed as a time-boxed exemption with a named justification.

---

## Use case 4 — Attack path analysis and cloud security explorer

*You have 400 recommendations and a two-person team. Use **attack path analysis** to find the handful of findings that form a real path from the internet to something that matters, and the **cloud security explorer** to ask the graph direct questions like "which internet-exposed VMs can reach a storage account with sensitive data?"*

### Preconfig

**Defender CSPM** enabled with **agentless scanning** on (use case 2), and the lab VM exposed on port 22 from [Generate lab data](#generate-lab-data). Required roles for viewing: **Security Reader**, **Security Admin**, **Reader**, **Contributor**, or **Owner**. Allow several hours after enablement for the graph to build.

### Configure

=== "Azure portal"

    **Attack path analysis**

    1. **Microsoft Defender for Cloud** → **Attack path analysis**.
    2. Paths are organized by **risk level**, determined by a context-aware risk-prioritization engine that weighs each resource's risk factors.
    3. Open a path to see the visual chain — internet exposure at the entry point through to the business-critical target.
    4. Select a node to see the **recommendations you must resolve** to break the path, and remediate from there.

    **Cloud security explorer**

    1. **Microsoft Defender for Cloud** → **Cloud security explorer**.
    2. Start from a **built-in query template**, or build your own: choose a resource type, add conditions (internet exposed, has vulnerabilities, contains sensitive data), then add a relationship (can authenticate to, has permission to, routes traffic to).
    3. Useful lab queries:
        - Virtual machines that are **internet exposed** **and** have **high-severity vulnerabilities**.
        - Storage accounts that **allow public access** **and** **contain sensitive data**.
        - Identities that **can access** an internet-exposed compute resource.
    4. Save a query you'll re-run, and export results for the remediation backlog.

!!! note "An empty attack path page isn't a bug"
    Attack paths now focus on **real, externally driven and exploitable** threats rather than broad scenarios, so the page can legitimately be empty. If you expect paths and see none, confirm agentless scanning is enabled and that enough time has passed for the graph to populate.

### Validate

1. At least one **attack path** appears involving the lab VM (internet-exposed management port) or the public storage account — or the explorer returns those resources for the equivalent query.
2. Selecting a path lists the **specific recommendations** that would break it.
3. Remediate one of them (for example, restrict the NSG rule for port 22 to your IP) and confirm within the next assessment cycle that the path disappears or drops in risk level.
4. A saved cloud security explorer query returns the expected lab resources when re-run.

!!! success "What 'good' looks like"
    You can point at a short, ranked list of paths and say "these are the fixes that actually reduce breach risk this sprint" — instead of triaging hundreds of equal-looking recommendations.

---

## Use case 5 — Governance rules and workflow automation

*A recommendation with no owner and no date is a wish. Create a **governance rule** that automatically assigns the storage findings to the platform team with a **7-day SLA**, then wire **workflow automation** and **continuous export** so the ticket and the SIEM record happen without anybody remembering to do it.*

### Preconfig

**Defender CSPM** enabled (governance is a Defender CSPM capability). **Security Admin** on the scope. A **Log Analytics workspace** or **Event Hubs namespace** for export, and — if you want ticketing or email — an **Azure Logic App** you can trigger. Agree the owner email addresses and SLA days before you configure anything.

### Configure

=== "Azure portal"

    **Governance rule**

    1. **Environment settings** → select the scope → **Governance rules** → **Create governance rule**.
    2. Name the rule and set the **scope** (subscription, or management group for fleet-wide).
    3. Choose which recommendations it applies to — **by recommendation category** (recommended, so current *and future* individual recommendations of that type are covered) or by **severity**.
    4. Set the **owner**: a specific email address, or **by resource tag** (for example the `Owner` tag on the resource) so ownership follows the estate.
    5. Set the **remediation timeframe** — the number of days before a recommendation is marked **overdue** — and optionally a **grace period** during which overdue items don't affect secure score.
    6. Turn on **owner notification** and **weekly digest to owners and their manager**.

    **Workflow automation**

    1. **Defender for Cloud** → **Workflow automation** → **Add workflow automation**.
    2. Trigger on **Security recommendations**, **Security alerts**, or **Regulatory compliance assessments**, filtered by severity or by specific recommendation.
    3. Select the **Logic App** to run — for example post to a Teams channel, open a ServiceNow incident, or email the owner.
    4. You can also trigger a Logic App from a single recommendation: **Recommendations** → open one → **Take action** → **Workflow automation**.

    **Continuous export**

    1. **Environment settings** → select the scope → **Continuous export**.
    2. Choose the target: **Log Analytics workspace** or **Event hub** (for a third-party SIEM/SOAR).
    3. Select the data types: **security recommendations** (with severity and findings), **secure score** (and controls), **security alerts**, **regulatory compliance**, and **attack paths**.
    4. Choose **streaming** as data changes, or **scheduled snapshots** (for example weekly compliance snapshots).
    5. For fleet-wide rollout, deploy continuous export at scale with the **Azure Policy** `DeployIfNotExists` templates instead of configuring each subscription.

!!! warning "Target categories, not individual recommendation keys"
    Grouped recommendations are **deprecated on 31 July 2026**. Governance rules, exemptions, and continuous export still work, but you should scope them to a **recommendation category** so every current and future individual recommendation of that type is included. Review any scripts that reference a grouped recommendation key.

### Validate

1. Open a recommendation covered by the rule — **Take action** now shows an assigned **owner** and **due date**.
2. **Governance report** (Defender for Cloud → **Governance**) shows items grouped by owner with on-time, due, and overdue counts.
3. Trigger the automation: change the state of an in-scope recommendation and confirm the Logic App run history shows a successful execution, and the notification/ticket arrived.
4. In Log Analytics, query the exported data:

    ```kusto
    // Recommendations exported by continuous export in the last day.
    SecurityRecommendation
    | where TimeGenerated > ago(1d)
    | summarize Count = count() by RecommendationName, RecommendationSeverity, RecommendationState
    | order by Count desc
    ```

5. Confirm the `SecurityAlert` and `SecurityRecommendation` tables are populated in the destination workspace (the workspace needs the **Security and Audit** or **SecurityCenterFree** solution for the data to be visible).

!!! success "What 'good' looks like"
    Every high-severity recommendation in scope has a named owner and a due date, the governance report shows a shrinking overdue count, and your SIEM receives posture data without anybody exporting a CSV.

---

## Use case 6 — Multicloud posture, DevOps security and AI-SPM

*Your estate isn't only Azure. Connect an **AWS account** and a **GCP project** so the same recommendations, standards, and attack paths cover them, connect a **repository** so IaC misconfigurations are caught before deployment, and turn on **AI security posture management** for the generative-AI workloads your developers just shipped.*

### Preconfig

**Contributor** on the Azure subscription that will hold the security connectors, plus administrative access in AWS (to run CloudFormation) and GCP (to run the `gcloud` script). For DevOps, you need permission to install the connector app in the Azure DevOps organization, GitHub organization, or GitLab group. If you intend to enable CIEM during onboarding, the onboarding user also needs the **Security Admin** role and `Application.ReadWrite.All` for the tenant.

### Configure

=== "AWS"

    1. **Environment settings** → **Add environment** → **Amazon Web Services**.
    2. Enter a connector name, choose the Azure subscription/resource group/location, and select **single account** or **AWS Organization** (management account) onboarding.
    3. **Select plans** — enable **Defender CSPM**; add Servers, Containers, and Databases as needed.
    4. **Configure access** — choose **Default access** (permissions for current and future capabilities) or **Least privilege access** (only what's needed today).
    5. Run the generated **CloudFormation template** (Stack or Terraform) in AWS, then tick the confirmation checkbox.
    6. **Review and generate** → **Create**.
    7. The **AWS CSPM** default standard is assigned automatically; add further standards (for example **CIS AWS Foundations v3.0.0**, **AWS Well Architected Framework 2024**) from the compliance dashboard.

=== "GCP"

    1. **Environment settings** → **Add environment** → **Google Cloud Platform**.
    2. Choose the Azure subscription, resource group, and location for the connector, and a **scan interval** (4, 6, 12, or 24 hours).
    3. Enter the **project number and project ID** for a single project, or the **organization ID** (with any excluded projects/folders) for organization-wide onboarding.
    4. **Select plans**, then **Configure access** and choose **Default** or **Least privilege access**.
    5. Run the generated **`gcloud`** script (or Terraform) in GCP. It creates a workload identity pool, per-plan workload identity providers, service accounts, and project-level policy bindings — no long-lived keys are stored.
    6. Ensure these APIs are enabled on the project (or the management project for organization onboarding): `iam.googleapis.com`, `sts.googleapis.com`, `cloudresourcemanager.googleapis.com`, `iamcredentials.googleapis.com`, `compute.googleapis.com`.
    7. The **GCP CSPM** default standard is assigned automatically; add **CIS GCP Foundations v3.0** or others as required.

=== "DevOps"

    1. **Environment settings** → **Add environment** → **Azure DevOps**, **GitHub**, or **GitLab**.
    2. Authorize the connector and select the organizations/groups and repositories to onboard. Only **one instance** of a given GitHub organization should be onboarded per Azure tenant.
    3. Wait for discovery — DevOps resources such as repositories and builds can take up to **8 hours** to appear in **Inventory** and on the **DevOps security** page.
    4. Configure the scanning workflow in the pipeline (for example the Microsoft Security DevOps **GitHub action** or Azure DevOps extension) so IaC, secret, and dependency findings flow back.
    5. Turn on **pull request annotations** so developers see findings in the PR itself.

    Advanced code-to-cloud capabilities — code-to-cloud mapping, contextualization in the security explorer and attack paths, and PR annotations for IaC findings — require the paid **Defender CSPM** plan; the free plan provides basic recommendations.

=== "AI-SPM"

    1. AI security posture management ships with the **Defender CSPM** plan — no separate toggle for Azure.
    2. Go to **Recommendations** and filter for AI resources, or open **Attack path analysis** and look for paths involving AI endpoints.
    3. Review the discovered **AI bill of materials (AI BOM)** — application components, data, and AI artifacts from code to cloud.
    4. Act on the two highest-value signals: **externally reachable AI endpoints** (enforce strong authentication) and **overprivileged identities attached to AI workloads** (see the [CIEM lab](ciem.md)).
    5. For an **AWS** account that is already connected with Defender CSPM and **Least privilege access**, you must reconfigure the connector permissions before AI-SPM works: select the connector → **Configure access** → keep **Least privilege access** → re-run the onboarding steps to finish configuration.

### Validate

1. **Environment settings** lists the AWS account and GCP project as **connected**, with Defender CSPM **On**.
2. **Inventory** shows AWS and GCP resources alongside Azure resources, and **Recommendations** now includes AWS/GCP findings.
3. **Regulatory compliance** shows the **AWS CSPM** and **GCP CSPM** default standards.
4. The **DevOps security** page lists your repositories with IaC/secret findings, and a test pull request with a deliberate misconfiguration receives an annotation.
5. **Cloud security explorer** returns results across all three clouds for a query such as "compute resources exposed to the internet with high-severity vulnerabilities".

!!! success "What 'good' looks like"
    One recommendation list, one secure score, and one attack-path view spanning Azure, AWS, GCP, and your pipelines — with a developer seeing the finding in the PR before it ever becomes a cloud misconfiguration.

## Extensibility

- **Microsoft Sentinel / SIEM** — stream recommendations, alerts, secure score, compliance state, and attack paths through **continuous export** to a Log Analytics workspace or Event Hubs, or use the [export to SIEM](https://learn.microsoft.com/azure/defender-for-cloud/export-to-siem) path for third-party platforms. See the [Sentinel module](../../sentinel/index.md).
- **Azure Logic Apps** — workflow automation triggers on recommendation, alert, or compliance-assessment changes to notify, ticket, or auto-remediate.
- **ServiceNow** — the built-in ServiceNow integration (Defender CSPM) creates and tracks tickets for recommendations in the ITSM tool your operations team already lives in.
- **Azure Policy** — the engine behind security standards; use `DeployIfNotExists` policies to roll out continuous export and plan configuration at scale.
- **Microsoft Purview** — sensitive data discovery in Defender CSPM uses Purview **sensitive information types** and labels; pair cloud-resource posture with data posture in [Purview DSPM](../../purview/data-security/dspm.md).
- **Defender for Cloud CIEM** — the identity dimension of the same graph; see the [CIEM lab](ciem.md).
- **Defender for Cloud CWPP** — posture findings tell you where to prioritize runtime protection; see the [CWPP labs](cwpp/index.md).
- **REST API and IaC** — create AWS and GCP security connectors programmatically with the Security Connectors REST API, and manage plans with `Set-AzSecurityPricing`.

### Integration requirements

| Integration | Requirement |
|---|---|
| Sentinel / SIEM streaming | Continuous export to Log Analytics or Event Hubs; **Security Admin** or **Owner** on the resource group and write permissions on the target |
| Logic Apps workflow automation | An Azure Logic App in the same tenant; permission to create workflow automation on the scope |
| ServiceNow integration | **Defender CSPM** plan (Azure, AWS, GCP) |
| Azure Policy at-scale export | Permission to assign policies (`DeployIfNotExists`) |
| Purview sensitive data discovery | **Defender CSPM** plan with sensitive data discovery enabled; GCP supports Cloud Storage only |
| CIEM (Permissions Management) | **Defender CSPM** plan + **Security Admin**; AWS needs CloudTrail ingestion, GCP needs Cloud Logging ingestion |
| CWPP plans | Enabled per subscription/account; some recommendations are plan-specific |
| DevOps code-to-cloud context | Paid **Defender CSPM** plan; repository connector for Azure DevOps, GitHub, or GitLab |
| Attack paths & cloud security explorer | **Defender CSPM** with **agentless scanning** enabled by a **Subscription Owner** |

## Industry use cases

=== "Financial services"

    Assign **PCI DSS v4.0.1** alongside MCSB for the cardholder-data subscriptions and **SWIFT CSCF** for payment infrastructure, then use governance rules with a **short SLA on high-severity findings** and weekly compliance snapshots exported for the audit trail regulators will ask for.

=== "Telecommunication"

    Run posture across a very large, fast-changing estate: enable Foundational CSPM at the **management group** so every new subscription is assessed on creation, use **cloud security explorer** to find internet-exposed subscriber-data stores, and tag-based governance so findings route to the owning product team automatically.

=== "Public sector & SOE"

    Report against **ISO/IEC 27001:2022**, **NIST SP 800-53 R5**, or **CMMC Level 2 v2.0**, export weekly compliance snapshots for oversight bodies, and use **exemptions with documented justification and expiry** rather than disabled rules so every deviation is auditable.

=== "Energy & resources"

    Protect the IT side of OT-adjacent estates: prioritize **attack paths** that reach engineering workstations or historian databases, enable agentless scanning so plant-adjacent VMs are assessed without installing agents, and keep remediation windows aligned to maintenance outages via governance grace periods.

=== "Manufacturing & conglomerates"

    Standardize one benchmark (MCSB) across many business units and clouds, connect each BU's **AWS accounts and GCP projects**, and use the **governance report per owner** so each subsidiary's IT team sees only its own overdue items while group security sees the consolidated score.

## Change management & rollout

Never enable paid plans across the whole tenant on day one. Posture rollout has two distinct risks: an unexpected **bill** and an unmanageable **backlog** of findings. Roll out in waves so both stay controlled.

| Phase | What you do | Who's affected | Move on when… |
|---|---|---|---|
| **1. Pilot** | Enable Foundational CSPM broadly (free) and **Defender CSPM on one subscription**. Baseline the score, review the recommendation volume, and estimate cost with the cost calculator. | One subscription and its owners | You understand the cost per resource and the top 10 recommendation types |
| **2. Expand** | Add production subscriptions in waves. Assign the one regulatory standard you report against. Create governance rules **with a grace period** so nothing goes overdue while teams learn. | Platform and app teams | Owners are acknowledging items and the overdue count is stable |
| **3. Tenant-wide** | Enable at the **management group** so new subscriptions inherit plans. Connect AWS, GCP, and DevOps. Remove the grace period and enforce SLAs. | Everyone with cloud resources | Secure score is trending up and compliance controls are majority-passing |
| **4. Operate** | Review attack paths weekly, governance report monthly, compliance snapshots quarterly. Re-review exemptions before they expire. Re-baseline the score each quarter. | Ongoing | — |

!!! tip "Least-disruption levers"
    - **Start in a safe mode:** Foundational CSPM is free and read-only — get full visibility everywhere before you turn on a single paid plan.
    - **Communicate first:** tell resource owners that governance rules will assign them items with due dates, and show them the report before the first email lands.
    - **Keep a rollback path:** plans can be toggled off per subscription at any time, and governance rules can be disabled without deleting them; use a grace period instead of removing the rule.
    - **Log the change:** record every plan enablement, standard assignment, and exemption (with justification and expiry) in your change-management system.

## Summary & golden rules

- **Assess everywhere for free first.** Foundational CSPM costs nothing — there is no good reason for a subscription to be unassessed. Pay for Defender CSPM where the context (attack paths, agentless scanning, CIEM) earns its keep.
- **Prioritize by attack path, not by count.** A ranked list of exploitable paths beats a thousand equal-severity recommendations every time.
- **A finding without an owner and a date will not be fixed.** Governance rules, scoped to recommendation categories, are what turn posture into operations.
- **Exempt, don't suppress.** Every deviation should be an exemption with a justification, an owner, and an expiry — that is also exactly what an auditor wants to see.

## Sources

- [What is Microsoft Defender for Cloud?](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-cloud-introduction)
- [What is Cloud Security Posture Management (CSPM)?](https://learn.microsoft.com/azure/defender-for-cloud/concept-cloud-security-posture-management)
- [Protect your resources with Defender CSPM](https://learn.microsoft.com/azure/defender-for-cloud/tutorial-enable-cspm-plan)
- [Connect your Azure subscriptions](https://learn.microsoft.com/azure/defender-for-cloud/connect-azure-subscription)
- [Microsoft cloud security benchmark in Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/concept-regulatory-compliance)
- [Regulatory compliance standards in Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/concept-regulatory-compliance-standards)
- [Assign regulatory compliance standards](https://learn.microsoft.com/azure/defender-for-cloud/assign-regulatory-compliance-standards)
- [Improve regulatory compliance](https://learn.microsoft.com/azure/defender-for-cloud/regulatory-compliance-dashboard)
- [Secure score in Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/secure-score-security-controls)
- [Security policies in Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/security-policy-concept)
- [Create custom recommendations and security standards](https://learn.microsoft.com/azure/defender-for-cloud/create-custom-recommendations)
- [Review security recommendations](https://learn.microsoft.com/azure/defender-for-cloud/review-security-recommendations)
- [Exempt a resource from recommendations](https://learn.microsoft.com/azure/defender-for-cloud/exempt-resource)
- [Transition from grouped to individual recommendations](https://learn.microsoft.com/azure/defender-for-cloud/transition-grouped-individual-recommendations)
- [Security explorer and attack paths](https://learn.microsoft.com/azure/defender-for-cloud/concept-attack-path)
- [Identify and remediate attack paths](https://learn.microsoft.com/azure/defender-for-cloud/how-to-manage-attack-path)
- [Build queries with cloud security explorer](https://learn.microsoft.com/azure/defender-for-cloud/how-to-manage-cloud-security-explorer)
- [Risk prioritization in Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/risk-prioritization)
- [Agentless machine scanning](https://learn.microsoft.com/azure/defender-for-cloud/concept-agentless-data-collection)
- [Agentless container posture in Defender CSPM](https://learn.microsoft.com/azure/defender-for-cloud/concept-agentless-containers)
- [Prepare for sensitive data discovery](https://learn.microsoft.com/azure/defender-for-cloud/concept-data-security-posture-prepare)
- [AI security posture management](https://learn.microsoft.com/azure/defender-for-cloud/ai-security-posture)
- [Governance rules](https://learn.microsoft.com/azure/defender-for-cloud/governance-rules)
- [Workflow automation](https://learn.microsoft.com/azure/defender-for-cloud/workflow-automations)
- [Continuous export of alerts and recommendations](https://learn.microsoft.com/azure/defender-for-cloud/benefits-of-continuous-export)
- [Set up continuous export in the Azure portal](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export)
- [Set up continuous export with Azure Policy](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export-azure-policy)
- [ServiceNow integration](https://learn.microsoft.com/azure/defender-for-cloud/integration-servicenow)
- [Connect your AWS account](https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-aws)
- [Connect your GCP project](https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-gcp)
- [Overview of Defender for Cloud DevOps security](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-devops-introduction)
- [DevOps security support and prerequisites](https://learn.microsoft.com/azure/defender-for-cloud/devops-support)
- [Set-AzSecurityPricing (Az.Security)](https://learn.microsoft.com/powershell/module/az.security/set-azsecuritypricing)
- [Check the status of your free trial](https://learn.microsoft.com/azure/defender-for-cloud/free-trial)
- [Defender for Cloud cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator)
