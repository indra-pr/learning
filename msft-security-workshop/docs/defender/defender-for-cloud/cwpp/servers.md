---
title: Defender for Servers
description: >-
  Microsoft Defender for Servers — protect Windows and Linux machines in Azure,
  AWS, GCP, and on-premises with the Defender for Endpoint integration,
  agentless scanning, vulnerability assessment, JIT VM access, and file
  integrity monitoring.
---

# Microsoft Defender for Servers

*Protect Windows and Linux servers across Azure, AWS, GCP, and on-premises — planned, enabled, onboarded, hardened, and validated, all on this page.*

## Lab details

| Level | Audience | Estimated time | What you'll build |
|---|---|---|---|
| 300 · Advanced | Cloud security engineer / Security operations | ~3.5–4 hrs (all 6 surfaces) | A complete Defender for Servers deployment: the right plan at the right scope, Azure/Arc/AWS/GCP machines onboarded, agentless scanning and vulnerability assessment, JIT and adaptive network hardening, file integrity monitoring, and an alert-to-response loop |

!!! info "Complexity: High · Est. time: ~3.5–4 hrs total (all 6 surfaces) · ~30 min for the first protected subscription"
    Toggling the plan on takes minutes. The time goes into **onboarding machines** (Azure Arc for anything outside Azure), waiting for agentless scans and vulnerability data to populate, and tuning JIT and network hardening so you don't lock out your own operations teams.

!!! warning "Plan-specific licensing and consumption billing"
    Defender for Servers is billed **per protected server per month**, not per user, and **Plan 1** and **Plan 2** are priced differently. Enabling the plan starts a **30-day trial period that you can't stop, pause, or extend** — plan your evaluation before you flip the switch. Use cases 1–2 and 6 apply to **Plan 1 and Plan 2**. Use cases 3, 4, and 5 (**agentless scanning**, **JIT VM access and adaptive network hardening**, **file integrity monitoring**) require **Plan 2**. **Microsoft Defender Experts for Servers** is a managed detection and response service **sold separately** from both plans. Confirm current pricing on the [Defender for Cloud pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/).

## Why this matters

Servers are where attackers land and where they stay. A stolen credential becomes an incident the moment it is used to run something on a machine — a coin miner, a credential dumper, a ransomware pre-stage. Posture management tells you a VM has a management port open to the internet; only a workload protection plan tells you that someone walked through it at 03:14 and started enumerating LSASS. Defender for Servers puts **endpoint detection and response on every server you own**, in any cloud, and correlates those detections with the rest of your Defender estate.

## Overview video

<div class="video-embed">
<iframe src="https://www.youtube-nocookie.com/embed/IG3plncC08Q" title="Microsoft Mechanics: Securing and managing your virtual machines in Azure" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p class="video-caption"><strong>▶ Watch — End-to-end protection for virtual machines in Azure</strong><br>Microsoft Mechanics · 18:59 — The VM protection story this lab builds on: hardening and update management, just-in-time administrative access, threat detection on the machine itself, and how server telemetry reaches a single investigation surface.</p>

## Introduction

**Microsoft Defender for Servers** is the Defender for Cloud plan that protects Windows and Linux machines running in Azure, AWS, GCP, and on-premises environments. It combines the **Microsoft Defender for Endpoint** integration (EDR, behavioral analytics, next-generation antimalware) with Defender for Cloud's **agentless scanning** of machine disks, **Microsoft Defender Vulnerability Management**, and hardening features such as just-in-time VM access and file integrity monitoring.

!!! note "The Log Analytics agent is gone"
    The **Log Analytics agent (MMA) retired in August 2024**. Defender for Servers features are now delivered through the **Microsoft Defender for Endpoint integration** or through **agentless scanning**, with no dependency on MMA or the Azure Monitor Agent. If you still have MMA-based file integrity monitoring, migrate it to the MDE-based solution.

```mermaid
flowchart LR
    AZ[Azure VMs & Scale Sets] --> DFS
    ARC["Azure Arc-enabled servers<br/>on-premises · AWS · GCP"] --> DFS
    DFS["Defender for Servers plan<br/>P1 or P2"] --> MDE["Defender for Endpoint integration<br/>EDR · behavioral analytics · antimalware"]
    DFS --> AGL["Agentless machine scanning (P2)<br/>software inventory · vulnerabilities<br/>secrets · malware"]
    DFS --> HARD["Hardening (P2)<br/>JIT VM access · adaptive network hardening<br/>file integrity monitoring"]
    MDE --> ALERT[Security alerts]
    AGL --> REC[Recommendations & attack paths]
    HARD --> REC
    ALERT --> XDR["Microsoft Defender portal<br/>incidents · advanced hunting"]
    ALERT --> WFA["Workflow automation<br/>Logic Apps · SIEM"]
```

## Core concepts

