---
title: Defender for Resource Manager
description: >-
  Microsoft Defender for Resource Manager — detect threats against the Azure
  control plane, including suspicious ARM operations, exploitation toolkits
  such as MicroBurst and PowerZure, and lateral movement to the data plane.
---

# Microsoft Defender for Resource Manager

*Watch the Azure management layer itself — detect suspicious control-plane operations and exploitation toolkits, reduce the blast radius, and automate the response, all on this page.*

## Lab details

| Level | Audience | Estimated time | What you'll build |
|---|---|---|---|
| 200 · Intermediate | Cloud security engineer / Azure platform owner | ~2.5 hrs (all 4 surfaces) | A monitored Azure control plane: the Defender plan enabled, a mapped alert surface with MITRE tactics, least-privilege RBAC and Conditional Access on the Azure management app, activity-log integration, and alerts flowing to Defender XDR and Microsoft Sentinel |

!!! info "Complexity: Low–Medium · Est. time: ~2.5 hrs total (all 4 surfaces) · ~15 min for the first protected subscription"
    This is the **cheapest plan to switch on and the hardest one to act on well**. Enabling takes minutes; the value comes from cutting standing privilege, gating the management plane with Conditional Access, and building a triage path for a queue that is mostly *"unusual, but possibly legitimate"*.

