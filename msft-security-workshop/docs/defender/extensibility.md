---
title: Extensibility & Integrations
description: >-
  How to customize and extend Microsoft Defender — custom detections, indicators,
  custom recommendations, workflow automation, APIs and streaming, and
  integrations with Sentinel, Entra, Intune, Purview, and Security Copilot.
---

# Microsoft Defender — Extensibility & Integrations

!!! info "Complexity: Varies · Est. time: depends on the integration"
    This page summarizes how to **customize** Microsoft Defender and **integrate** it with other Microsoft and third-party systems, with the requirements for each. The individual lab pages carry the deeper, per-service integration details.

## Customization options

<div class="grid cards" markdown>

-   :material-code-braces:{ .lg .middle } __Custom detection rules__

    ---

    Turn any **advanced hunting** KQL query into a scheduled detection that raises alerts and can take **automated response actions** on the returned devices, users, mailboxes, or files.

    Requirement: Defender XDR advanced hunting access; **manage security settings** permission.

-   :material-fingerprint:{ .lg .middle } __Indicators & custom exclusions__

    ---

    Add your own **indicators of compromise** — file hashes, IP addresses, URLs/domains, and certificates — with allow, audit, block, or warn actions, plus tuned exclusions and alert suppression.

    Requirement: Defender for Endpoint; network protection and cloud-delivered protection enabled for network indicators.

-   :material-clipboard-check:{ .lg .middle } __Custom recommendations & standards__

    ---

    Author **KQL-based custom recommendations** and group them into **custom security standards** so Defender for Cloud assesses your own guardrails alongside the built-in benchmarks.

    Requirement: **Defender CSPM** plan enabled on the subscription, AWS account, or GCP project.

-   :material-robot:{ .lg .middle } __Automation & orchestration__

    ---

    Drive response with **automated investigation and response (AIR)**, **automatic attack disruption**, and **Logic Apps workflow automation** triggered by alerts, recommendations, or compliance changes.

    Requirement: automation level configured per device group; Logic App in the same tenant for workflow automation.

</div>

## Shared building blocks

Several capabilities are **shared across the Defender family**, so configuring them once benefits many services:

