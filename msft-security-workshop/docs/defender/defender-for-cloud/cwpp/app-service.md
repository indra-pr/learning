---
title: Defender for App Service
description: >-
  Microsoft Defender for App Service — detect attacks against Azure App Service
  web apps and APIs with dangling DNS detection, runtime and log-based alerts,
  hardening recommendations, and automated response.
---

# Microsoft Defender for App Service

*Detect attacks against your Azure App Service web apps and APIs, harden the plan, and automate the response — configured, validated, and rolled out, all on this page.*

## Lab details

| Level | Audience | Estimated time | What you'll build |
|---|---|---|---|
| 200 · Intermediate | Cloud security engineer / App platform owner | ~2.5 hrs (all 4 surfaces) | A protected App Service subscription: the Defender plan enabled, diagnostic logging in place, a validated alert surface including dangling DNS detection, hardened app configuration, and alerts flowing to Defender XDR and Microsoft Sentinel |

!!! info "Complexity: Low–Medium · Est. time: ~2.5 hrs total (all 4 surfaces) · ~20 min for the first protected subscription"
    The plan is **natively integrated with App Service** — there is no agent and no onboarding. The time goes into enabling diagnostic settings, remediating the hardening recommendations, and building the triage and export path.

!!! warning "Plan cost and billing unit"
    Defender for Cloud plans are enabled **per subscription** and billed on **consumption**, not per user. For Defender for App Service, Learn states billing is *"calculated according to the total compute instances across all App Service plan tiers"*. Check current rates on the [Defender for Cloud pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/) and model your estimate with the [Defender for Cloud cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator) before enabling on production subscriptions. Enabling **diagnostic settings** (required for good investigations) can add storage or Log Analytics ingestion cost.

## Why this matters

App Service is a fully managed platform, so you never see the host — which means you cannot install your own agent to watch it. Defender for App Service closes that gap by analysing the requests and responses that pass through Azure's front-end gateways, the sandbox and VM instance your app runs on, and App Service internal logs that only the cloud provider can see. It also catches a class of risk that no runtime agent would find: **dangling DNS entries** left behind when a site is decommissioned, which lead directly to subdomain takeover.

## Overview video

<div class="video-embed">
<iframe src="https://www.youtube-nocookie.com/embed/KmE8LW_tJ1M" title="Microsoft Mechanics: How to prevent app cyber attacks — cloud and hybrid" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p class="video-caption"><strong>▶ Watch — Preventing application cyber attacks in cloud and hybrid estates</strong><br>Microsoft Mechanics · 8:21 — How web application attacks unfold — reconnaissance, probing, exploitation of an exposed endpoint — and the platform-side signals that expose them, which is exactly what Defender for App Service turns into alerts in this lab.</p>

## Introduction

**Microsoft Defender for App Service** uses the scale of the cloud to identify attacks targeting applications running over App Service. Requests to applications running in Azure pass through several gateways before being routed to a specific environment, where they're inspected and logged. Defender for Cloud uses that data to identify exploits and attackers and to learn new patterns. Because the analysis is cloud-side, the plan can detect an **ongoing** attack even if it is enabled *after* a web app was exploited.

```mermaid
flowchart LR
    NET[Internet traffic] --> GW["Azure front-end gateways<br/>inspected and logged"]
    GW --> APP["App Service app<br/>Windows or Linux"]
    APP --> SBX["Sandbox / VM instance<br/>and management interface"]
    GW --> ANL["Defender for App Service analytics<br/>requests · responses · App Service internal logs"]
    SBX --> ANL
    ANL --> ALR["Security alerts<br/>pre-attack · initial access · execution"]
    ANL --> DDNS["Dangling DNS detection<br/>site decommissioned, DNS record still live"]
    APP --> REC["Security recommendations<br/>harden the App Service plan"]
    ALR --> DFC["Defender for Cloud<br/>and Defender XDR"]
    DDNS --> DFC
    REC --> DFC
```

!!! tip "Secure and Detect, not just Detect"
    The plan does two jobs. **Secure** assesses the resources covered by your App Service plan and issues hardening recommendations. **Detect** monitors the VM instance and its management interface, the requests and responses to and from your apps, the underlying sandboxes and VMs, and App Service internal logs.

## Core concepts