| Term | What it means |
|---|---|
| **Plan 1 (P1)** | Entry-level plan focused on the **endpoint detection and response** capabilities provided by the Defender for Endpoint integration, plus agent-based vulnerability scanning |
| **Plan 2 (P2)** | Everything in Plan 1 plus **agentless scanning**, premium Defender Vulnerability Management, regulatory compliance assessment, OS configuration assessment against the Microsoft cloud security benchmark, **JIT VM access**, **file integrity monitoring**, network map, and a free data ingestion benefit |
| **Defender for Endpoint integration** | The MDE extension is provisioned automatically on supported connected machines when you enable either plan; it supplies EDR, alerts, and software inventory |
| **Agentless machine scanning** | Disk-snapshot–based scanning that produces software inventory, vulnerability findings, **secrets scanning**, and **malware scanning** without installing anything on the machine (P2, or Defender CSPM) |
| **Azure Arc-enabled servers** | The projection of a non-Azure machine into Azure Resource Manager; the standard way to bring on-premises, AWS, and GCP machines into Defender for Servers |
| **Microsoft Defender Vulnerability Management (MDVM)** | The integrated vulnerability assessment engine; enabled by default on machines with the MDE extension, with premium capabilities in P2 |
| **Just-in-time (JIT) VM access** | Keeps management ports closed by default and opens them for a named user, source IP, and time window on request (P2) |
| **Adaptive network hardening** | Recommends tighter network security group rules based on actual traffic, threat intelligence, and known trusted configurations |
| **File integrity monitoring (FIM)** | Watches OS files, Windows registry keys, application software, and Linux system files for changes that might indicate an attack (P2) |
| **Defender Experts for Servers** | A **separately sold** managed detection and response service in which Microsoft analysts detect, investigate, and respond to threats on your servers across Azure, AWS, GCP, and on-premises |

## Prerequisites

=== "Licensing"

    - An **Azure subscription** with **Microsoft Defender for Cloud** available on it.
    - **Defender for Servers Plan 1** or **Plan 2** enabled — billed per protected server per month. Each plan is priced separately; see the [Defender for Cloud pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/) and estimate with the [cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator).
    - Enabling a plan starts a **30-day trial** that can't be stopped, paused, or extended.
    - **Defender Experts for Servers** requires a separate purchase — contact your Microsoft account representative.
    - Enabling the plan gives consent for Defender for Servers to access **Defender for Endpoint data** about vulnerabilities, installed software, and endpoint alerts.

=== "Roles"

    - **Security Admin** or **Owner** on the subscription — to enable or modify Defender plans.
    - **Security Reader** — read-only review of recommendations, alerts, and coverage.
    - **Contributor** on the machine resources — to install extensions and onboard Azure Arc servers.
    - **Subscription Contributor** — required to generate **sample alerts** for validation.
    - To configure or edit a **JIT policy**, the role needs `Microsoft.Security/locations/jitNetworkAccessPolicies/write` and `Microsoft.Compute/virtualMachines/write` on the relevant scope.
    - To **request JIT access**, the user needs `Microsoft.Security/locations/jitNetworkAccessPolicies/initiate/action`, read on JIT policies, `Microsoft.Compute/virtualMachines/read`, `Microsoft.Network/networkInterfaces/*/read`, and `Microsoft.Network/publicIPAddresses/read`.

=== "Scope & limits"

    - **Enable at subscription level** (recommended). You can enable **Plan 1** at the resource level, and you can **disable** Plan 1 and Plan 2 at the resource level, for Azure VMs, Azure Arc-enabled servers, and Virtual Machine Scale Sets.
    - **AWS and GCP machines** are onboarded as **Azure Arc-enabled VMs** by default when you connect the account or project.
    - On-premises machines onboarded by **directly installing the Defender for Endpoint agent** instead of Azure Arc get **Plan 1 functionality only**; with Plan 2 you additionally get the premium Defender Vulnerability Management features.
    - **JIT VM access** is available on **Azure and AWS**. **File integrity monitoring** is available on Azure, AWS, and GCP, but AWS/GCP machines must be onboarded through Azure Arc. **Network map** is Azure only.
    - File integrity monitoring requires the Defender for Endpoint Windows client **version 10.8799 or above**.

=== "Before you start"

    - Turn on Defender for Cloud on the subscription and confirm it appears under **Environment settings**.
    - Decide your **deployment scope** — whole subscription, or a mixed model with per-resource Plan 1.
    - Connect your [AWS accounts](https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-aws) and [GCP projects](https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-gcp) if you want multicloud coverage.
    - Identify a **Log Analytics workspace** for file integrity monitoring change events.
    - Agree with the platform team on which machines are **exempt** from agentless scanning (tag-based exclusion) and why.

## What you'll accomplish

By the end of this lab you will:

- [x] Choose between **Plan 1** and **Plan 2** and enable it at the right **scope**
- [x] Onboard **Azure VMs, Azure Arc-enabled servers, and AWS/GCP machines**, with the **Defender for Endpoint** integration verified
- [x] Turn on **agentless machine scanning** and review software inventory, vulnerability, secrets, and malware findings
- [x] Configure **just-in-time VM access** and act on **adaptive network hardening** recommendations
- [x] Enable **file integrity monitoring** and drive the **endpoint protection** recommendations to healthy
- [x] Build the **alert-to-response** loop: workflow automation, Defender XDR incident correlation, and sample-alert validation