- **[The Defender portal](https://learn.microsoft.com/unified-secops/overview-defender-portal)** — one incident queue, one action center, and one hunting experience for email, devices, identities, SaaS apps, and cloud workloads.
- **[Advanced hunting](https://learn.microsoft.com/defender-xdr/advanced-hunting-overview)** — a single KQL schema across `Email*`, `Device*`, `Identity*`, `Cloud*`, and alert tables, reused by custom detections, hunting queries, and the hunting API.
- **[Microsoft Defender XDR Unified RBAC](https://learn.microsoft.com/defender-xdr/manage-rbac)** — one permission model for the whole portal, replacing per-workload role systems.
- **Device groups, tags, and scopes** — created once in Defender for Endpoint and reused for automation levels, RBAC scoping, and reporting.
- **The [Defender for Endpoint sensor](https://learn.microsoft.com/defender-endpoint/microsoft-defender-endpoint)** — onboarding a machine once serves Defender for Endpoint, [Defender for Servers](defender-for-cloud/cwpp/servers.md), and Purview **endpoint DLP**.
- **[Purview sensitivity labels](https://learn.microsoft.com/purview/sensitivity-labels)** — read by Defender for Cloud Apps file and session policies and by Defender for Cloud sensitive-data discovery.

## Programmatic integration (APIs & SDKs)

| Integration | What it enables | Requirements |
|---|---|---|
| **[Microsoft Graph security API](https://learn.microsoft.com/graph/api/resources/security-api-overview)** | Read and update alerts and incidents, run advanced hunting queries, drive SOAR | Graph app registration + delegated or application permissions |
| **[Microsoft Defender XDR APIs](https://learn.microsoft.com/defender-xdr/api-overview)** | Incidents, advanced hunting, and event streaming across workloads | Entra app registration; Defender XDR permissions |
| **[Streaming API](https://learn.microsoft.com/defender-xdr/streaming-api)** | Stream raw event tables to **Event Hubs** or **Azure Storage** for a third-party SIEM or data lake | Global Administrator or Security Administrator; Event Hubs/Storage in the same tenant |
| **[Defender for Endpoint APIs](https://learn.microsoft.com/defender-endpoint/api/apis-intro)** | Machine actions, isolation, live response, indicators, vulnerability data | Defender for Endpoint Plan 2; app or user token with the right scopes |
| **[Defender for Cloud Apps API](https://learn.microsoft.com/defender-cloud-apps/api-introduction)** | Activities, alerts, files, entities, and policy management for SaaS governance | API token or Entra app with Defender for Cloud Apps permissions |
| **[Defender for Cloud REST API](https://learn.microsoft.com/rest/api/defenderforcloud/)** | Enable plans, read assessments and alerts, manage security connectors for AWS/GCP | Azure RBAC (`Security Admin` / `Owner`) on the target scope |
| **[Exchange Online PowerShell](https://learn.microsoft.com/powershell/exchange/exchange-online-powershell)** | Script every Defender for Office 365 policy for repeatable, source-controlled deployment | `Connect-ExchangeOnline`; appropriate Defender for Office 365 roles |
| **[`Set-AzSecurityPricing` (Az.Security)](https://learn.microsoft.com/powershell/module/az.security/set-azsecuritypricing)** | Enable or disable Defender for Cloud plans at scale from scripts and pipelines | Az PowerShell; Security Admin on the subscription |
| **[Continuous export](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export)** | Push recommendations, alerts, secure score, and compliance state to Log Analytics or Event Hubs | Security Admin or Owner on the resource group; write access to the target |

## Third-party & cross-product integrations

=== "Microsoft Sentinel"

    - Onboard Defender XDR to the **[unified security operations platform](https://learn.microsoft.com/unified-secops/microsoft-sentinel-onboard)** so incidents, alerts, and hunting live in one portal.
    - The **Defender XDR connector** streams alerts, incidents, and raw workload tables for long-term retention and correlation with non-Microsoft sources.
    - Defender for Cloud findings reach Sentinel through **continuous export** or the tenant-based connector; third-party SIEMs use **[export to SIEM](https://learn.microsoft.com/azure/defender-for-cloud/export-to-siem)**.

=== "Microsoft Entra"

    - **Conditional Access** consumes Defender signals: device compliance and risk from Defender for Endpoint, session risk from Defender for Cloud Apps.
    - **[Conditional Access App Control](https://learn.microsoft.com/defender-cloud-apps/proxy-intro-aad)** routes sessions through Defender for Cloud Apps so you can block downloads, uploads, and copy/paste in real time.
    - Defender for Identity feeds identity risk back into Entra ID Protection and the identity investigation experience.

=== "Microsoft Intune"

    - **Endpoint security policies** and **compliance policies** driven by **device risk level** from Defender for Endpoint.
    - **[Security settings management](https://learn.microsoft.com/intune/device-security/microsoft-defender/security-settings-management)** configures Defender on devices that are *not* Intune-enrolled.
    - Vulnerability management **remediation tasks** are created directly as Intune tasks.

=== "Microsoft Purview"

    - **[Endpoint DLP](../purview/data-security/dlp/index.md)** uses the same onboarded devices as Defender for Endpoint.
    - **[Communication Compliance](../purview/data-compliance/communication-compliance.md)** reviews *content* violations where Defender for Office 365 handles *threats* — both read the same mail flow.
    - **[Data Security Investigations](../purview/data-security/data-security-investigations.md)** can be launched from a Defender XDR incident.
    - Defender for Cloud **sensitive data discovery** uses Purview sensitive information types; pair it with **[Purview DSPM](../purview/data-security/dspm.md)**.

=== "Microsoft Security Copilot"

    - **[Security Copilot in the Defender portal](https://learn.microsoft.com/defender-xdr/security-copilot-in-microsoft-365-defender)** summarizes incidents, explains scripts, generates KQL, and drafts incident reports.
    - Consumption is billed in **Security Compute Units (SCUs)** provisioned separately from Defender licensing.

=== "Partners & ISVs"

    - **[Technology partner integrations](https://learn.microsoft.com/defender-endpoint/partner-applications)** cover SIEM, SOAR, ITSM, threat intelligence, and network security vendors.
    - **ServiceNow** integration in **Defender CSPM** creates and tracks tickets for recommendations.
    - **[Enhanced Filtering for Connectors](https://learn.microsoft.com/defender-office-365/connectors-mail-flow-intelligence)** keeps EOP accurate when mail routes through a third-party gateway first.
    - Defender for Cloud Apps connects **non-Microsoft SaaS** through API connectors and ingests logs from most major **firewall and proxy** vendors.

## How to approach an integration

```mermaid
flowchart LR
    A[Identify the goal] --> B[Check licensing & roles]
    B --> C[Pick the mechanism<br/>API · connector · streaming · built-in]
    C --> D[Grant least-privilege permissions]
    D --> E[Pilot + verify]
    E --> F[Operationalize & monitor]
```

!!! warning "Confirm entitlements first"
    Many integrations are gated: advanced hunting and AIR need **Defender for Endpoint / Office 365 Plan 2**, custom recommendations and attack paths need the paid **Defender CSPM** plan, and Security Copilot needs provisioned **SCUs**. Defender for Cloud plans are **consumption-billed per resource**, so enabling one for an integration starts billing. Confirm against the [Microsoft Defender service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description) and the [Defender for Cloud pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/) before you build.

## Sources

- [Microsoft Defender XDR APIs overview](https://learn.microsoft.com/defender-xdr/api-overview)
- [Custom detection rules in Microsoft Defender XDR](https://learn.microsoft.com/defender-xdr/custom-detection-rules)
- [Create indicators in Microsoft Defender for Endpoint](https://learn.microsoft.com/defender-endpoint/manage-indicators)
- [Create custom recommendations and security standards](https://learn.microsoft.com/azure/defender-for-cloud/create-custom-recommendations)
- [Workflow automation in Microsoft Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/workflow-automation)
- [Continuous export of Microsoft Defender for Cloud data](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export)
- [Connect Microsoft Defender XDR to Microsoft Sentinel](https://learn.microsoft.com/unified-secops/microsoft-sentinel-onboard)
- [Microsoft Graph security API overview](https://learn.microsoft.com/graph/api/resources/security-api-overview)