!!! warning "Plan cost, billing unit, and preview alerts"
    Defender for Cloud plans are enabled **per subscription** and billed on **consumption**, not per user. Microsoft Defender for Resource Manager is *"billed as shown on the pricing page"* — see the [Defender for Cloud pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/) and model it with the [Defender for Cloud cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator). Several detections in this plan — including the *Suspicious invocation of a high-risk operation* family and *Suspicious Azure role assignment detected* — are marked **(Preview)** in the [alerts reference](https://learn.microsoft.com/azure/defender-for-cloud/alerts-resource-manager); the [Azure Preview Supplemental Terms](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) apply to them.

## Why this matters

Every other control you deploy sits *inside* Azure Resource Manager. An attacker who reaches the management layer doesn't need to break your network — they can assign themselves a role, disable antimalware, run a script through a VM extension, or list every key vault secret with a documented API call. Because the cloud management layer is connected to all your cloud resources, Microsoft recommends security operations teams **monitor the resource management layer closely** — and this plan is the detection built for exactly that.

## Overview video

<div class="video-embed">
<iframe src="https://www.youtube-nocookie.com/embed/LW8tGt9GvGg" title="Microsoft Mechanics: Management Groups, Policy, and Blueprints in Azure Governance" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p class="video-caption"><strong>▶ Watch — Management groups, policy, and the Azure management layer</strong><br>Microsoft Mechanics · 14:36 — How the Resource Manager control plane is organised — management groups, subscriptions, role assignments, and policy — which is the hierarchy you enable this plan across and the surface every Defender for Resource Manager alert describes.</p>

## Introduction

**Microsoft Defender for Resource Manager** automatically monitors the resource management operations in your organization, whether they're performed through the **Azure portal, Azure REST APIs, Azure CLI, or other Azure programmatic clients**. Defender for Cloud runs advanced security analytics over those operations, detects threats, and alerts you about suspicious activity.

```mermaid
flowchart LR
    P[Azure portal] --> ARM["Azure Resource Manager<br/>consistent management layer"]
    R[Azure REST APIs] --> ARM
    C[Azure CLI] --> ARM
    O["Other programmatic clients<br/>SDKs · PowerShell · toolkits"] --> ARM
    ARM --> RES["Azure resources<br/>compute · storage · key vault · network"]
    ARM --> DFRM["Defender for Resource Manager<br/>advanced security analytics"]
    DFRM --> T1["Suspicious resource<br/>management operations"]
    DFRM --> T2["Exploitation toolkits<br/>MicroBurst · PowerZure · NetSPI"]
    DFRM --> T3["Lateral movement<br/>management layer to data plane"]
    T1 --> ALR["Security alerts<br/>mapped to MITRE tactics"]
    T2 --> ALR
    T3 --> ALR
    ALR --> XDR["Defender for Cloud<br/>Defender XDR · Sentinel"]
```

!!! tip "Control plane, not data plane"
    This plan watches **what was asked of Azure**, not what happened inside a VM or a container. Pair it with the workload plans — the alert that says *keys were extracted from a key vault via ARM* is far more actionable when [Defender for Key Vault](key-vault.md) is also on.

## Core concepts

| Term | What it means |
|---|---|
| **Azure Resource Manager (ARM)** | The [deployment and management service for Azure](https://learn.microsoft.com/azure/azure-resource-manager/management/overview) — the layer that creates, updates, and deletes resources |
| **Control plane** | Operations *about* resources (create, assign role, run extension, list keys) |
| **Data plane** | Operations *inside* resources (read a blob, query a database, get a secret's value) |
| **Lateral movement** | Using management-layer access to reach the resource data plane |
| **Exploitation toolkit** | Automated offensive tooling such as **MicroBurst**, **PowerZure**, or **NetSPI** techniques, detected by analysing ARM operations |
| **Elevate Access** | The tenant-level operation that grants an administrator access across all subscriptions — rarely legitimate, always worth an alert |
| **MITRE ATT&CK tactic** | Each alert is mapped to a tactic (Privilege Escalation, Credential Access, Persistence, Lateral Movement, Defense Evasion, Execution, Impact) |
| **Activity log** | The Azure record of control-plane operations — the corroborating evidence for every alert in this plan |
| **Suppression rule** | A scoped rule that removes known-benign alert noise without disabling the detection |

## Prerequisites

=== "Licensing"

    - **Microsoft Defender for Resource Manager** is billed as shown on the [Defender for Cloud pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/); estimate with the [cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator).
    - **Defender for Cloud** enabled on the subscription — see [Enable enhanced security features](https://learn.microsoft.com/azure/defender-for-cloud/connect-azure-subscription).
    - Check plan availability per cloud in the [Defender for Cloud support matrix](https://learn.microsoft.com/azure/defender-for-cloud/support-matrix-defender-for-cloud).
    - Conditional Access on the Azure management plane (Use case 3) requires **Microsoft Entra ID P1** or higher.

=== "Roles"

    - **Subscription Owner** or **Contributor** — to turn the Defender plan on or off in **Environment settings**.
    - **Security Admin** — to create suppression rules and configure automation.
    - **User Access Administrator** or **Owner** — to change role assignments during Use case 3.
    - **Conditional Access Administrator** (or Security Administrator) in Microsoft Entra — to create the management-plane policy.
    - **Security Reader** — read-only review of alerts.

=== "Scope & limits"

    - The plan is enabled at **subscription** scope. Some detections — role assignment and elevate-access anomalies — are described as **tenant**-level activity, so enable the plan consistently across subscriptions rather than on one.
    - Detection is based on **analysing Azure Resource Manager operations**; activity that never touches ARM is out of scope for this plan.
    - Exploitation toolkit coverage is documented as *"supported in certain versions"* — treat it as one signal among several, not a guarantee.
    - Many alerts are **(Preview)**; check the [alerts reference](https://learn.microsoft.com/azure/defender-for-cloud/alerts-resource-manager) for the current state before you build a hard automation on one.

=== "Before you start"

    - Export your current **role assignments** at subscription and management-group scope — you cannot reduce privilege you haven't measured.
    - Identify the **break-glass accounts** that must be excluded from any Conditional Access policy you create.
    - Confirm the **Azure activity log** is exported to a Log Analytics workspace the SOC can query.
    - Identify legitimate **automation service principals** (CI/CD, IaC pipelines, cost tooling) so their high-volume ARM activity isn't mistaken for an attack.

## What you'll accomplish

By the end of this lab you will:

- [x] Enable **Microsoft Defender for Resource Manager** on a subscription
- [x] Map the **alert surface** — suspicious ARM operations, exploitation-toolkit detections, and their **MITRE ATT&CK** tactics
- [x] **Reduce control-plane risk** with least-privilege RBAC, Conditional Access on the Azure management app, and activity-log integration
- [x] **Investigate and automate** — triage, suppression rules, workflow automation, and Sentinel export

## Use cases covered

Each use case is one way to implement Microsoft Defender for Resource Manager, walked through as **preconfig → configure → validate**:

| # | Surface | What you configure | Time |
|---|---|---|---|
| 1 | **Plan enablement** | Defender for Resource Manager on the subscription | ~15 min |
| 2 | **Alert surface & MITRE** | Alert catalogue, toolkit detections, tactic mapping | ~40 min |
| 3 | **Control-plane risk** | Least-privilege RBAC, Conditional Access, activity log | ~50 min |
| 4 | **Investigate & automate** | Triage, suppression, automation, Sentinel export | ~45 min |

## Generate lab data

"Lab data" here is a **baseline of your current control-plane exposure** plus the activity-log pipeline the investigations depend on. These commands read your environment and set up evidence collection — they do not simulate attacks.

```bash
# Azure CLI — baseline the control plane before you change anything.
LOC="southeastasia"
RG="rg-mdc-arm-lab"
LAW="law-mdc-lab"
SUB=$(az account show --query id -o tsv)

az group create --name "$RG" --location "$LOC"
az monitor log-analytics workspace create --resource-group "$RG" \
    --workspace-name "$LAW" --location "$LOC"

# 1. Who holds privileged roles on this subscription? (the blast radius)
az role assignment list --subscription "$SUB" --include-inherited --all \
    --query "[?roleDefinitionName=='Owner' ||
              roleDefinitionName=='Contributor' ||
              roleDefinitionName=='User Access Administrator'].
             {principal:principalName, type:principalType, role:roleDefinitionName, scope:scope}" \
    -o table

# 2. Which of those are service principals rather than humans?
az role assignment list --subscription "$SUB" --all \
    --query "[?principalType=='ServicePrincipal'].{sp:principalName, role:roleDefinitionName}" \
    -o table
```

```bash
# 3. Stream the subscription activity log to Log Analytics so alerts have corroboration.
WS_ID=$(az monitor log-analytics workspace show --resource-group "$RG" \
    --workspace-name "$LAW" --query id -o tsv)

az monitor diagnostic-settings subscription create \
    --name "mdc-arm-activitylog" \
    --location "$LOC" \
    --workspace "$WS_ID" \
    --logs '[{"category":"Administrative","enabled":true},
             {"category":"Security","enabled":true},
             {"category":"Policy","enabled":true},
             {"category":"ResourceHealth","enabled":true}]'
```

!!! warning "Never run offensive tooling to 'test' this plan"
    MicroBurst, PowerZure, and NetSPI techniques are real attacker tooling. Do not run them against any environment — including your own lab — to generate alerts. Learn the surface from the [alerts reference](https://learn.microsoft.com/azure/defender-for-cloud/alerts-resource-manager) instead, and validate your **response path** with a tabletop exercise.

## Recommended policy setup

!!! tip "The alert tells you an operation was unusual — your RBAC decides how much damage it could do"
    Almost every alert in this plan describes an operation that *might* be legitimate. You cannot tune your way out of that ambiguity, but you can shrink it: the fewer identities that can perform high-risk operations at all, the more meaningful each alert becomes.

| Setting | Recommended start |
|---|---|
| Plan scope | **Every subscription in the tenant** — control-plane attacks move across subscriptions |
| Standing privilege | No permanent **Owner** or **User Access Administrator** at subscription scope; use **PIM**-eligible assignments |
| Automation identities | Purpose-scoped service principals with the narrowest role at the narrowest scope |
| Management-plane access | **Conditional Access** on the Azure management app: require phishing-resistant MFA and a compliant device |
| Elevate Access | Alert on **every** occurrence; it should be rare enough to justify a page |
| Activity log | Exported to a **Log Analytics workspace**, retained per your investigation requirement |
| Alert routing | Cloud platform team **and** SOC; continuous export to Sentinel |
| Suppression | Only for confirmed automation patterns, tightly scoped and **time-bounded** |

## Use case 1 — Enable Defender for Resource Manager on the subscription

*Your tenant has 40 subscriptions and no detection at all on the management layer — a compromised admin token today would be invisible. Turn the plan on and confirm it is active everywhere.*

### Preconfig

**Owner** or **Contributor** on the subscription, and Defender for Cloud already enabled on it ([Enable Defender for Cloud on your Azure subscription](https://learn.microsoft.com/azure/defender-for-cloud/get-started)).

### Configure

=== "Azure portal"

    1. Sign in to the [Azure portal](https://portal.azure.com) and search for **Microsoft Defender for Cloud**.
    2. In the Defender for Cloud menu, select **Environment settings**.
    3. Select the subscription you want to protect.
    4. On the **Defender plans** page, set **Resource Manager** to **On**.
    5. Select **Save**, then repeat for every subscription in the tenant.

=== "Azure CLI"

    ```bash
    # Enable the Resource Manager Defender plan on the current subscription.
    az security pricing create -n Arm --tier "standard"

    # Enable it across every subscription you can see.
    for SUB in $(az account list --query "[].id" -o tsv); do
        az account set --subscription "$SUB"
        echo "Enabling Defender for Resource Manager on $SUB"
        az security pricing create -n Arm --tier "standard"
    done

    # Confirm the state of every Defender plan on the current subscription.
    az security pricing list --query "value[].{plan:name, tier:pricingTier}" -o table
    ```

=== "PowerShell"

    ```powershell
    # Enable the Resource Manager Defender plan on the current subscription.
    Set-AzSecurityPricing -Name "Arm" -PricingTier "Standard"

    # Enable it across every subscription in the tenant.
    foreach ($sub in Get-AzSubscription) {
        Set-AzContext -SubscriptionId $sub.Id | Out-Null
        Write-Host "Enabling Defender for Resource Manager on $($sub.Name)"
        Set-AzSecurityPricing -Name "Arm" -PricingTier "Standard"
    }

    Get-AzSecurityPricing | Format-Table Name, PricingTier
    ```

### Validate

1. Reopen **Defender for Cloud → Environment settings → &lt;subscription&gt; → Defender plans** and confirm **Resource Manager** shows as **On**.
2. Run `az security pricing show -n Arm` (or `Get-AzSecurityPricing -Name "Arm"`) and confirm the tier is **Standard**.
3. Confirm coverage across the tenant with the [coverage workbook](https://learn.microsoft.com/azure/defender-for-cloud/custom-dashboards-azure-workbooks) — a single unprotected subscription is a blind spot an attacker can pivot from.
4. Confirm **Defender for Cloud → Security alerts** is reachable by the team that will triage control-plane alerts.

!!! success "What 'good' looks like"
    The plan reports **On** for every subscription, the coverage workbook shows no gaps, and a named owner has accepted the alert queue.

---

## Use case 2 — Alert surface and MITRE mapping

*A service principal that normally only deploys ARM templates suddenly lists key vault secrets and assigns itself a role — you want to recognise that pattern in the queue and know instantly which ATT&CK tactic it represents.*

### Preconfig

Use case 1 complete, read access to **Defender for Cloud → Security alerts**, and the activity-log export from [lab data](#generate-lab-data).

### Configure

=== "What the plan protects against"

    Microsoft Defender for Resource Manager protects against issues including:

    - **Suspicious resource management operations** — such as operations from malicious IP addresses, disabling antimalware, and suspicious scripts running in VM extensions.
    - **Use of exploitation toolkits** like **MicroBurst** or **PowerZure** (supported in certain versions).
    - **Lateral movement** from the Azure management layer to the Azure resources **data plane**.

    The full catalogue is on the [alerts reference page](https://learn.microsoft.com/azure/defender-for-cloud/alerts-resource-manager).

=== "Toolkit detections"

    These alerts are raised by analysing Azure Resource Manager operations in your subscription or tenant:

    | Alert | Identifier |
    |---|---|
    | *Usage of MicroBurst exploitation toolkit to run an arbitrary code or exfiltrate Azure Automation account credentials* | `ARM_MicroBurst.RunCodeOnBehalf` |
    | *MicroBurst exploitation toolkit used to execute code on your virtual machine* | `ARM_MicroBurst.AzVMBulkCMD` / `RM_MicroBurst.AzureRmVMBulkCMD` |
    | *MicroBurst exploitation toolkit used to extract keys from your Azure key vaults* | `ARM_MicroBurst.AzKeyVaultKeysREST` |
    | *MicroBurst exploitation toolkit used to extract secrets from your Azure key vaults* | `ARM_MicroBurst.AzKeyVaultSecretsREST` |
    | *Usage of NetSPI techniques to maintain persistence in your Azure environment* | `ARM_NetSPI.MaintainPersistence` |
    | *PowerZure exploitation toolkit used to elevate access from Microsoft Entra ID to Azure* | `ARM_PowerZure.AzureElevatedPrivileges` |

=== "Anomalous operation detections and MITRE tactics"

    The *Suspicious invocation of a high-risk operation* family maps one alert per ATT&CK tactic — most are marked **(Preview)**:

    | Alert | Identifier | MITRE tactic |
    |---|---|---|
    | *Suspicious invocation of a high-risk 'Execution' operation detected (Preview)* | `ARM_AnomalousOperation.Execution` | Execution |
    | *Suspicious invocation of a high-risk 'Credential Access' operation detected (Preview)* | `ARM_AnomalousOperation.CredentialAccess` | Credential Access |
    | *Suspicious invocation of a high-risk 'Persistence' operation detected (Preview)* | `ARM_AnomalousOperation.Persistence` | Persistence |
    | *Suspicious invocation of a high-risk 'Lateral Movement' operation detected (Preview)* | `ARM_AnomalousOperation.LateralMovement` | Lateral Movement |
    | *Suspicious invocation of a high-risk 'Impact' operation detected (Preview)* | `ARM_AnomalousOperation.Impact` | Impact |
    | *Suspicious invocation of a high-risk 'Lateral Movement Access' operation by a service principal detected (Preview)* | `ARM_AnomalousServiceOperation.LateralMovement` | Lateral Movement |
    | *Suspicious invocation of a high-risk 'persistence' operation by a service principal detected (Preview)* | `ARM_AnomalousServiceOperation.Persistence` | Persistence |
    | *Suspicious elevate access operation* | `ARM_AnomalousElevateAccess` | Privilege Escalation |
    | *Suspicious Azure role assignment detected (Preview)* | `ARM_AnomalousRBACRoleAssignment` | Lateral Movement, Defense Evasion |

    Read the tactic definitions in the [MITRE ATT&CK tactics section of the alerts reference](https://learn.microsoft.com/azure/defender-for-cloud/alerts-reference).

    !!! warning "Legitimate until proven otherwise — but never ignored"
        These operations are *designed to let administrators manage their environments efficiently*. The alert says the invocation was **unusual for that principal**, which can indicate the account or service principal is compromised and being used with malicious intent. Corroborate with the activity log and the change calendar before you decide.

### Validate

1. Open **Defender for Cloud → Security alerts** and filter to the **Resource Manager** resource type; confirm the queue is visible to the triage owner.
2. Pick any alert in the reference and confirm you can find the **matching activity-log entry** in your Log Analytics workspace for the same principal and time window.
3. Build a short mapping table for your SOC: alert family → MITRE tactic → first three triage questions.
4. Confirm the team can distinguish an `ARM_Anomalous*` alert (unusual, might be legitimate) from an `ARM_MicroBurst*` / `ARM_PowerZure*` alert (offensive tooling pattern) and knows that the second escalates immediately.

---

## Use case 3 — Reduce control-plane risk

*Your subscription has 14 permanent Owners, three of them service principals, and no MFA requirement on the Azure portal — before you tune a single alert, shrink what a stolen token can actually do.*

### Preconfig

Use case 1 complete, the role-assignment baseline from [lab data](#generate-lab-data), **User Access Administrator** or **Owner** to change assignments, **Conditional Access Administrator** in Microsoft Entra, and a documented **break-glass** account list.

### Configure

=== "Least-privilege RBAC"

    1. Review the privileged assignments you exported. For each one ask: *does this identity need this role, at this scope, permanently?*
    2. Replace subscription-scope **Owner** with the narrowest built-in role at the narrowest scope that still works (resource group instead of subscription; **Contributor** instead of **Owner**; a data-plane role instead of a management role).
    3. Convert the remaining privileged assignments to **PIM-eligible** so they are activated on demand, time-bound, and justified — see the [Microsoft Entra lab](../../../entra/index.md).
    4. Give each automation pipeline its **own** service principal, scoped to the resource groups it deploys into. Shared "deployment" identities with Owner across the subscription are the single biggest control-plane risk.
    5. Re-run the baseline query and diff it against the original to prove the reduction.

=== "Conditional Access for the management plane"

    1. In the [Microsoft Entra admin center](https://entra.microsoft.com), create a Conditional Access policy targeting the **Microsoft Azure Management** cloud app — this covers the Azure portal, Azure CLI, Azure PowerShell, and the ARM REST APIs.
    2. Assign it to **all users**, excluding your documented **break-glass** accounts.
    3. Grant control: require **phishing-resistant multifactor authentication**, and require a **compliant or Microsoft Entra hybrid joined device** if your operating model allows it.
    4. Create the policy in **report-only** mode first and review the impact for at least a week.
    5. Turn it **On** only after report-only shows no legitimate access being blocked.

    !!! warning "Excluding break-glass is mandatory"
        A management-plane Conditional Access policy can lock every administrator out of every subscription. Always exclude your emergency access accounts, verify they still work, and monitor their use.

=== "Activity log integration"

    ```bash
    # Confirm the subscription activity log is flowing to the workspace.
    az monitor diagnostic-settings subscription list -o table

    # Spot-check recent role assignment writes on the subscription.
    az monitor activity-log list --offset 7d \
        --query "[?contains(operationName.value,'roleAssignments/write')].
                 {when:eventTimestamp, who:caller, ip:httpRequest.clientIpAddress, status:status.value}" \
        -o table
    ```

    Use the activity log as the corroborating evidence for every alert: it tells you **who** called, **from where**, **what** they asked for, and whether it succeeded.

### Validate

1. Re-run the privileged role-assignment query and confirm the count of permanent subscription-scope **Owner** and **User Access Administrator** assignments has dropped.
2. Confirm every remaining privileged assignment is **PIM-eligible** rather than permanent, with an owner and a justification.
3. Sign in to the Azure portal as a normal administrator and confirm the Conditional Access policy is enforced; confirm a **break-glass** account still works.
4. Confirm Azure CLI and Azure PowerShell sign-ins are also subject to the policy — they use the same management app.
5. Query the workspace for `roleAssignments/write` events in the last 7 days and confirm each one maps to a known change request.

!!! success "What 'good' looks like"
    No standing subscription Owners, each pipeline on its own scoped identity, every management-plane sign-in behind phishing-resistant MFA, and an activity log you can query in seconds when an alert fires.

---

## Use case 4 — Investigate and automate

*`ARM_AnomalousElevateAccess` fires at 03:00 on a Sunday — you need the cloud platform on-call paged, the caller and source IP in the ticket, and the whole thing preserved in Sentinel next to the identity sign-in logs.*

### Preconfig

Use cases 1–3 complete, activity log exported to a **Log Analytics workspace** (ideally the one backing **Microsoft Sentinel**), and permission to create automation resources.

### Configure

=== "Triage"

    1. Open the alert in **Defender for Cloud → Security alerts**, or centrally in the [Microsoft Defender portal](https://security.microsoft.com) — Defender for Cloud [integrates with Defender XDR](https://learn.microsoft.com/azure/defender-for-cloud/concept-integration-365), so a control-plane alert can be correlated with the identity's sign-in and endpoint activity in one incident.
    2. Follow the alert's own guidance — see [Manage and respond to security alerts](https://learn.microsoft.com/azure/defender-for-cloud/manage-respond-alerts).
    3. Answer three questions from the **activity log** every time: *which principal*, *from which IP*, and *did the operation succeed*.
    4. Check the identity side: was there a risky sign-in, an impossible-travel detection, or a new device for the same principal in the same window?
    5. If the operation was malicious, revoke the principal's sessions and credentials, reverse the change (role assignment, extension, policy), and treat every resource it touched as suspect.

=== "Suppression rules"

    1. Only suppress after the operation is **confirmed** legitimate — for example a documented IaC pipeline that assigns roles as part of every deployment.
    2. Create a **[suppression rule](https://learn.microsoft.com/azure/defender-for-cloud/alerts-suppression-rules)** scoped to the specific subscription and, where the rule supports it, the specific entity.
    3. Never suppress **elevate access** or toolkit detections — the base rate of legitimate occurrences is too low to justify the blind spot.
    4. Give every rule an expiry date and review the set monthly.

=== "Workflow automation and export"

    1. In **Defender for Cloud**, use **workflow automation** to trigger a Logic App when a Resource Manager alert is created: page the cloud platform on-call, open a ticket, and attach the caller, source IP, and operation name.
    2. Keep automation **notification-first**. Automatically revoking an admin's access on a preview detection is how you cause the outage the attacker wanted.
    3. Configure **[continuous export](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export)** from **Environment settings → &lt;subscription&gt;** for security alerts and recommendations, targeting the Sentinel Log Analytics workspace (or **Event Hubs** for a third-party SIEM) — see [Stream alerts to a SIEM, SOAR, or IT Service Management solution](https://learn.microsoft.com/azure/defender-for-cloud/export-to-siem).
    4. In Sentinel, join the exported alerts to the **activity log** and **Entra sign-in logs** so one incident shows the whole chain: sign-in → token → ARM operation → resource impact.

### Validate

1. Confirm a Resource Manager alert appears in the [Microsoft Defender portal](https://security.microsoft.com) incident queue, correlated with the identity where applicable.
2. Trigger the workflow automation on a test alert and confirm the on-call is paged with caller, IP, and operation.
3. Query the Sentinel workspace and confirm exported Defender for Cloud alerts and activity-log rows for the same principal can be joined on time and caller.
4. Confirm no suppression rule covers **elevate access** or exploitation-toolkit alerts, and that every other rule has an owner and expiry.
5. Run a tabletop of the full response — page, investigate, revoke, reverse, review — and record the time to each step.

## Extensibility

- **Microsoft Sentinel / SIEM** — [continuous export](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export) and [stream to SIEM](https://learn.microsoft.com/azure/defender-for-cloud/export-to-siem) let you join control-plane alerts to identity and network telemetry. See the [Microsoft Sentinel lab](../../../sentinel/index.md).
- **Microsoft Defender XDR** — [Defender for Cloud integration](https://learn.microsoft.com/azure/defender-for-cloud/concept-integration-365) correlates the ARM operation with the identity that performed it.
- **Microsoft Entra ID** — Conditional Access, PIM, and Identity Protection decide whether the token that called ARM should ever have existed. See the [Microsoft Entra lab](../../../entra/index.md).
- **Defender for Key Vault** — toolkit alerts about keys and secrets extracted through ARM are far more actionable with the vault plan on. See the [Defender for Key Vault lab](key-vault.md).
- **Defender CSPM** — [attack path analysis](https://learn.microsoft.com/azure/defender-for-cloud/concept-attack-path) shows what an over-privileged identity could reach. See the [Defender CSPM lab](../cspm.md).
- **Other CWPP plans** — pair control-plane detection with workload detection across the estate. See the [CWPP overview](index.md).
- **Azure Policy** — deny high-risk configurations outright so the corresponding ARM call fails before the alert is needed.

### Integration requirements

| Integration | Requirement |
|---|---|
| Resource Manager alerts | Defender for Resource Manager plan enabled on the subscription |
| Corroborating evidence | Azure activity log exported to a Log Analytics workspace |
| Identity correlation | Microsoft Entra sign-in logs in the same workspace |
| Conditional Access on the management plane | Microsoft Entra ID P1 or higher |
| PIM-eligible privileged roles | Microsoft Entra ID P2 or Microsoft Entra ID Governance |
| Defender XDR incident correlation | Defender for Cloud connected to Defender XDR |
| Sentinel streaming | Continuous export configured to a Log Analytics workspace |

## Industry use cases

=== "Financial services"

    Control-plane compromise is a reportable event. Remove standing Owners, gate the Azure management app behind phishing-resistant MFA, and retain exported alerts plus activity logs for the full audit period so you can reconstruct who changed what.

=== "Telecommunication"

    Large estates with heavy automation produce constant ARM traffic. Give every pipeline its own scoped service principal so the *service principal* anomaly alerts stay meaningful, and never suppress elevate-access detections.

=== "Public sector & SOE"

    Multi-tenant and shared-services subscriptions make lateral movement across the management layer the main risk. Enable the plan on every subscription without exception, and use the coverage workbook as the evidence artifact.

=== "Energy & resources"

    A VM extension script pushed through ARM is a direct path into OT-adjacent infrastructure. Alert on extension-related operations, require change-ticket correlation for any VM extension write, and pair with endpoint detection on the machines themselves.

=== "Manufacturing & conglomerates"

    Business units hold their own subscriptions and their own admins. Standardise the plan and the Conditional Access policy at tenant level, then let each BU own remediation while a central SOC triages the alerts.

## Change management & rollout

Turning the plan on is **non-disruptive** — it observes ARM operations and changes nothing. The disruptive work is **Use case 3**: cutting standing privilege and gating the management plane with Conditional Access can lock out administrators and break pipelines. Stage those changes with report-only mode and a verified break-glass path.

| Phase | What you do | Who's affected | Move on when… |
|---|---|---|---|
| **1. Pilot** | Enable the plan on one non-production subscription; export the activity log; baseline privileged role assignments; create the Conditional Access policy in **report-only**. | Cloud platform + security team | A week of report-only data with no legitimate access blocked |
| **2. Expand** | Enable on business-unit subscriptions; move privileged roles to PIM-eligible; give each pipeline its own scoped identity; triage the first real alerts with platform owners. | Azure administrators, pipeline owners | Standing Owner count is materially reduced and pipelines still deploy |
| **3. Tenant-wide** | Enable on every subscription; turn the Conditional Access policy **On** with break-glass exclusions verified; confirm coverage in the workbook. | All Azure administrators | No uncovered subscriptions and no unexpected access failures |
| **4. Operate** | Triage alerts against the activity log, review suppression rules monthly, re-baseline role assignments quarterly, rehearse the revoke-and-reverse response. | Ongoing | — |

!!! tip "Least-disruption levers"
    - **Start in a safe mode:** enable the plan (observation only) first, and always create the management-plane Conditional Access policy in **report-only** before enforcing it.
    - **Communicate first:** tell Azure administrators and pipeline owners that management-plane sign-ins will require MFA, that privileged roles are moving to just-in-time activation, and who to contact if a deployment fails.
    - **Keep a rollback path:** the plan can be set back to the free tier per subscription (`az security pricing create -n Arm --tier "free"`), Conditional Access policies can be switched to report-only instantly, and verified break-glass accounts remain excluded at all times.
    - **Log the change:** record the subscription, plan, RBAC changes, and Conditional Access policy ID in your change-management system before enforcing anything.

## Summary & golden rules

- The **management layer is connected to every resource you own** — monitor it as closely as you monitor your endpoints.
- Most alerts describe operations that are **legitimate for administrators and devastating for attackers**; corroborate every one against the activity log and the change calendar.
- **Never suppress elevate-access or exploitation-toolkit alerts.** Their legitimate base rate is too low to justify the blind spot.
- Detection is the second control. The first is **least privilege plus Conditional Access on the Azure management app** — it decides how much an alert can possibly cost you.

## Sources

- [Overview of Microsoft Defender for Resource Manager](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-resource-manager-introduction)
- [Alerts for Resource Manager](https://learn.microsoft.com/azure/defender-for-cloud/alerts-resource-manager)
- [Security alerts reference and MITRE ATT&CK tactics](https://learn.microsoft.com/azure/defender-for-cloud/alerts-reference)
- [What is Azure Resource Manager?](https://learn.microsoft.com/azure/azure-resource-manager/management/overview)
- [Enable enhanced security features](https://learn.microsoft.com/azure/defender-for-cloud/connect-azure-subscription)
- [Enable Defender for Cloud on your Azure subscription](https://learn.microsoft.com/azure/defender-for-cloud/get-started)
- [Defender for Cloud support matrices for Azure commercial/other clouds](https://learn.microsoft.com/azure/defender-for-cloud/support-matrix-defender-for-cloud)
- [Estimate costs with the Defender for Cloud cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator)
- [Manage and respond to security alerts](https://learn.microsoft.com/azure/defender-for-cloud/manage-respond-alerts)
- [Suppress security alerts](https://learn.microsoft.com/azure/defender-for-cloud/alerts-suppression-rules)
- [Continuous export](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export)
- [Stream alerts to a SIEM, SOAR, or IT Service Management solution](https://learn.microsoft.com/azure/defender-for-cloud/export-to-siem)
- [Defender for Cloud and Microsoft Defender XDR integration](https://learn.microsoft.com/azure/defender-for-cloud/concept-integration-365)
- [Identify and remediate attack paths](https://learn.microsoft.com/azure/defender-for-cloud/concept-attack-path)
- [Azure workbooks in Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/custom-dashboards-azure-workbooks)
- [Set-AzSecurityPricing](https://learn.microsoft.com/powershell/module/az.security/set-azsecuritypricing)