## Use cases covered

Each use case is one way to implement Defender for Servers, walked through as **preconfig → configure → validate**:

| # | Surface | What you configure | Time |
|---|---|---|---|
| 1 | **Plan selection and scope** | Plan 1 vs Plan 2, subscription vs per-resource enablement | ~30 min |
| 2 | **Machine onboarding** | Azure VMs, Azure Arc, AWS/GCP, Defender for Endpoint integration | ~45 min |
| 3 | **Agentless scanning & VA** | Software inventory, vulnerabilities, secrets, malware | ~40 min |
| 4 | **JIT & adaptive network hardening** (P2) | Closed management ports, tightened NSG rules | ~30 min |
| 5 | **FIM & endpoint protection** (P2) | Change monitoring, antimalware recommendations | ~35 min |
| 6 | **Alerts, response & hunting** | Workflow automation, Defender XDR, sample alerts | ~40 min |

## Generate lab data

"Lab data" for Defender for Servers is a small, disposable set of machines: one Windows VM, one Linux VM, and one machine you deliberately leave with an open management port so JIT and adaptive network hardening have something to say. Run the script below in Azure CLI.

```azurecli
# Variables — change these before running.
RG=rg-mdc-servers-lab
LOC=eastus
ADMIN=labadmin

az group create --name $RG --location $LOC

# 1. Windows Server VM — used for EDR, FIM, and endpoint protection recommendations.
az vm create \
  --resource-group $RG \
  --name vm-win-lab \
  --image Win2022Datacenter \
  --size Standard_D2s_v5 \
  --admin-username $ADMIN \
  --public-ip-sku Standard

# 2. Linux VM — used for agentless scanning and secrets scanning findings.
az vm create \
  --resource-group $RG \
  --name vm-linux-lab \
  --image Ubuntu2204 \
  --size Standard_D2s_v5 \
  --admin-username $ADMIN \
  --generate-ssh-keys \
  --public-ip-sku Standard

# 3. Deliberately expose RDP on the Windows VM so JIT and adaptive network
#    hardening have a finding to work with. Remove this rule in use case 4.
az vm open-port --resource-group $RG --name vm-win-lab --port 3389 --priority 1000

# 4. A Log Analytics workspace for file integrity monitoring change events.
az monitor log-analytics workspace create \
  --resource-group $RG \
  --workspace-name law-mdc-servers-lab \
  --location $LOC

az vm list --resource-group $RG --show-details --output table
```

To include a non-Azure machine, connect it as an **Azure Arc-enabled server** and confirm it appears alongside the Azure VMs:

```azurecli
# List Azure Arc-enabled servers already connected to the subscription.
az connectedmachine list --output table
```

!!! warning "Delete the lab when you're done"
    These VMs are billed as normal Azure compute **and** as protected servers under the Defender plan for as long as they exist. Run `az group delete --name $RG --yes --no-wait` when the lab is finished.

## Recommended policy setup

!!! tip "Enable broadly, exclude deliberately"
    The most common Defender for Servers failure is a **partial rollout**: the plan is on for one subscription, machines elsewhere are unprotected, and nobody notices until an incident. Enable at the **subscription level** across the estate, then use tag-based exclusions for the few machines that genuinely must be out of scope — and record why.

| Setting | Recommended start |
|---|---|
| Plan | **Plan 2** for production subscriptions; Plan 1 where you only need EDR |
| Scope | **Subscription level**; per-resource Plan 1 only for documented exceptions |
| Endpoint protection | **On** — leave automatic provisioning of the Defender for Endpoint extension enabled |
| Vulnerability assessment | **On** — integrated Defender Vulnerability Management (agentless + agent-based hybrid) |
| Agentless scanning | **On** (P2); exclude machines by tag, not by leaving the plan off |
| File integrity monitoring | **On** (P2) with recommended resources, plus custom paths for your own application binaries |
| Non-Azure machines | Onboard via **Azure Arc**, not by installing the MDE agent alone |
| JIT VM access | **On** for every VM with a public management port; 3-hour maximum request window to start |
| Sample alerts | Generate once per subscription after enabling, to validate SIEM and automation routing |

## Use case 1 — Plan selection and deployment scope

*Your production subscription hosts 200 VMs and your development subscription hosts 60 short-lived ones — put Plan 2 on production for agentless scanning and hardening, and Plan 1 on development where endpoint detection and response is enough.*

### Preconfig

Defender for Cloud must already be available on the subscription. Review the [plan comparison](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-servers-overview) and decide which features you actually need — JIT, FIM, agentless scanning, and compliance assessment are the deciding factors for Plan 2.

### Configure

