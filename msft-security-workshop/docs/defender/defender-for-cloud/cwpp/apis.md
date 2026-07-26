---
title: Defender for APIs
description: >-
  Microsoft Defender for APIs — full lifecycle protection for APIs published in
  Azure API Management, with inventory, security posture, data classification,
  runtime threat detection, attack paths, and SIEM integration.
---

# Microsoft Defender for APIs

*Discover every API you publish, find the unauthenticated and unused ones, classify the sensitive data flowing through them, and detect runtime attacks — configured, validated, and rolled out, all on this page.*

## Lab details

| Level | Audience | Estimated time | What you'll build |
|---|---|---|---|
| 300 · Advanced | Cloud security engineer / API platform owner / SOC analyst | ~3 hrs (all 5 surfaces) | A protected API estate: the Defender for APIs plan sized and enabled, Azure API Management APIs onboarded, an inventory with authentication and data-classification findings, runtime threat detection triaged, attack paths explored in Defender CSPM, and alerts exported to Microsoft Sentinel |

!!! info "Complexity: High · Est. time: ~3 hrs total (all 5 surfaces) · ~30 min for the first onboarded API collection"
    Enabling the plan is fast, but **onboarding is a second, separate step** — and the dashboard needs traffic before it says anything useful. Onboarded APIs take up to **50 minutes** to appear in the Recommendations tab, and security insights appear in the API security dashboard within **40 minutes** of onboarding. Plan the lab around that wait.

!!! warning "Plan sizing and billing unit"
    Defender for Cloud plans are enabled **per subscription** and billed on **consumption**. Defender for APIs has **five pricing plans**, each with a different **entitlement limit** and monthly fee, and *"billing is done at the subscription level"* based on the **total amount of API traffic monitored over the month**. Traffic counted toward billing **resets to 0 at the start of each month**, and **overages** are computed on traffic exceeding the entitlement limit. By default, subscriptions are opted into **Plan 1**, which can lead to unexpected overages if your subscription has API traffic higher than the one-million-API-calls entitlement. Size your plan from real metrics (Use case 1) and check the [Defender for Cloud pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/) and [cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator) first.

## Why this matters