| Term | What it means |
|---|---|
| **Defender plan** | A per-subscription workload protection plan in Defender for Cloud; App Service is one of them |
| **Native integration** | No deployment, no agent, no onboarding step — protection starts when the plan is on |
| **App Service plan** | The compute unit that hosts your apps; the plan works on **any** App Service tier |
| **Cloud native detection** | Analysis of web request logs for remote code execution, injection attempts, and compromise indicators |
| **Workload runtime detection** | Analysis of workload runtime activity, including process creation events |
| **Dangling DNS entry** | A DNS record in your registrar still pointing at a decommissioned App Service site |
| **Subdomain takeover** | An attacker claims the destination address of a dangling DNS entry and receives your traffic |
| **Security recommendation** | A hardening item Defender for Cloud raises against the resource, with remediation steps |
| **Diagnostic settings** | App Service HTTP, application, and platform logs — the evidence you need to investigate alerts |
| **Continuous export** | Streams alerts and recommendations to Event Hubs or a Log Analytics workspace for SIEM use |

## Prerequisites

=== "Licensing"

    - An **App Service plan on any App Service tier**.
    - **Defender for Cloud enhanced security features** enabled on the subscription — see [Enable enhanced security features](https://learn.microsoft.com/azure/defender-for-cloud/connect-azure-subscription). You can optionally enable individual plans, such as Defender for App Service, on their own.
    - Billing is calculated according to the **total compute instances across all App Service plan tiers**; see the [pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/) and the [cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator).
    - Check plan availability per cloud in the [Defender for Cloud support matrix](https://learn.microsoft.com/azure/defender-for-cloud/support-matrix-defender-for-cloud).

=== "Roles"

    - **Subscription Owner** or **Contributor** — to turn the Defender plan on or off in **Environment settings**.
    - **Security Admin** — to manage security policies, dismiss recommendations, and configure automation.
    - **Security Reader** — read-only review of alerts and recommendations.
    - **Website Contributor** (or Contributor on the app) — to remediate app-level hardening recommendations such as TLS version and HTTPS-only.

=== "Scope & limits"

    - The plan is enabled at **subscription** scope and covers the App Service plans in that subscription.
    - Dangling DNS protection applies to App Service on **both Windows and Linux**, and works whether your domains are managed with **Azure DNS or an external registrar**.
    - Defender for Cloud does **not** scan your DNS registrar for *existing* dangling entries — it alerts when a site is decommissioned and its custom domain isn't deleted.
    - Dangling DNS alerts might not fire if the custom domain doesn't point **directly** to an App Service resource, or if Defender for Cloud hasn't monitored traffic to the site since protection was enabled (there are no logs to identify the custom domain).

=== "Before you start"

    - Inventory your App Service plans, apps, **custom domains**, and which team owns each.
    - Decide the log destination (**Log Analytics workspace** or **Storage Account**) and accept the added storage cost.
    - Agree a triage owner for App Service alerts and where they will work them — Defender for Cloud, the Defender portal, or Sentinel.
    - Have a **non-production** web app available so you can watch recommendations and alerts appear without touching a customer-facing site.

## What you'll accomplish

By the end of this lab you will:

- [x] Enable **Microsoft Defender for App Service** on a subscription and confirm the plan state
- [x] Understand and validate the **alert surface**, including **dangling DNS** detection and App Service log analysis
- [x] Harden App Service with the related **Defender for Cloud recommendations** (TLS, HTTPS-only, remote debugging, managed identity)
- [x] **Investigate and automate** — triage in the Defender portal, workflow automation, and continuous export to Microsoft Sentinel

## Use cases covered

Each use case is one way to implement Microsoft Defender for App Service, walked through as **preconfig → configure → validate**:

| # | Surface | What you configure | Time |
|---|---|---|---|
| 1 | **Plan enablement** | Defender for App Service on the subscription | ~20 min |
| 2 | **Alert surface** | Diagnostic settings, dangling DNS, log-based detections | ~40 min |
| 3 | **Hardening** | TLS, HTTPS-only, remote debugging, managed identity | ~45 min |
| 4 | **Investigate & automate** | Triage, workflow automation, Sentinel export | ~45 min |

## Generate lab data

"Lab data" here is a **disposable App Service plan, a web app with a custom domain, and diagnostic logging** so the detections have something to look at. Run this in a lab subscription only.

```bash
# Azure CLI — lab App Service environment for Defender for App Service.
LOC="southeastasia"
RG="rg-mdc-appservice-lab"
PLAN="asp-mdc-lab"
APP="app-mdc-lab-$RANDOM"
LAW="law-mdc-lab"

az group create --name "$RG" --location "$LOC"

# 1. App Service plan — any tier is supported by the Defender plan.
az appservice plan create --name "$PLAN" --resource-group "$RG" \
    --location "$LOC" --sku P1V3

# 2. Web app to protect.
az webapp create --name "$APP" --resource-group "$RG" --plan "$PLAN"

# 3. Log Analytics workspace to hold the evidence used during investigation.
az monitor log-analytics workspace create --resource-group "$RG" \
    --workspace-name "$LAW" --location "$LOC"

WS_ID=$(az monitor log-analytics workspace show --resource-group "$RG" \
    --workspace-name "$LAW" --query id -o tsv)
APP_ID=$(az webapp show --name "$APP" --resource-group "$RG" --query id -o tsv)

echo "App resource id : $APP_ID"
echo "Workspace id    : $WS_ID"
```

```bash
# 4. Turn on App Service diagnostic settings so alert investigation has data.
#    Enabling diagnostic settings can incur additional storage / ingestion cost.
az monitor diagnostic-settings create \
    --name "mdc-appservice-diag" \
    --resource "$APP_ID" \
    --workspace "$WS_ID" \
    --logs '[
        {"category":"AppServiceHTTPLogs","enabled":true},
        {"category":"AppServiceConsoleLogs","enabled":true},
        {"category":"AppServiceAppLogs","enabled":true},
        {"category":"AppServiceAuditLogs","enabled":true},
        {"category":"AppServicePlatformLogs","enabled":true}
    ]'
```

!!! warning "Do not simulate attacks against production"
    Everything in this lab is **observational** — you enable the plan, wait for real telemetry, and study the resulting alerts and recommendations. Do not run scanners or exploit tooling against apps you do not own; use the documented [alert reference](https://learn.microsoft.com/azure/defender-for-cloud/alerts-azure-app-service) to learn the surface instead.

## Recommended policy setup

!!! tip "Turn the plan on first, then work the recommendations"
    Because the integration is transparent, enabling the plan is a low-risk change that starts detection immediately. The work that actually reduces risk is remediating the App Service recommendations and keeping diagnostic logging on.

| Setting | Recommended start |
|---|---|
| Plan scope | **All subscriptions** that host App Service plans, starting with one non-production subscription |
| Diagnostic settings | **On** for every app, sent to a central **Log Analytics workspace** |
| Custom domain hygiene | Delete the DNS record **before** or immediately after decommissioning the site |
| Minimum TLS version | Latest supported version, enforced through the App Service recommendation |
| HTTPS only | **On** for every app |
| Remote debugging | **Off** outside an active debugging window |
| Authentication to backends | **Managed identity** instead of keys or connection strings in app settings |
| Alert routing | Defender XDR for triage; **continuous export** to Sentinel for retention and correlation |

## Use case 1 — Enable Defender for App Service on the subscription

*Your platform team runs 40 web apps across three App Service plans and has no detection at all on the application tier — turn on the plan for the subscription and confirm it is active before the next release goes out.*

### Preconfig

A subscription containing at least one **App Service plan on any tier**, **Owner** or **Contributor** on that subscription, and Defender for Cloud already enabled on it ([Enable Defender for Cloud on your Azure subscription](https://learn.microsoft.com/azure/defender-for-cloud/get-started)).

### Configure

=== "Azure portal"

    1. Sign in to the [Azure portal](https://portal.azure.com) and search for **Microsoft Defender for Cloud**.
    2. In the Defender for Cloud menu, select **Environment settings**.
    3. Select the subscription that hosts your App Service plans.
    4. On the **Defender plans** page, set **App Service** to **On**.
    5. Select **Save**.

=== "Azure CLI"

    ```bash
    # Enable the App Service Defender plan on the current subscription.
    az security pricing create -n AppServices --tier "standard"

    # Confirm the state of every Defender plan on the subscription.
    az security pricing list --query "value[].{plan:name, tier:pricingTier}" -o table
    ```

=== "PowerShell"

    ```powershell
    # Enable the App Service Defender plan on the current subscription.
    Set-AzSecurityPricing -Name "AppServices" -PricingTier "Standard"

    # Confirm the state of every Defender plan on the subscription.
    Get-AzSecurityPricing | Format-Table Name, PricingTier
    ```

### Validate

1. Reopen **Defender for Cloud → Environment settings → &lt;subscription&gt; → Defender plans** and confirm **App Service** shows as **On**.
2. Run `az security pricing show -n AppServices` (or `Get-AzSecurityPricing -Name "AppServices"`) and confirm the tier is **Standard**.
3. Open **Defender for Cloud → Recommendations**, filter to your App Service resources, and confirm App Service recommendations are now being assessed.
4. Use the [coverage workbook](https://learn.microsoft.com/azure/defender-for-cloud/custom-dashboards-azure-workbooks) to confirm which subscriptions and resources the plan now covers.

!!! success "What 'good' looks like"
    The plan reports **On** for the subscription, App Service recommendations appear against your apps, and no deployment or agent step was required anywhere.

---

## Use case 2 — Understand and validate the alert surface

*A subdomain that used to serve a marketing campaign was decommissioned last quarter, but nobody removed the CNAME — you want the platform to tell you about that class of problem before an attacker finds it.*

### Preconfig

Use case 1 complete, **diagnostic settings enabled** on the apps (see [lab data](#generate-lab-data)), and read access to **Defender for Cloud → Security alerts**.

### Configure

=== "Understand the coverage"

    Defender for App Service alerts cover almost the complete list of **MITRE ATT&CK** tactics, from pre-attack to command and control:

    | Category | What Defender for Cloud looks for |
    |---|---|
    | **Pre-attack** | Execution of multiple types of **vulnerability scanners** attackers use to probe applications for weaknesses |
    | **Initial access** | Alerts powered by **Microsoft Defender Threat Intelligence**, including a known malicious IP address connecting to your App Service **FTP interface** |
    | **Execution** | Attempts to run **high privilege commands**, **Linux commands on a Windows App Service**, **fileless attack** behaviour, **digital currency mining** tools, and other suspicious code execution |
    | **Cloud native detection** | Web request log patterns indicating **remote code execution**, **injection attempts**, and **compromise indicators** |
    | **Workload runtime detection** | Suspicious runtime operations, including **process creation** events |
    | **Dangling DNS** | An App Service site was decommissioned while its custom domain (DNS entry) still exists |

    Work from the authoritative list rather than memory — see the [reference table of App Service alerts](https://learn.microsoft.com/azure/defender-for-cloud/alerts-azure-app-service).

=== "Enable the evidence"

    1. In the [Azure portal](https://portal.azure.com), open the App Service app → **Monitoring → Diagnostic settings**.
    2. Select **Add diagnostic setting**, choose the HTTP, console, application, audit, and platform log categories.
    3. Send them to your central **Log Analytics workspace**.
    4. Repeat for every app in scope, or apply the CLI command from [lab data](#generate-lab-data) across the subscription.

    !!! warning "Logs are not optional for investigations"
        Without diagnostic settings, the data available for incident investigation might be limited. Diagnostic logs capture HTTP traffic, application events, and platform-level activity — the evidence you need when analysing suspicious behaviour.

=== "Close the dangling DNS gap"

    1. Build a list of every **custom domain** bound to an App Service app in the subscription.
    2. Compare it against the records in your DNS zone (Azure DNS or external registrar).
    3. Make "delete the DNS record" a step in your **decommissioning runbook**, not an afterthought.
    4. Read [Prevent dangling DNS entries and avoid subdomain takeover](https://learn.microsoft.com/azure/security/fundamentals/subdomain-takeover) and adopt the preventive patterns it describes.

### Validate

1. Open **Defender for Cloud → Security alerts** and filter to resource type **App Service** — confirm the queue is reachable and that your triage owner can see it.
2. Confirm diagnostic logs are landing: query the Log Analytics workspace for App Service HTTP logs from the last hour and confirm rows are returned.
3. Decommission a **lab** app that has a custom domain bound, leave the DNS record in place, and confirm a dangling DNS alert is raised for that subscription.
4. Open any alert and confirm you can pivot from the alert into the App Service resource and its logs.

!!! tip "If the dangling DNS alert doesn't fire"
    Confirm the custom domain points **directly** to the App Service resource, and that Defender for Cloud has seen traffic to the site since protection was enabled — without those logs there is nothing to identify the custom domain with.

---

## Use case 3 — Harden App Service with the related recommendations

*Your last penetration test flagged an app still accepting an old TLS version and another with remote debugging left on — fix the whole class of issue from the recommendations list instead of app by app.*

### Preconfig

Use case 1 complete, **Security Admin** to review recommendations, and **Website Contributor** (or Contributor) on the apps so you can remediate them.

### Configure

=== "Azure portal"

    1. Open **Defender for Cloud → Recommendations**.
    2. Filter by **resource type = App Service** to see the hardening items raised against your apps and plans.
    3. Work the list in severity order. Typical items include enforcing the **latest TLS version**, requiring **HTTPS only**, turning **remote debugging off**, and using a **managed identity** instead of embedded credentials.
    4. Open each recommendation, review **Remediation steps**, select the unhealthy resources, and apply the fix (many App Service recommendations offer a **Fix** action).
    5. Re-check the resource in the recommendation's **Healthy resources** tab after remediation.

=== "Azure CLI"

    ```bash
    # Enforce HTTPS-only and a modern minimum TLS version on a web app.
    az webapp update --name "$APP" --resource-group "$RG" --https-only true

    az webapp config set --name "$APP" --resource-group "$RG" \
        --min-tls-version 1.2

    # Turn remote debugging off.
    az webapp config set --name "$APP" --resource-group "$RG" \
        --remote-debugging-enabled false

    # Prefer a managed identity over keys/connection strings in app settings.
    az webapp identity assign --name "$APP" --resource-group "$RG"
    ```

=== "PowerShell"

    ```powershell
    # Enforce HTTPS-only on the web app.
    Set-AzWebApp -ResourceGroupName $RG -Name $App -HttpsOnly $true

    # Assign a system-assigned managed identity to the app.
    Set-AzWebApp -ResourceGroupName $RG -Name $App -AssignIdentity $true

    # Review the current configuration you just changed.
    (Get-AzWebApp -ResourceGroupName $RG -Name $App).SiteConfig |
        Format-List MinTlsVersion, RemoteDebuggingEnabled, FtpsState
    ```

### Validate

1. Re-open **Defender for Cloud → Recommendations**, filter to App Service, and confirm the remediated apps have moved to **Healthy resources**.
2. Confirm the change on the resource itself: `az webapp show --name "$APP" --resource-group "$RG" --query "{https:httpsOnly}"` and `az webapp config show --name "$APP" --resource-group "$RG" --query "{tls:minTlsVersion, debug:remoteDebuggingEnabled}"`.
3. Browse the site over `http://` and confirm you are redirected to HTTPS.
4. Track the **secure score** contribution of the App Service recommendations over the following week to confirm the improvement holds.

!!! success "What 'good' looks like"
    App Service recommendations trend toward healthy, no app accepts an outdated TLS version, remote debugging is off outside active debugging windows, and backend access uses managed identity rather than secrets in app settings.

---

## Use case 4 — Investigate and automate

*An alert fires at 02:00 on a customer-facing app — you want it correlated with the rest of your estate in the Defender portal, an owner notified automatically, and a copy retained in Sentinel for the investigation write-up.*

### Preconfig

Use cases 1–3 complete, a **Log Analytics workspace** (and, for SIEM work, a **Microsoft Sentinel** workspace), and permission to create automation resources in the subscription.

### Configure

=== "Triage"

    1. Review alerts in **Defender for Cloud → Security alerts**, or centrally in the [Microsoft Defender portal](https://security.microsoft.com) — Defender for Cloud [integrates with Defender XDR](https://learn.microsoft.com/azure/defender-for-cloud/concept-integration-365) so App Service alerts are correlated into incidents alongside identity, endpoint, and cloud app signals.
    2. Open the alert, read the description and the affected resource, and follow the alert's own remediation guidance — see [Manage and respond to security alerts](https://learn.microsoft.com/azure/defender-for-cloud/manage-respond-alerts).
    3. Pivot into the App Service **diagnostic logs** for the same time window to establish what the request actually did.
    4. If a specific detection is expected behaviour in your environment, create a scoped **[suppression rule](https://learn.microsoft.com/azure/defender-for-cloud/alerts-suppression-rules)** rather than dismissing alerts one by one.

=== "Automate"

    1. In **Defender for Cloud**, use **workflow automation** to trigger a Logic App when an App Service alert is created — notify the app owner in Teams, open a ticket, and attach the resource ID.
    2. Keep the automation **notification-first** at the start. Add automated remediation only after you trust the signal.
    3. Scope the trigger tightly (subscription, resource group, severity) so a noisy detection can't flood your ticket queue.

=== "Export to Sentinel"

    1. Open **Defender for Cloud → Environment settings**, select the subscription, and configure **[continuous export](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export)** of **security alerts** and **recommendations**.
    2. Choose the export target — a **Log Analytics workspace** for Sentinel, or **Event Hubs** for a third-party SIEM.
    3. For SIEM patterns and connector guidance, follow [Stream alerts to a SIEM, SOAR, or IT Service Management solution](https://learn.microsoft.com/azure/defender-for-cloud/export-to-siem).
    4. Build a Sentinel workbook or analytics rule over the exported alerts so App Service detections join your existing incident workflow.

### Validate

1. Confirm an App Service alert appears in the [Microsoft Defender portal](https://security.microsoft.com) incident queue, not just in Defender for Cloud.
2. Trigger the workflow automation on a test alert and confirm the notification reaches the app owner with the resource ID.
3. Query the Sentinel workspace for exported Defender for Cloud alerts and confirm rows arrive for the App Service resource type.
4. Confirm any suppression rule you created has the intended scope and is **time-bounded** with a review date.

## Extensibility

- **Microsoft Sentinel / SIEM** — [continuous export](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export) and [stream to SIEM](https://learn.microsoft.com/azure/defender-for-cloud/export-to-siem) give you long-term retention and correlation with the rest of your estate. See the [Microsoft Sentinel lab](../../../sentinel/index.md).
- **Microsoft Defender XDR** — App Service alerts flow into the [Defender portal](https://learn.microsoft.com/azure/defender-for-cloud/concept-integration-365) so a web-app compromise, the identity that ran it, and the endpoint that followed appear as one incident.
- **Defender CSPM** — [attack path analysis](https://learn.microsoft.com/azure/defender-for-cloud/concept-attack-path) shows how an exposed app connects to sensitive data. See the [Defender CSPM lab](../cspm.md).
- **Other CWPP plans** — pair App Service with the plans covering the resources your app talks to (Key Vault, storage, databases). See the [CWPP overview](index.md).
- **Azure Monitor / Log Analytics** — diagnostic settings feed both investigation and your own detections.
- **Azure Policy** — enforce HTTPS-only, minimum TLS version, and diagnostic settings at scale so new apps start compliant.

### Integration requirements

| Integration | Requirement |
|---|---|
| Defender for App Service alerts | Defender for App Service plan enabled on the subscription |
| Useful alert investigation | Diagnostic settings enabled on the App Service resource |
| Dangling DNS detection | Plan enabled **before** the site is decommissioned, custom domain pointing directly at the App Service resource |
| Defender XDR incident correlation | Defender for Cloud connected to Defender XDR |
| Sentinel streaming | Continuous export configured to a Log Analytics workspace |
| Attack path analysis for the app | Defender CSPM plan enabled |

## Industry use cases

=== "Financial services"

    Internet-facing **customer portals** and payment APIs are the highest-value App Service targets. Enforce HTTPS-only and the latest TLS version, keep diagnostic logs in a regulated workspace, and route App Service alerts into the same incident queue the SOC already uses for card-data investigations.

=== "Telecommunication"

    Self-service and top-up portals run at high volume across many App Service plans. Use the recommendations to keep TLS and remote-debugging settings consistent across every plan, and rely on the pre-attack scanner detections to see reconnaissance against new endpoints early.

=== "Public sector & SOE"

    Campaign and citizen-service microsites are created and retired constantly — exactly the pattern that produces **dangling DNS**. Make DNS record deletion a mandatory decommissioning step, and keep the exported alert and recommendation history as audit evidence.

=== "Energy & resources"

    Contractor and supplier portals often bridge into operational networks. Replace embedded credentials with **managed identity**, keep remote debugging off, and correlate App Service alerts with the plans protecting the storage and key vaults those portals reach.

=== "Manufacturing & conglomerates"

    Business units run their own App Service subscriptions with different maturity levels. Enable the plan across all of them, use the coverage workbook to prove it, and use continuous export so a single SOC can triage every business unit's web tier.

## Change management & rollout

Enabling Defender for App Service is a **non-disruptive** change — there is no agent, no restart, and no traffic path change. The two things that need managing are **cost** (billing follows compute instances across all App Service plan tiers, plus diagnostic log ingestion) and **alert ownership** (a new queue nobody has agreed to work is worse than no queue).

| Phase | What you do | Who's affected | Move on when… |
|---|---|---|---|
| **1. Pilot** | Enable the plan on one non-production subscription; turn on diagnostic settings for its apps; review the recommendations and the alert queue. | Platform + security team | You have a week of clean telemetry and a named alert owner |
| **2. Expand** | Enable on the subscriptions of one or two business units; remediate TLS, HTTPS-only, remote debugging, and identity recommendations; agree a decommissioning runbook that deletes DNS records. | Selected app teams | Recommendations trend healthy and cost is within the modelled estimate |
| **3. Tenant-wide** | Enable on every subscription that hosts App Service plans; enforce logging and hardening with Azure Policy; confirm coverage with the coverage workbook. | All app teams | Coverage workbook shows no uncovered App Service subscriptions |
| **4. Operate** | Triage alerts in the Defender portal, review suppression rules monthly, keep continuous export healthy, and re-check custom domain hygiene each quarter. | Ongoing | — |

!!! tip "Least-disruption levers"
    - **Start in a safe mode:** enable the plan on a **non-production subscription** first and keep automation **notification-only** until the signal is trusted.
    - **Communicate first:** tell app owners that new recommendations and alerts will appear against their apps, who triages them, and what the expected response time is.
    - **Keep a rollback path:** the plan can be set back to the free tier per subscription at any time (`az security pricing create -n AppServices --tier "free"`), and diagnostic settings can be removed without touching the app.
    - **Log the change:** record the subscription, plan, date, and cost estimate in your change-management system before enabling on production.

## Summary & golden rules

- The plan is **natively integrated** — enabling it is a subscription-level switch with no agent, no onboarding, and no downtime.
- **Diagnostic settings are the investigation surface.** Without them, an alert tells you *that* something happened but not *what*.
- **Dangling DNS is a process problem, not a detection problem** — Defender tells you about newly orphaned domains, but only deleting the DNS record removes the risk.
- Detection without remediation is theatre: work the **App Service recommendations** (TLS, HTTPS-only, remote debugging, managed identity) as seriously as you work the alerts.

## Sources

- [Overview of Defender for App Service](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-app-service-introduction)
- [Alerts for Azure App Service](https://learn.microsoft.com/azure/defender-for-cloud/alerts-azure-app-service)
- [Prevent dangling DNS entries and avoid subdomain takeover](https://learn.microsoft.com/azure/security/fundamentals/subdomain-takeover)
- [Enable enhanced security features](https://learn.microsoft.com/azure/defender-for-cloud/connect-azure-subscription)
- [Enable Defender for Cloud on your Azure subscription](https://learn.microsoft.com/azure/defender-for-cloud/get-started)
- [Defender for Cloud support matrices for Azure commercial/other clouds](https://learn.microsoft.com/azure/defender-for-cloud/support-matrix-defender-for-cloud)
- [Estimate costs with the Defender for Cloud cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator)
- [Manage and respond to security alerts](https://learn.microsoft.com/azure/defender-for-cloud/manage-respond-alerts)
- [Suppress security alerts](https://learn.microsoft.com/azure/defender-for-cloud/alerts-suppression-rules)
- [Continuous export](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export)
- [Stream alerts to a SIEM, SOAR, or IT Service Management solution](https://learn.microsoft.com/azure/defender-for-cloud/export-to-siem)
- [Defender for Cloud and Microsoft Defender XDR integration](https://learn.microsoft.com/azure/defender-for-cloud/concept-integration-365)
- [Azure workbooks in Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/custom-dashboards-azure-workbooks)
- [Set-AzSecurityPricing](https://learn.microsoft.com/powershell/module/az.security/set-azsecuritypricing)