=== "Azure portal"

    1. Sign in to the **[Azure portal](https://portal.azure.com)** and search for **Microsoft Defender for Cloud**.
    2. In the Defender for Cloud menu, select **Environment settings**.
    3. Select the relevant **Azure subscription**, **AWS account**, or **GCP project**.
    4. On the **Defender plans** page, toggle the **Servers** switch to **On**. This turns on **Plan 2** by default.
    5. To switch plans, select **Change plans**, choose **Plan 2** or **Plan 1**, and select **Confirm**.
    6. Select **Save**.

=== "Azure CLI"

    ```azurecli
    # Check whether the plan is already enabled. pricingTier "Free" means off,
    # "Standard" means the plan is on.
    az security pricing show --name VirtualMachines

    # Enable Defender for Servers on the current subscription.
    az security pricing create --name VirtualMachines --tier standard

    # Select the subplan explicitly (P1 or P2).
    az security pricing create --name VirtualMachines --tier standard --subplan P2

    az security pricing show --name VirtualMachines
    ```

=== "Per-resource (REST API)"

    Use the pricings API when you need **Plan 1 on specific machines** rather than the whole subscription:

    ```rest
    PUT
    https://management.azure.com/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{machineName}/providers/Microsoft.Security/pricings/virtualMachines?api-version=2024-01-01
    ```

    ```json
    {
      "properties": {
        "pricingTier": "Standard",
        "subPlan": "P1"
      }
    }
    ```

    To disable the plan on a single machine, send the same `PUT` with `"pricingTier": "Free"`. To remove the machine-level override entirely, send a `DELETE` to the same endpoint. You can also drive this at scale with the **Security Center – Granular Pricing** Azure Policy definitions, which enable or disable the plan on all resources carrying a tag you choose.

### Validate

1. Return to **Environment settings → Defender plans** and confirm **Servers** shows **On** with the expected plan.
2. Open the **coverage workbook** (**Defender for Cloud → Workbooks → Coverage**) and confirm every subscription and resource you expected is listed as covered.
3. Run `az security pricing show --name VirtualMachines` and confirm the pricing tier is `Standard` and the subplan matches your decision.

!!! success "What 'good' looks like"
    Every production subscription reports the Servers plan as **On**, the coverage workbook shows no unexpected gaps, and any resource-level exception is traceable to a tag and a documented reason.

---

## Use case 2 — Onboard machines and verify the Defender for Endpoint integration

*Your estate is 60% Azure, 25% on-premises VMware, and 15% AWS EC2 — bring all of it under one plan by connecting the clouds, projecting the rest through Azure Arc, and confirming the Defender for Endpoint sensor is reporting from every machine.*

### Preconfig

The Servers plan enabled from use case 1, **Contributor** on the machine resources, and outbound connectivity from each machine to the Defender for Endpoint and Azure Arc service endpoints. Decide now whether AWS/GCP machines will be auto-provisioned as Arc machines by the connector.

### Configure

=== "Azure portal"

    1. **Azure VMs and Scale Sets** — no action needed. When the plan is on, the **Microsoft Defender for Endpoint extension is automatically installed** on all supported connected machines.
    2. **AWS and GCP** — go to **Environment settings → Add environment → Amazon Web Services** (or **Google Cloud Platform**), complete the connector, and enable the **Servers** plan on it. By default the connector onboards machines as **Azure Arc-enabled VMs**.
    3. **On-premises machines** — onboard them as [Azure Arc-enabled servers](https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-machines) for full functionality.
    4. Confirm the integration settings: **Environment settings → Defender plans → Servers → Settings**, and check that **Endpoint protection** is **On** so the MDE extension is provisioned automatically.

=== "Azure CLI"

    ```azurecli
    # List Azure Arc-enabled servers and their agent status.
    az connectedmachine list \
      --query "[].{name:name, status:status, os:osName, version:agentVersion}" \
      --output table

    # Confirm the Defender for Endpoint extension on an Azure VM.
    az vm extension list \
      --resource-group rg-mdc-servers-lab \
      --vm-name vm-win-lab \
      --query "[].{name:name, state:provisioningState}" \
      --output table
    ```

=== "PowerShell"

    ```powershell
    Connect-AzAccount

    # Which Defender plans are enabled on this subscription?
    Get-AzSecurityPricing | Format-Table Name, PricingTier, SubPlan

    # Extension state across the lab VMs.
    Get-AzVM -ResourceGroupName 'rg-mdc-servers-lab' | ForEach-Object {
        Get-AzVMExtension -ResourceGroupName $_.ResourceGroupName -VMName $_.Name |
            Select-Object VMName, Name, ProvisioningState
    }
    ```

!!! warning "Arc, not just the agent"
    If you onboard an on-premises machine by **directly installing the Defender for Endpoint agent** without Azure Arc, you get **Plan 1 functionality only** — with Plan 2 you additionally receive the premium Defender Vulnerability Management features, but not the rest of the Plan 2 capabilities. Use Azure Arc when you want the whole plan.

### Validate

1. In Defender for Cloud, open **Inventory** and filter by resource type — every expected VM and Arc machine should be listed with the Servers plan applied.
2. Check the recommendation **Endpoint protection should be installed on machines** and confirm your lab VMs are healthy.
3. In the **Microsoft Defender portal**, open **Assets → Devices** and confirm the onboarded servers appear with a recent "last seen" timestamp. See the [Defender for Endpoint lab](../../endpoint.md) for the device-side view.
4. For AWS/GCP, confirm the machines appear as **Azure Arc-enabled servers** in the connected environment.

---

## Use case 3 — Agentless machine scanning and vulnerability assessment

*You need a full software bill of materials and vulnerability picture for 200 servers without asking the platform team to install anything — turn on agentless scanning and let disk snapshots do the work.*

### Preconfig

**Defender for Servers Plan 2** (or Defender CSPM) on the subscription. Agree the **exclusion tag** name and value with the platform team before you start, so sensitive machines can opt out cleanly.

### Configure

=== "Azure portal"

    1. **Environment settings → Defender plans → Servers → Settings**.
    2. **Agentless scanning** — confirm it is **On**. It is enabled by default when Plan 2 (or the Defender CSPM plan) is turned on.
    3. To exclude machines, add the **exclusion tag name and value** in the agentless scanning settings.
    4. **Vulnerability assessment** — confirm it is **On**. Integrated **Microsoft Defender Vulnerability Management** is enabled by default when you enable Plan 1 or Plan 2.
    5. Leave the hybrid model in place: **agentless scanning** covers machines without the sensor, and the **Defender for Endpoint sensor** provides agent-based scanning where it is installed.

=== "What each scan produces"

    | Capability | Data collection method | Where the result appears |
    |---|---|---|
    | Software inventory | Agentless scanning (provided by Defender Vulnerability Management) | **Inventory** → software inventory |
    | Vulnerability findings | Agentless **and** agent-based (hybrid), or BYOL with a supported third-party scanner | Recommendation: *Machines should have vulnerability findings resolved* |
    | Secrets scanning | Agentless scanning | Secrets-related recommendations and attack paths |
    | Malware scanning | Agentless scanning (next-generation antimalware provides the agent-based equivalent) | Security alerts |
    | EDR solution assessment | Agentless scanning | Recommendations on EDR presence and configuration |

=== "Bring your own license"

    Instead of integrated Defender Vulnerability Management scanning, you can use a **BYOL** vulnerability scanner. **Qualys** and **Rapid7** scanners are supported: the solution reports vulnerability data to the partner's management platform, and the platform provides vulnerability and health monitoring data back to Defender for Cloud, where you identify vulnerable machines and pivot to the partner console.

### Validate

1. Wait for the first scan cycle, then open **Inventory** and confirm **software inventory** is populated for the lab VMs.
2. Open **Recommendations** and confirm vulnerability findings appear for `vm-win-lab` and `vm-linux-lab`, with severity and remediation guidance.
3. Confirm any machine carrying your **exclusion tag** shows no agentless findings.
4. Open **Cloud security explorer** and run a query for machines with high-severity vulnerabilities to confirm the findings reached the security graph.

!!! tip "Hybrid is the default, and that's intentional"
    Agentless scanning gives coverage where no sensor exists; the Defender for Endpoint sensor gives near-real-time detection where it is installed. Don't turn one off to "avoid duplication" — Defender for Cloud reconciles the findings for you.

---

## Use case 4 — Just-in-time VM access and adaptive network hardening (Plan 2)

*Your jump box needs RDP open for exactly the twenty minutes an engineer is using it, not permanently — close the port by default, require an approved request to open it, and tighten every remaining NSG rule to the traffic that actually flows.*

### Preconfig

**Plan 2** enabled, and the JIT permissions from the **Roles** tab assigned to both the administrators who configure policies and the engineers who request access. Identify the source IP ranges your operations team connects from.

### Configure

=== "Azure portal"

    1. In Defender for Cloud, open **Workload protections → Just-in-time VM access**.
    2. On the **Not configured** tab, select `vm-win-lab` and choose **Enable JIT on VMs**.
    3. Review the default ports (22, 3389, 5985, 5986) and set, per port, the **maximum request time** and **allowed source IPs** — start with **3 hours** and **per-request IP**.
    4. Select **Save**.
    5. To request access later: **Configured** tab → select the VM → **Request access** → choose the port, source IP, and time range.
    6. Open **Recommendations** and act on **adaptive network hardening**: Defender for Cloud analyses actual traffic, threat intelligence, indicators of compromise, and known trusted configurations, and proposes tighter **network security group** rules. Review each proposed rule, then **Enforce** it.

=== "PowerShell"

    ```powershell
    Connect-AzAccount

    # Review the JIT policies that exist in the subscription.
    Get-AzJitNetworkAccessPolicy |
        Select-Object Name, Location, VirtualMachines

    # Request just-in-time access to a VM through an existing policy.
    $vm = (Get-AzVM -ResourceGroupName 'rg-mdc-servers-lab' -Name 'vm-win-lab').Id
    $port = (New-Object Microsoft.Azure.Commands.Security.Models.JitNetworkAccessPolicies.PSSecurityJitNetworkAccessPolicyVirtualMachinePort `
        -Property @{ Number = 3389; AllowedSourceAddressPrefix = @('203.0.113.10'); EndTimeUtc = (Get-Date).AddHours(3) })
    $request = (New-Object Microsoft.Azure.Commands.Security.Models.JitNetworkAccessPolicies.PSSecurityJitNetworkAccessPolicyInitiateVirtualMachine `
        -Property @{ Id = $vm; Ports = $port })

    Start-AzJitNetworkAccessPolicy -ResourceGroupName 'rg-mdc-servers-lab' `
        -Location 'eastus' -Name 'default' -VirtualMachine $request
    ```

!!! tip "Remove the standing rule first"
    The `az vm open-port` rule created in [lab data](#generate-lab-data) is exactly the kind of standing exposure JIT replaces. Delete it once JIT is enabled — otherwise the port stays open regardless of the JIT policy.

### Validate

1. From an unapproved network, attempt to reach RDP on `vm-win-lab` — the connection should fail.
2. Submit a **JIT request** for your own source IP, then confirm the connection succeeds and that the NSG rule is removed automatically when the window expires.
3. Confirm the JIT request is recorded in the **Azure Activity log** for the subscription.
4. Confirm the recommendation **Management ports of virtual machines should be protected with just-in-time network access control** turns healthy.
5. Re-check adaptive network hardening after a few days of traffic and confirm the proposed rules have converged rather than flapping.

---

## Use case 5 — File integrity monitoring and endpoint protection recommendations (Plan 2)

*An attacker who gets code execution changes something on disk — a scheduled task, a service binary, a startup registry key. Watch the paths that matter and prove your antimalware is actually running everywhere.*

### Preconfig

**Plan 2** enabled, a **Log Analytics workspace** to store change events (created in [lab data](#generate-lab-data)), and Defender for Endpoint Windows client **version 10.8799 or above** on the machines you want to monitor. If you have legacy AMA/MMA-based FIM, plan the migration to the MDE-based solution first.

### Configure

=== "Azure portal"

    1. **Environment settings → Defender plans → Servers → Settings → File integrity monitoring**. FIM is **not enabled by default** — you enable and configure it after Plan 2 is on.
    2. Select the **Log Analytics workspace** in which to store change events for monitored files and resources (use an existing workspace or define a new one).
    3. Accept the **recommended resources to monitor**, then add **custom paths** for your own application binaries and configuration files — custom paths are available with agentless scanning.
    4. Save, and give the first collection cycle time to populate.
    5. For endpoint protection, open **Recommendations** and work the endpoint-protection items to healthy — *Endpoint protection should be installed on machines* and *Endpoint protection health issues should be resolved on machines*.

=== "What FIM watches"

    File integrity monitoring examines **operating system files, Windows registry keys, application software, and Linux system files** for:

    - File and registry key **creation or deletion**
    - **File modifications** — changes in file size, access control lists, and content hash
    - **Registry modifications** — changes in size, access control lists, type, and content

=== "Data collection timing"

    | Collection path | Latency |
    |---|---|
    | **Defender for Endpoint agent** | Change events stream to the selected workspace in **near real time** |
    | **Agentless scanning** | Change events stream to the selected workspace on a **24-hour cycle** |

!!! warning "Legacy FIM must be migrated"
    If you are still using file integrity monitoring with the **Log Analytics agent (MMA)** or **Azure Monitor Agent (AMA)**, migrate to the **MDE-based** approach. Existing FIM deployments on legacy Windows machines must update the MDE agent to **version 10.8799 or above** to keep receiving file integrity monitoring data.

### Validate

1. On `vm-win-lab`, create and then modify a file inside one of the monitored paths.
2. Open the **File integrity monitoring** view in Defender for Cloud and confirm the change event appears — within minutes if the machine has the MDE agent, within 24 hours if the data comes from agentless scanning.
3. Query the Log Analytics workspace to confirm change events are being written and retained.
4. Confirm the endpoint protection recommendations are healthy for both lab VMs, and that no machine reports an antimalware health issue.

---

## Use case 6 — Alerts, response, and hunting

*An alert fires at 03:14 on a production server. Make sure it reaches the SOC queue, carries enough context to triage, triggers containment automatically, and can be replayed as a hunting query the next morning.*

### Preconfig

At least one protected machine, **Subscription Contributor** to create sample alerts, and a Logic App (or the intent to create one) for workflow automation. Confirm who receives Defender for Cloud email notifications.

### Configure

=== "Workflow automation"

    1. In Defender for Cloud, open **Workflow automation → Add workflow automation**.
    2. Name the automation, choose the **subscription** scope, and set the trigger to **Security alert**.
    3. Filter on **alert severity** (High, Medium) and, if you want a narrow first automation, on alert name.
    4. Select the **Logic App** to run — for example, one that posts to a Teams channel, opens a ticket, or isolates the machine.
    5. Save, then repeat with a **Recommendation**-triggered automation for hardening drift.
    6. Community templates are published in the [Microsoft Defender for Cloud GitHub repository](https://github.com/Azure/Microsoft-Defender-for-Cloud).

=== "Defender XDR correlation"

    1. Open the **[Microsoft Defender portal](https://security.microsoft.com)**.
    2. Defender for Cloud alerts appear in **Incidents & alerts**, correlated with endpoint, identity, and email signals into a single incident.
    3. Open an incident on a lab VM and confirm the device, the account, and the Defender for Cloud alert all appear in the same story.
    4. Use **Advanced hunting** to query the device tables for the process activity behind the alert, then save the query as a custom detection rule.

=== "Sample alerts"

    1. As a **Subscription Contributor**, open the **Security alerts** page in Defender for Cloud.
    2. From the toolbar, select **Sample alerts**.
    3. Select the **subscription**, then select the **Microsoft Defender plans** you want sample alerts for.
    4. Select **Create sample alerts**. After a few minutes the alerts appear on the security alerts page — and anywhere else you have configured alerts to go.

!!! tip "Sample alerts are for simulated resources"
    They are the correct way to test **SIEM integration, workflow automation, and email notifications** end to end without touching a real machine. They are not a substitute for a red-team exercise.

### Validate

1. Confirm the sample alerts arrive in the **Security alerts** page, in your connected **SIEM**, and in the **email notification** inbox.
2. Confirm the **workflow automation** fired — check the Logic App run history for a successful run per alert.
3. Confirm the alert appears as an **incident in the Microsoft Defender portal** with the affected device attached.
4. Confirm your saved hunting query returns the expected rows, and that the custom detection rule is enabled.

## Extensibility

- **Microsoft Sentinel / SIEM** — stream Defender for Cloud alerts through the Defender XDR connector for long-term retention and cross-source correlation.
- **Microsoft Defender for Endpoint** — the EDR engine behind the plan; device timelines, live response, and device isolation all apply to protected servers. See the [Defender for Endpoint lab](../../endpoint.md).
- **Defender CSPM** — agentless scanning data feeds the cloud security graph, so vulnerabilities and secrets on servers become nodes on [attack paths](../cspm.md).
- **Azure Arc** — the onboarding fabric for everything outside Azure; also the delivery channel for extensions on AWS, GCP, and on-premises machines.
- **Azure Policy** — the **Security Center – Granular Pricing** definitions enable or disable the plan per resource based on a tag, with remediation tasks for existing resources.
- **Logic Apps** — the automation runtime behind workflow automation; community playbooks are published in the Defender for Cloud GitHub repository.
- **Defender Experts for Servers** — hand detection and response for your servers to Microsoft analysts; sold separately from Plan 1 and Plan 2.

### Integration requirements

| Integration | Requirement |
|---|---|
| Defender for Endpoint EDR on servers | Defender for Servers **Plan 1 or Plan 2**; MDE extension provisioned |
| Agentless scanning, secrets and malware scanning | **Plan 2** (or Defender CSPM for the posture subset) |
| JIT VM access | **Plan 2**; Azure or AWS; JIT read/write permissions |
| File integrity monitoring | **Plan 2**; Log Analytics workspace; MDE Windows client **10.8799+** |
| AWS / GCP machine protection | AWS or GCP connector, with machines onboarded as **Azure Arc-enabled VMs** |
| Full Plan 2 functionality on-premises | Machines onboarded through **Azure Arc**, not the standalone MDE agent |
| Workflow automation | Logic App in the same tenant, plus permissions to trigger it |
| Defender Experts for Servers | Separate purchase on top of Defender for Servers |

## Industry use cases

=== "Financial services"

    Put **Plan 2** on every subscription that touches payment or core-banking workloads, and use **file integrity monitoring** to satisfy the change-monitoring control that PCI-DSS and similar standards expect. Pair **JIT VM access** with your privileged access process so no production management port is ever standing-open.

=== "Telecommunication"

    Protect large, fast-changing fleets of **network-function and OSS/BSS servers** with **agentless scanning**, which needs no per-machine deployment window. Use tag-based exclusions for the handful of appliances that can't tolerate snapshotting, and record each exclusion.

=== "Public sector & SOE"

    Use **Plan 2** for the **regulatory compliance dashboard** and **OS configuration assessment** against the Microsoft cloud security benchmark, and retain change events in a Log Analytics workspace in-region as auditable evidence of file integrity monitoring.

=== "Energy & resources"

    Bring **remote and on-premises plant servers** in through **Azure Arc**, where installing new agents is operationally expensive, and lean on **agentless scanning** for vulnerability and secrets discovery. Use **adaptive network hardening** to tighten the NSG rules around jump hosts into operational networks.

=== "Manufacturing & conglomerates"

    Standardize with **subscription-level enablement** across many business units, then use **Azure Policy granular pricing** to apply Plan 1 to low-risk factory-floor subscriptions and Plan 2 to shared services — one policy, consistently applied, instead of per-BU negotiation.

## Change management & rollout

Defender for Servers rarely breaks anything on day one, but it does two things people notice: it **installs an extension on every machine**, and it **starts billing per server**. Roll it out in waves so infrastructure owners see the change coming, the cost lands where it was forecast, and the SOC is ready for the alert volume before it arrives.

| Phase | What you do | Who's affected | Move on when… |
|---|---|---|---|
| **1. Pilot** | Enable **Plan 2** on one non-production subscription; verify MDE extension provisioning, agentless scan results, and alert routing. | Pilot subscription owners | Extensions deploy cleanly, findings look sane, and sample alerts reach the SOC and SIEM |
| **2. Expand** | Add production subscriptions in waves; enable **JIT** and **file integrity monitoring**; connect AWS/GCP and onboard on-premises machines via Azure Arc. | Infrastructure and operations teams | JIT requests are routine, FIM noise is tuned, and Arc coverage matches the CMDB |
| **3. Tenant-wide** | Enable the plan on every remaining subscription; apply **Azure Policy granular pricing** for documented exceptions; retire standing management-port rules. | Everyone running servers | The coverage workbook shows no unexplained gaps |
| **4. Operate** | Review alerts and recommendations weekly; re-baseline FIM after major releases; review exclusions and JIT windows quarterly; reassess Plan 1 vs Plan 2 as workloads change. | Ongoing | — |

!!! tip "Least-disruption levers"
    - **Start in a safe mode:** enable the plan and let it **observe** first — configure JIT and adaptive network hardening in report-and-review mode before enforcing rules that close ports.
    - **Communicate first:** tell infrastructure owners that an extension will be installed on their machines, what it collects, and who to contact about a finding.
    - **Keep a rollback path:** the plan can be disabled per subscription or per resource in one action, and resource-level overrides can be removed entirely with a `DELETE` on the pricings endpoint.
    - **Log the change:** record the subscription, plan, subplan, scope, and date in your change-management system, and attach the cost forecast.

## Summary & golden rules

- Choose **Plan 2** where you need agentless scanning, JIT, file integrity monitoring, or compliance assessment; **Plan 1** where endpoint detection and response is genuinely enough.
- **Enable at subscription level** and exclude by tag — a partial rollout is the most common way this plan fails.
- Onboard non-Azure machines through **Azure Arc**; installing the Defender for Endpoint agent alone limits you to Plan 1 functionality.
- **Validate the whole pipeline** with sample alerts — alert page, SIEM, email, and workflow automation — before you rely on it at 03:14.

## Sources

- [Defender for Servers overview](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-servers-overview)
- [Protect your servers with Defender for Servers](https://learn.microsoft.com/azure/defender-for-cloud/tutorial-enable-servers-plan)
- [Select a Defender for Servers plan and deployment scope](https://learn.microsoft.com/azure/defender-for-cloud/plan-defender-for-servers-select-plan)
- [Review and modify Defender for Servers settings](https://learn.microsoft.com/azure/defender-for-cloud/configure-servers-coverage)
- [Understand data collection in Defender for Servers](https://learn.microsoft.com/azure/defender-for-cloud/plan-defender-for-servers-agents)
- [Agentless machine scanning](https://learn.microsoft.com/azure/defender-for-cloud/concept-agentless-data-collection)
- [Configure vulnerability scanning for machines](https://learn.microsoft.com/azure/defender-for-cloud/auto-deploy-vulnerability-assessment)
- [Scan machines for secrets](https://learn.microsoft.com/azure/defender-for-cloud/secrets-scanning-servers)
- [Agentless malware scanning](https://learn.microsoft.com/azure/defender-for-cloud/agentless-malware-scanning)
- [Just-in-time machine access overview](https://learn.microsoft.com/azure/defender-for-cloud/just-in-time-access-overview)
- [Enable just-in-time access](https://learn.microsoft.com/azure/defender-for-cloud/enable-just-in-time-access)
- [Adaptive network hardening](https://learn.microsoft.com/azure/defender-for-cloud/adaptive-network-hardening)
- [File integrity monitoring](https://learn.microsoft.com/azure/defender-for-cloud/file-integrity-monitoring-overview)
- [Migrate file integrity monitoring](https://learn.microsoft.com/azure/defender-for-cloud/migrate-file-integrity-monitoring)
- [Defender for Servers support matrix](https://learn.microsoft.com/azure/defender-for-cloud/support-matrix-defender-for-servers)
- [Connect AWS accounts to Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-aws)
- [Connect GCP projects to Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-gcp)
- [Connect on-premises machines with Azure Arc](https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-machines)
- [Validate alerts in Microsoft Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/alert-validation)
- [Microsoft Defender Experts for Servers](https://learn.microsoft.com/defender-xdr/dex-servers-overview)
- [az security pricing (Azure CLI reference)](https://learn.microsoft.com/cli/azure/security/pricing)