APIs are where the business logic and the data actually live, and they are usually the least inventoried surface an organization owns. Defender for APIs helps you gain visibility into **business-critical APIs**, investigate and improve your API security posture, prioritize vulnerability fixes, and quickly detect **active real-time threats** — including the [OWASP API Top 10](https://owasp.org/www-project-api-security/). Crucially, it answers questions no scanner can: *which of my published endpoints are unauthenticated, which have received no traffic in 30 days, and which are carrying sensitive data right now?*

## Overview video

<div class="video-embed">
<iframe src="https://www.youtube-nocookie.com/embed/svtY5SxztFs" title="Microsoft Mechanics: Architect More Secure Cloud Apps" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p class="video-caption"><strong>▶ Watch — Architecting more secure cloud apps and APIs</strong><br>Microsoft Mechanics · 13:33 — Authentication, secret handling, and exposure decisions for cloud application endpoints. It is the design context for the unauthenticated and inactive endpoints that Defender for APIs flags in Use case 2.</p>

## Introduction

**Microsoft Defender for APIs** is a plan provided by Microsoft Defender for Cloud that offers **full lifecycle protection, detection, and response coverage for APIs**. It currently provides security for APIs published in **Azure API Management**, and can be onboarded either in the Defender for Cloud portal or within the API Management instance in the Azure portal.

```mermaid
flowchart LR
    CLI[API consumers] --> APIM["Azure API Management<br/>published APIs"]
    APIM --> BE[Backend services and data]
    APIM --> DFA["Defender for APIs<br/>ingests and monitors API traffic"]
    DFA --> INV["Inventory<br/>collections · endpoints · services"]
    DFA --> FIND["Security findings<br/>external · unused · unauthenticated"]
    DFA --> CLASS["API data classification<br/>sensitive data in request/response"]
    DFA --> RT["Runtime threat detection<br/>ML + rule-based analytics"]
    INV --> REC["Recommendations<br/>harden at-risk surfaces"]
    FIND --> REC
    CLASS --> REC
    RT --> ALR[Security alerts]
    REC --> CSPM["Defender CSPM<br/>cloud security graph · attack paths"]
    ALR --> SIEM["Defender XDR · Microsoft Sentinel"]
```

!!! tip "Two steps, not one"
    Activating the plan at subscription level does not protect anything by itself — *"Defender for APIs protects only those APIs that are onboarded to Defender for APIs."* You activate the plan, then complete the second step of onboarding by fixing the onboarding recommendation.

## Core concepts

| Term | What it means |
|---|---|
| **API collection** | A group of API endpoints in the inventory, corresponding to an API published in Azure API Management |
| **API endpoint** | An individual operation — a URL path plus HTTP method, as defined in Azure API Management |
| **Onboarding** | The second step that puts a specific API under Defender for APIs protection |
| **Entitlement limit** | The monthly API-call volume included in the pricing plan you select |
| **Awaiting data** | Dashboard status for endpoints that haven't received any traffic since onboarding |
| **30 days unused** | Endpoints with no API call traffic in the last 30 days are marked **Inactive** |
| **Unauthenticated** | No subscription key, JWT validation, client certificate, or Microsoft Entra token validation executed during the API call |
| **External traffic observed date** | When external API traffic was last seen going to or from the endpoint |
| **API data classification** | Classification of API request and response bodies based on supported data types |
| **Cloud security graph** | The Defender CSPM graph that connects assets and exposes risks, vulnerabilities, and lateral movement paths |
| **Cloud security explorer** | The query interface over that graph, with built-in templates for risky API assets |

## Prerequisites

=== "Licensing"

    - An Azure subscription with **[Microsoft Defender for Cloud enabled](https://learn.microsoft.com/azure/defender-for-cloud/get-started)**.
    - **Defender for APIs** enabled at the **subscription level**, with a pricing plan sized to your API traffic — five plans exist with different entitlement limits and monthly fees. See the [pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/) and [cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator).
    - Use cases 4 relies on the **Defender CSPM** plan for cloud security graph, attack paths, and cloud security explorer.
    - Review [Defender for APIs support, permissions, and requirements](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-apis-prepare) before you begin.

=== "Roles"

    - **Subscription Owner** or **Contributor** — to enable the plan and select the pricing plan in **Environment settings**.
    - **Security Admin** — to work recommendations, create suppression rules, and configure automation.
    - **API Management Service Contributor** (or equivalent) — to onboard APIs from within the API Management instance and to change API policies.
    - **Monitoring Reader** on the API Management service — to run the metrics query used for plan sizing.
    - **Security Reader** — read-only review of the API security dashboard, findings, and alerts.

=== "Scope & limits"

    - Defender for APIs currently provides security for **APIs published in Azure API Management** — set up an instance first if you don't have one.
    - The plan is enabled at **subscription** scope; onboarding is per **API**.
    - Protection applies **only to onboarded APIs** — activating the plan is not sufficient.
    - After enabling, onboarded APIs take up to **50 minutes** to appear in the **Recommendations** tab; security insights appear in **Workload protections → API security** within **40 minutes** of onboarding.
    - Endpoints that haven't received traffic since onboarding display **Awaiting data** — the inventory needs real traffic to produce findings.
    - Attack paths and the cloud security explorer for API assets require **Defender CSPM** enabled alongside Defender for APIs.

=== "Before you start"

    - Confirm the APIs you want to secure are published in [Azure API Management](https://learn.microsoft.com/azure/api-management/api-management-key-concepts).
    - Run the **30-day request metric** for every API Management service in the subscription so you can pick the right pricing plan (Use case 1).
    - Agree who owns API security findings — the API platform team, the app teams, or both.
    - Decide the SIEM destination for alerts before you generate any.

## What you'll accomplish

By the end of this lab you will:

- [x] **Enable Defender for APIs** with a correctly sized pricing plan and **onboard** your Azure API Management APIs
- [x] Review **API security posture** — inventory, unauthenticated and unused APIs, and sensitive data exposure in API traffic
- [x] Understand and triage **runtime threat detection** for APIs, including OWASP API Top 10 abuse
- [x] **Prioritize with attack paths and cloud security explorer** (Defender CSPM) and remediate the recommendations
- [x] **Automate** — workflow automation, continuous export, and enforcement through API Management and WAF policies

## Use cases covered

Each use case is one way to implement Microsoft Defender for APIs, walked through as **preconfig → configure → validate**:

| # | Surface | What you configure | Time |
|---|---|---|---|
| 1 | **Plan enablement & onboarding** | Plan sizing, subscription enablement, API onboarding | ~30 min |
| 2 | **API security posture** | Inventory, auth findings, unused APIs, data classification | ~45 min |
| 3 | **Runtime threat detection** | Alert surface, OWASP API abuse, triage | ~45 min |
| 4 | **Attack paths & explorer** | Defender CSPM graph, query templates, remediation | ~30 min |
| 5 | **Automate & enforce** | Workflow automation, export, APIM/WAF policies | ~30 min |

## Generate lab data

"Lab data" here is an **Azure API Management instance with a published API and real traffic**, because Defender for APIs findings depend entirely on observed calls. Run this in a lab subscription only.

```bash
# Azure CLI — lab API Management environment for Defender for APIs.
LOC="southeastasia"
RG="rg-mdc-apis-lab"
APIM="apim-mdc-lab-$RANDOM"
PUB_EMAIL="apiadmin@contoso.com"
PUB_NAME="Contoso API Platform"

az group create --name "$RG" --location "$LOC"

# 1. API Management instance. Provisioning takes a while — start it early.
az apim create --name "$APIM" --resource-group "$RG" --location "$LOC" \
    --publisher-email "$PUB_EMAIL" --publisher-name "$PUB_NAME" \
    --sku-name Developer

# 2. Publish a sample API so the inventory has something to discover.
az apim api import --resource-group "$RG" --service-name "$APIM" \
    --path "conference" --api-id "demo-conference-api" \
    --specification-format OpenApi \
    --specification-url "https://conferenceapi.azurewebsites.net?format=json"

az apim api list --resource-group "$RG" --service-name "$APIM" \
    --query "[].{id:name, path:path, protocols:protocols}" -o table
```

```bash
# 3. Size the plan: total requests across the last 30 days for this service.
#    Portal equivalent: API Management -> Monitoring -> Metrics, Last 30 days,
#    Metric Namespace = "API Management service standard metrics",
#    Metric = Requests, Aggregation = Sum.
APIM_ID=$(az apim show --name "$APIM" --resource-group "$RG" --query id -o tsv)

az monitor metrics list --resource "$APIM_ID" \
    --metric "Requests" --aggregation Total \
    --start-time "$(date -u -d '30 days ago' +%Y-%m-%dT%H:%M:%SZ)" \
    --interval P1D -o table
```

!!! warning "Repeat the sizing query per API Management service"
    The metrics query is **per API Management service**. To estimate traffic for *all* API Management services in the subscription, change the scope to each service, re-run the query, and **sum** the results. If you don't have access to run it, ask your API Management administrator or your Microsoft account manager.

## Recommended policy setup

!!! tip "Onboard everything, then let the inventory tell you what to delete"
    The fastest security win in this plan is not a detection — it is the list of **unauthenticated** and **30-days-unused** endpoints. Onboard broadly first; the findings will tell you which APIs to authenticate, which to retire, and which to prioritise.

| Setting | Recommended start |
|---|---|
| Pricing plan | Sized from **actual 30-day request volume**, not the default Plan 1 |
| Plan scope | Every subscription hosting API Management, starting with one non-production subscription |
| Onboarding | **All** APIs in scope, via the onboarding recommendation's **Fix** action |
| Unauthenticated endpoints | Zero tolerance in production — enforce subscription keys, JWT validation, client certificates, or Microsoft Entra token validation |
| Unused endpoints | Review anything **Inactive** for 30 days; disable and remove what nobody calls |
| Sensitive data | Prioritise remediation on collections where data classification flags sensitive request/response bodies |
| Defender CSPM | **On**, so API risk is prioritised by attack path rather than by severity label alone |
| Alert routing | API platform team **and** SOC; continuous export to Sentinel |

## Use case 1 — Enable Defender for APIs and onboard Azure API Management APIs

*Your platform publishes 120 APIs through three API Management services, nobody knows the real call volume, and the subscription is silently sitting on the default plan — size the plan from metrics, enable it, and onboard every API.*

### Preconfig

APIs published in **Azure API Management**, [Defender for Cloud enabled](https://learn.microsoft.com/azure/defender-for-cloud/get-started) on the subscription, **Owner** or **Contributor** on the subscription, and the [support, permissions, and requirements](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-apis-prepare) reviewed.

### Configure

=== "Azure portal"

    **Size and enable the plan**

    1. Sign in to the [Azure portal](https://portal.azure.com) and open **Microsoft Defender for Cloud → Environment settings**.
    2. Select the subscription that contains the managed APIs you want to protect.
    3. Select **Details** under the pricing column for the **APIs** plan.
    4. Select the plan suitable for your subscription's traffic (use the metric from [lab data](#generate-lab-data)).
    5. Select **Save**.

    **Onboard the APIs**

    1. In the Defender for Cloud portal, select **Recommendations**.
    2. Search for *Defender for APIs*.
    3. Under **Enable enhanced security features**, select the recommendation **Azure API Management APIs should be onboarded to Defender for APIs**.
    4. Review the recommendation severity, update interval, description, and remediation steps.
    5. Review the resources in scope — **Unhealthy resources** (not onboarded), **Healthy resources** (onboarded), and **Not applicable resources**.
    6. In **Unhealthy resources**, select the APIs you want to protect and select **Fix**.
    7. In **Fixing resources**, review the selected APIs and select **Fix resources**.
    8. Verify that remediation was successful.

=== "From API Management"

    You can also [enable Defender for APIs within an API Management instance](https://learn.microsoft.com/azure/api-management/protect-with-defender-for-apis) in the Azure portal — useful when the API platform team owns onboarding and the security team owns the plan.

    With the plan enabled, you receive **API security recommendations and alerts in the Azure API Management portal**, so API owners see their own findings without needing access to Defender for Cloud.

=== "Verify with CLI"

    ```bash
    # Confirm which Defender plans are active on the subscription.
    az security pricing list --query "value[].{plan:name, tier:pricingTier}" -o table

    # Confirm the APIs you expect to protect are actually published in APIM.
    az apim api list --resource-group "$RG" --service-name "$APIM" \
        --query "[].{id:name, path:path}" -o table
    ```

### Validate

1. Reopen **Environment settings → &lt;subscription&gt;** and confirm the **APIs** plan is on and shows the pricing plan you selected.
2. Re-open the recommendation **Azure API Management APIs should be onboarded to Defender for APIs** and confirm your APIs have moved from **Unhealthy** to **Healthy resources**.
3. Wait up to **50 minutes**, then confirm onboarded APIs appear in the **Recommendations** tab.
4. Open **Defender for Cloud → Workload protections → API security** and confirm the dashboard shows the onboarded API collections, endpoints, and API Management services — allow up to **40 minutes** after onboarding.
5. Use the [coverage workbook](https://learn.microsoft.com/azure/defender-for-cloud/custom-dashboards-azure-workbooks) to confirm which subscriptions and resources the plan covers.

!!! success "What 'good' looks like"
    The plan is on with a **traffic-appropriate** pricing plan, the onboarding recommendation is healthy, and the API security dashboard lists your collections with real endpoint counts.

---

## Use case 2 — API security posture

*Your audit asks a simple question — "which of our public APIs accept requests without authentication, and do any of them return personal data?" — and today nobody can answer it. Use the inventory to answer it in an afternoon.*

### Preconfig

Use case 1 complete and **real traffic** flowing through the onboarded APIs. Endpoints with no traffic since onboarding show **Awaiting data** and produce no findings.

### Configure

=== "Read the inventory"

    1. Open **Defender for Cloud → Workload protections → API security**.
    2. Review the aggregated view — the number of onboarded APIs broken down by **API collections**, **endpoints**, and **Azure API Management services**.
    3. Drill into an API collection to review the security findings for its onboarded endpoints.

    Each endpoint row carries:

    | Field | What it tells you |
    |---|---|
    | **Endpoint name** | The name of the API endpoint/operation as defined in Azure API Management |
    | **Endpoint** | The URL path and the HTTP method |
    | **Last called data (UTC)** | When API traffic was last observed to or from the endpoint |
    | **30 days unused** | Whether the endpoint received any call traffic in the last 30 days; no traffic marks it **Inactive** |
    | **Authentication** | Whether a monitored endpoint has **no authentication** |
    | **External traffic observed date** | When external API traffic was last seen for the endpoint |
    | **Data classification** | Classification of request and response bodies based on supported data types |

=== "Understand the authentication finding"

    For APIs published in Azure API Management, Defender for APIs assesses authentication by verifying:

    - The presence of **Azure API Management subscription keys** for APIs or products where subscription is required.
    - The execution of policies for validating **JWTs**, **client certificates**, and **Microsoft Entra tokens**.

    If **none** of these mechanisms is executed during the API call, the API is marked **unauthenticated**. Treat every unauthenticated production endpoint as a finding to fix, not a label to explain away.

=== "Work the recommendations"

    1. Open **Defender for Cloud → Recommendations** and filter to your API resources.
    2. Defender for APIs provides recommendations to **onboard APIs** to the plan, to **disable and remove unused APIs**, and best-practice recommendations for **security, authentication, and access control** — the full list is in the [API recommendations reference](https://learn.microsoft.com/azure/defender-for-cloud/recommendations-reference-api).
    3. Work them by risk priority, remediating at the API Management policy layer where possible so the fix applies to every operation in the API.
    4. Re-check the recommendation's **Healthy resources** tab after remediation.

### Validate

1. Produce a list of every endpoint marked **unauthenticated** and confirm each one is either fixed or has a documented, time-bound exception.
2. Produce a list of every endpoint marked **Inactive** (30 days unused) and confirm each is scheduled for removal or justified.
3. Confirm at least one collection shows **data classification** results, and confirm those collections are prioritised in your remediation order.
4. Confirm no expected endpoint is still stuck on **Awaiting data** — if it is, verify the API is actually receiving traffic.
5. Confirm the API owners can see their own findings, either in Defender for Cloud or in the API Management portal.

!!! tip "Unused is a security finding, not a housekeeping item"
    An endpoint nobody calls is an endpoint nobody watches, nobody patches, and nobody notices being abused. The recommendation to **disable and remove unused APIs** is one of the highest-value, lowest-risk actions in this plan.

---

## Use case 3 — Runtime threat detection for APIs

*A partner integration key leaks and starts being replayed from a new region at ten times the normal rate, hitting a single endpoint with malformed parameters — you want that to surface as an alert with the endpoint, the pattern, and a triage path.*

### Preconfig

Use cases 1–2 complete, sustained real traffic through the onboarded APIs, and a named triage owner for API alerts.

### Configure

=== "Understand the detection surface"

    Defender for APIs **monitors runtime traffic and threat intelligence feeds** and issues threat detection alerts. Documented coverage includes:

    - The **top 10 OWASP API threats** — see the [OWASP API Security Project](https://owasp.org/www-project-api-security/).
    - **Data exfiltration**.
    - **Volumetric attacks**.
    - **Anomalous and suspicious API parameters**.
    - **Traffic and IP access anomalies**.
    - **Usage patterns**.

    Detection uses **machine-learning and rule-based analytics** over ingested API traffic. Check the current catalogue in the [security alerts reference](https://learn.microsoft.com/azure/defender-for-cloud/alerts-reference) rather than relying on memory.

=== "Triage"

    1. Review alerts in **Defender for Cloud → Security alerts**, or centrally in the [Microsoft Defender portal](https://security.microsoft.com) — Defender for Cloud [integrates with Defender XDR](https://learn.microsoft.com/azure/defender-for-cloud/concept-integration-365).
    2. Follow the alert's own guidance — see [Manage and respond to security alerts](https://learn.microsoft.com/azure/defender-for-cloud/manage-respond-alerts).
    3. Pivot from the alert to the **endpoint** in the API security dashboard: is it authenticated, is it external-facing, does data classification flag sensitive content?
    4. Correlate with **API Management** telemetry for the same window — caller, subscription key or token, response codes, and latency.
    5. Decide the containment action at the API Management layer: revoke or rotate the subscription key, tighten the rate limit, or block the caller.

=== "Tune"

    1. For confirmed benign patterns — a load test, a documented bulk-export job — create a scoped **[suppression rule](https://learn.microsoft.com/azure/defender-for-cloud/alerts-suppression-rules)** rather than dismissing alerts one at a time.
    2. Scope the rule to the specific subscription and, where supported, the specific entity; give it an owner and an expiry date.
    3. Never suppress data-exfiltration detections on a collection where data classification has flagged sensitive content.

### Validate

1. Confirm API alerts reach both **Defender for Cloud → Security alerts** and the **Defender portal** incident queue.
2. Confirm the triage owner can pivot from an alert to the endpoint's posture (authentication, external exposure, data classification) in under a minute.
3. Rehearse a containment action on a lab API — rotate a subscription key and confirm the caller is denied.
4. Confirm every suppression rule is scoped, owned, and time-bounded, and that none of them covers a sensitive-data collection.

---

## Use case 4 — Prioritize with attack paths and cloud security explorer

*You have 300 API recommendations and capacity to fix twenty this sprint — use the cloud security graph to pick the twenty that actually sit on a path to sensitive data.*

### Preconfig

Use cases 1–3 complete **and the [Defender CSPM](https://learn.microsoft.com/azure/defender-for-cloud/concept-cloud-security-posture-management) plan enabled** on the same subscription. Without Defender CSPM there is no cloud security graph, no attack paths, and no cloud security explorer for API assets.

### Configure

=== "Explore the graph"

    1. Open **Defender for Cloud → Cloud Security Explorer**.
    2. Use the **built-in query templates** — there are **two templates available for identifying your risky API assets**, usable with a single click.
    3. Extend a template into your own query: for example, unauthenticated endpoints that are externally reachable and belong to a collection with sensitive data classification.
    4. Save the queries your team will re-run each sprint.

    The [cloud security graph](https://learn.microsoft.com/azure/defender-for-cloud/concept-attack-path) analyses assets and connections across your organization to expose risks, vulnerabilities, and possible **lateral movement paths**. When Defender for APIs is enabled together with Defender CSPM, you can query it to locate, identify, and remediate **API assets, security issues, and risks**.

=== "Work the attack paths"

    1. Open **Defender for Cloud → Attack path analysis**.
    2. Filter to paths that begin at an API asset — typically an internet-exposed, unauthenticated endpoint.
    3. For each path, read the full chain to the target (backend service, storage, database) rather than fixing only the first node.
    4. Remediate at the **chokepoint** — often a single API Management policy change removes an entire class of paths.
    5. Re-run the path after remediation and confirm it no longer resolves.

=== "Prioritise the backlog"

    1. Rank recommendations by whether they appear on an attack path, then by data classification, then by external exposure.
    2. Convert the top items into sprint work with named owners.
    3. Track progress with an [Azure workbook](https://learn.microsoft.com/azure/defender-for-cloud/custom-dashboards-azure-workbooks) so the trend, not the raw count, is what leadership sees.

### Validate

1. Confirm the two built-in API query templates run and return results for your environment.
2. Confirm at least one attack path involving an API asset is visible, and that you can name every hop in it.
3. Remediate one path end-to-end and confirm it disappears from attack path analysis after the next assessment.
4. Confirm the sprint backlog is ordered by attack path and data sensitivity, not by raw severity label.

!!! success "What 'good' looks like"
    Your remediation queue is short, ordered by real reachability to sensitive data, and every item on it has an owner and a sprint.

---

## Use case 5 — Automate and enforce

*You have proven the findings are real. Now make them self-service: alerts land in Sentinel, API owners get notified in their own portal, and the fixes you keep making by hand become API Management and WAF policy.*

### Preconfig

Use cases 1–4 complete, a **Log Analytics workspace** (ideally the one backing **Microsoft Sentinel**), permission to create automation resources, and change control for API Management policies.

### Configure

=== "Automate the response"

    1. In **Defender for Cloud**, use **workflow automation** to trigger a Logic App when an API alert or a high-severity API recommendation is created — notify the API owner in Teams, open a ticket, and attach the collection and endpoint.
    2. Keep automation **notification-first**. Automatically throttling a production API on a single anomaly detection is an outage you caused.
    3. Scope triggers by subscription and severity so lab traffic can't page the on-call engineer.

=== "Export to SIEM"

    1. Open **Defender for Cloud → Environment settings**, select the subscription, and configure **[continuous export](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export)** of security alerts and recommendations.
    2. Target the **Log Analytics workspace** backing Microsoft Sentinel, or **Event Hubs** for a third-party SIEM — see [Stream alerts to a SIEM, SOAR, or IT Service Management solution](https://learn.microsoft.com/azure/defender-for-cloud/export-to-siem).
    3. Defender for Cloud alerts and recommendations can be exported into SIEM systems such as Microsoft Sentinel for investigation within **existing threat response workflows**, which is the point — API alerts should not live in their own silo.
    4. Join exported alerts with API Management diagnostic logs in the same workspace to build the full request story.

=== "Enforce in API Management and the WAF"

    1. Turn the recurring findings into **API Management policy**: require a subscription key where the product demands it, and execute policies that validate **JWTs**, **client certificates**, or **Microsoft Entra tokens** on every API that the inventory marked unauthenticated.
    2. Apply the policy at **API or product scope** rather than per operation so new operations inherit it.
    3. Add **rate limiting and quota** policies to blunt the volumetric and wallet-style abuse patterns the runtime detections surface.
    4. In front of API Management, use your **web application firewall** to block the request classes you never want to reach the gateway, and keep WAF and API Management rules consistent so a fix in one isn't undone by the other.
    5. Because the plan is enabled, API owners also receive **API security recommendations and alerts in the Azure API Management portal** — point them there so remediation happens where they already work ([Protect APIs with Defender for APIs](https://learn.microsoft.com/azure/api-management/protect-with-defender-for-apis)).

### Validate

1. Trigger the workflow automation on a test alert and confirm the API owner receives the collection and endpoint details.
2. Query the Sentinel workspace and confirm exported Defender for Cloud API alerts and recommendations are present and joinable with API Management logs.
3. Call a previously unauthenticated endpoint without credentials and confirm the new API Management policy rejects it.
4. Re-check the inventory after the policy change and confirm the endpoint is no longer marked **unauthenticated**.
5. Confirm API owners can see recommendations and alerts inside the API Management portal.

## Extensibility

- **Microsoft Sentinel / SIEM** — [continuous export](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export) and [stream to SIEM](https://learn.microsoft.com/azure/defender-for-cloud/export-to-siem) put API alerts into your existing threat response workflow. See the [Microsoft Sentinel lab](../../../sentinel/index.md).
- **Microsoft Defender XDR** — [Defender for Cloud integration](https://learn.microsoft.com/azure/defender-for-cloud/concept-integration-365) correlates API abuse with the identity and endpoint behind it.
- **Defender CSPM** — required for the cloud security graph, attack paths, and cloud security explorer over API assets. See the [Defender CSPM lab](../cspm.md).
- **Azure API Management** — the enforcement point: subscription keys, JWT and certificate validation, rate limits, and quotas. Onboarding and findings are available [directly in the API Management portal](https://learn.microsoft.com/azure/api-management/protect-with-defender-for-apis).
- **Defender for App Service** — many API backends run on App Service; pair the two plans for gateway-to-runtime coverage. See the [Defender for App Service lab](app-service.md).
- **Other CWPP plans** — protect the data stores the APIs reach. See the [CWPP overview](index.md).
- **Azure workbooks** — the [coverage workbook](https://learn.microsoft.com/azure/defender-for-cloud/custom-dashboards-azure-workbooks) shows which plans are enabled on which subscriptions and resources.

### Integration requirements

| Integration | Requirement |
|---|---|
| API inventory, findings, and alerts | Defender for APIs enabled **and** the API onboarded |
| Any findings at all for an endpoint | Observed API traffic since onboarding (otherwise **Awaiting data**) |
| Attack paths and cloud security explorer for APIs | **Defender CSPM** plan enabled alongside Defender for APIs |
| Recommendations and alerts inside API Management | Defender for APIs plan enabled on the subscription |
| Defender XDR incident correlation | Defender for Cloud connected to Defender XDR |
| Sentinel streaming | Continuous export configured to a Log Analytics workspace |
| Correct billing | A pricing plan sized to the subscription's monthly API traffic |

## Industry use cases

=== "Financial services"

    Open-banking and payment APIs are the regulated surface. Use data classification to prove which collections carry account data, enforce token validation at product scope, and export every alert to the SIEM for the statutory retention period.

=== "Telecommunication"

    Partner and dealer APIs run at enormous volume, so plan sizing is a real cost decision — measure 30-day request totals per API Management service before selecting a plan, and use rate limiting to contain volumetric abuse.

=== "Public sector & SOE"

    Citizen-service APIs accumulate over years and are rarely retired. The **30-days-unused** finding is the fastest way to shrink that surface, and the onboarding recommendation history is defensible audit evidence.

=== "Energy & resources"

    APIs bridging corporate systems to field and plant data must never be unauthenticated. Treat any unauthenticated finding on those collections as a P1, and enforce client-certificate validation at the gateway.

=== "Manufacturing & conglomerates"

    Supplier and logistics integrations are published by many business units through different API Management services. Enable the plan on every subscription, onboard everything, and give each BU its findings in the API Management portal while a central SOC triages the alerts.

## Change management & rollout

Enabling Defender for APIs does not change how traffic is routed, but it does two things that need managing: it **starts consumption-based billing tied to API call volume**, and it produces findings — unauthenticated endpoints, unused endpoints — that will land on application teams who did not ask for them. Size the plan from real metrics and agree ownership of findings before you onboard broadly.

| Phase | What you do | Who's affected | Move on when… |
|---|---|---|---|
| **1. Pilot** | Measure 30-day request volume; enable the plan on one non-production subscription with the right pricing plan; onboard one API collection; wait for the dashboard to populate. | API platform + security team | The dashboard shows real endpoints and findings, and cost matches the estimate |
| **2. Expand** | Onboard the remaining APIs in that subscription; fix unauthenticated endpoints at product scope; retire unused endpoints; triage the first runtime alerts. | Selected API owners | Unauthenticated count trends to zero and alert volume is understood |
| **3. Tenant-wide** | Enable and onboard across every subscription with API Management; enable Defender CSPM for attack paths; confirm coverage in the coverage workbook. | All API owners | No unonboarded APIs and no uncovered subscriptions |
| **4. Operate** | Review inventory findings each sprint, re-measure traffic before each billing cycle, keep continuous export healthy, and re-run the explorer queries. | Ongoing | — |

!!! tip "Least-disruption levers"
    - **Start in a safe mode:** onboard a **non-production** API collection first, and keep automation **notification-only** until the runtime signal is trusted.
    - **Communicate first:** tell API owners that unauthenticated and unused endpoints will be published as findings against their APIs, who triages them, and what the remediation window is.
    - **Keep a rollback path:** the plan tier can be changed or the plan disabled per subscription in **Environment settings**, and API Management policy changes should be staged in a revision before going live.
    - **Log the change:** record the subscription, pricing plan selected, measured traffic, and onboarded API list in your change-management system.

## Summary & golden rules

- **Enabling is not protecting.** Defender for APIs protects only the APIs you explicitly **onboard**, and the dashboard needs real traffic before it can tell you anything.
- **Size the plan from measured traffic.** The default is Plan 1, and overages are computed on traffic above the entitlement limit for the whole subscription.
- The inventory findings — **unauthenticated**, **30 days unused**, **sensitive data classification** — are usually worth more than any single alert. Fix them at **product scope in API Management**, not endpoint by endpoint.
- Prioritise with **Defender CSPM attack paths**, not raw severity counts, and export everything to Sentinel so API detections join the workflows the SOC already runs.

## Sources

- [About Microsoft Defender for APIs](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-apis-introduction)
- [Protect your APIs with Defender for APIs](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-apis-deploy)
- [Defender for APIs support, permissions, and requirements](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-apis-prepare)
- [Enable Defender for APIs within an API Management instance](https://learn.microsoft.com/azure/api-management/protect-with-defender-for-apis)
- [Azure API Management key concepts](https://learn.microsoft.com/azure/api-management/api-management-key-concepts)
- [Create an Azure API Management service instance](https://learn.microsoft.com/azure/api-management/get-started-create-service-instance)
- [Defender for APIs recommendations reference](https://learn.microsoft.com/azure/defender-for-cloud/recommendations-reference-api)
- [Security alerts reference](https://learn.microsoft.com/azure/defender-for-cloud/alerts-reference)
- [Identify and remediate attack paths](https://learn.microsoft.com/azure/defender-for-cloud/concept-attack-path)
- [Cloud Security Posture Management (CSPM)](https://learn.microsoft.com/azure/defender-for-cloud/concept-cloud-security-posture-management)
- [Enable Defender for Cloud on your Azure subscription](https://learn.microsoft.com/azure/defender-for-cloud/get-started)
- [Estimate costs with the Defender for Cloud cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator)
- [Manage and respond to security alerts](https://learn.microsoft.com/azure/defender-for-cloud/manage-respond-alerts)
- [Suppress security alerts](https://learn.microsoft.com/azure/defender-for-cloud/alerts-suppression-rules)
- [Continuous export](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export)
- [Stream alerts to a SIEM, SOAR, or IT Service Management solution](https://learn.microsoft.com/azure/defender-for-cloud/export-to-siem)
- [Defender for Cloud and Microsoft Defender XDR integration](https://learn.microsoft.com/azure/defender-for-cloud/concept-integration-365)
- [Azure workbooks in Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/custom-dashboards-azure-workbooks)
