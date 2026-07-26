---
title: Microsoft Defender — Overview
description: >-
  Microsoft Defender — unified threat protection across email, endpoints,
  identities, SaaS apps, and cloud workloads (XDR + CNAPP). Grounded in
  Microsoft Learn.
---

# Microsoft Defender

<div class="workshop-hero" markdown>
## Unified threat protection — XDR + CNAPP
Microsoft Defender XDR unifies and coordinates **threat protection** across email, devices, identities, and SaaS apps, while **Microsoft Defender for Cloud** protects your **multicloud and hybrid workloads** — all correlated into one incident queue in the [Microsoft Defender portal](https://security.microsoft.com).
</div>

!!! info "Complexity: Low to read · Est. time: ~15 min"
    This is the module map for **Microsoft Defender**. Each service below has its own lab page with prerequisites, lab data, recommended policy, surface-by-surface walkthroughs, verification, and rollout guidance — the same format used throughout this workshop.

## What Microsoft Defender is

**Microsoft Defender XDR** is a unified pre- and post-breach enterprise defense suite that **natively coordinates detection, prevention, investigation, and response** across endpoints, identities, email, and applications. Signals from each workload are collected, correlated, and analyzed so a multi-stage attack shows up as **one incident** instead of dozens of disconnected alerts.

**Microsoft Defender for Cloud** is the **cloud-native application protection platform (CNAPP)** that secures your Azure, AWS, GCP, on-premises, and DevOps estate — combining posture management (CSPM), entitlement management (CIEM), and workload protection (CWPP).

```mermaid
flowchart TB
    subgraph XDR["Microsoft Defender XDR — the productivity estate"]
        OFF[Defender for Office 365]
        EP[Defender for Endpoint]
        ID[Defender for Identity]
        CA[Defender for Cloud Apps]
    end
    subgraph MDC["Microsoft Defender for Cloud — the cloud estate"]
        CSPM[CSPM · posture]
        CIEM[CIEM · entitlements]
        CWPP[CWPP · workloads]
    end
    XDR --> INC[Unified incidents, alerts & advanced hunting]
    MDC --> INC
    INC --> RESP[Investigate · disrupt · hunt · respond]
```

## Services in this module

<div class="grid cards" markdown>

-   :material-email-alert:{ .lg .middle } __Defender for Office 365__

    ---

    Protect email and collaboration (Teams, SharePoint, OneDrive) against phishing, malware, and business email compromise.

    [:octicons-arrow-right-24: Open the Defender for Office 365 lab](office-365.md)

-   :material-laptop:{ .lg .middle } __Defender for Endpoint__

    ---

    Preventive protection, endpoint detection and response, vulnerability management, and automated response for devices.

    [:octicons-arrow-right-24: Open the Defender for Endpoint lab](endpoint.md)

-   :material-account-search:{ .lg .middle } __Defender for Identity__

    ---

    Detect compromised identities, lateral movement, and domain-dominance attacks from identity infrastructure signals.

    [:octicons-arrow-right-24: Open the Defender for Identity lab](identity.md)

-   :material-cloud-lock:{ .lg .middle } __Defender for Cloud Apps__

    ---

    Discover shadow IT, govern SaaS and GenAI app use, apply session controls, and detect SaaS-borne threats.

    [:octicons-arrow-right-24: Open the Defender for Cloud Apps lab](cloud-apps.md)

-   :material-cloud-check:{ .lg .middle } __Defender for Cloud__

    ---

    CNAPP for Azure, AWS, GCP, and hybrid: posture (CSPM), entitlements (CIEM), and workload protection (CWPP).

    [:octicons-arrow-right-24: Open the Defender for Cloud module](defender-for-cloud/index.md)

</div>

## How the pieces fit together

=== "Defender XDR (the productivity estate)"

    Four workload services feed one correlation engine:

    | Service | Primary signal | Typical first win |
    |---|---|---|
    | **Defender for Office 365** | Mail flow, URLs, attachments, Teams messages | Stop credential phishing that slips past basic filtering |
    | **Defender for Endpoint** | Device telemetry (process, network, file, registry) | Detect and isolate a compromised device |
    | **Defender for Identity** | Domain controller / identity infrastructure traffic and events | Catch lateral movement and domain-dominance attempts |
    | **Defender for Cloud Apps** | Cloud app APIs, proxy sessions, firewall logs | Find shadow IT and risky OAuth apps |

    Correlated output: **incidents**, **advanced hunting** (KQL over all tables), **automatic attack disruption**, and **automated investigation and response (AIR)**.

=== "Defender for Cloud (the cloud estate)"

    One plan family, three disciplines:

    | Discipline | What it answers | Plans |
    |---|---|---|
    | **CSPM** | *Is it configured securely?* | Foundational CSPM (free) · Defender CSPM (paid) |
    | **CIEM** | *Who — human or workload — can do what?* | Permissions Management, a component of Defender CSPM |
    | **CWPP** | *Is it being attacked right now?* | Defender for Servers, Storage, Databases, Containers, App Service, Key Vault, Resource Manager, APIs, AI Services |

    Defender for Cloud alerts flow into the **same Defender portal incident queue** as Defender XDR alerts.

=== "Where Defender meets Purview and Entra"

    | Question | Product |
    |---|---|
    | Is the *data* sensitive, labeled, and protected? | [Microsoft Purview](../purview/index.md) |
    | Should this *sign-in* be allowed right now? | Microsoft Entra (Conditional Access) |
    | Is this *asset* under attack? | Microsoft Defender |

    They interlock: Purview sensitivity labels enrich Defender for Cloud Apps file policies and Defender for Cloud data-aware security posture; Defender for Endpoint device risk and Defender for Cloud Apps session risk feed Entra Conditional Access.

## The unified Defender portal

Everything in this module is operated from **[security.microsoft.com](https://learn.microsoft.com/unified-secops/overview-defender-portal)**:

- **Incidents & alerts** — correlated, cross-workload attack stories.
- **Advanced hunting** — one KQL schema across email, device, identity, cloud app, and cloud workload tables.
- **Exposure management** — attack surface, critical asset, and attack-path visibility.
- **Threat intelligence & Threat analytics** — actor tracking and exposure reporting.
- **Microsoft Sentinel (unified)** — SIEM data and Defender XDR in one experience.

## Licensing at a glance

!!! warning "Confirm per-service entitlements before you enable anything"
    Defender XDR services are **per-user** licensed (typically Microsoft 365 E5 / E5 Security, or standalone plans), while **Defender for Cloud** plans are **per-resource, consumption-billed** on an Azure subscription — enabling a plan starts billing after any trial period. Always confirm against the [Microsoft Defender service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description) and the [Defender for Cloud pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/).

## Suggested learning path

1. **[Defender for Office 365](office-365.md)** — email is still the top entry vector.
2. **[Defender for Endpoint](endpoint.md)** — onboard devices; it's also the sensor used by Defender for Servers.
3. **[Defender for Identity](identity.md)** — protect the identity plane attackers pivot through.
4. **[Defender for Cloud Apps](cloud-apps.md)** — govern SaaS and GenAI usage.
5. **[Defender for Cloud](defender-for-cloud/index.md)** — CSPM → CIEM → CWPP for the cloud estate.
6. Finish with Defender **[Extensibility & Integrations](extensibility.md)** and **[Industry Use Cases](use-cases.md)**.

## Sources

- [What is Microsoft Defender XDR?](https://learn.microsoft.com/defender-xdr/microsoft-365-defender)
- [Microsoft Defender XDR prerequisites](https://learn.microsoft.com/defender-xdr/prerequisites)
- [Microsoft Defender portal](https://learn.microsoft.com/unified-secops/overview-defender-portal)
- [What is Microsoft Defender for Cloud?](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-cloud-introduction)
- [Zero Trust with Microsoft Defender XDR](https://learn.microsoft.com/defender-xdr/zero-trust-with-microsoft-365-defender)
- [Microsoft Defender service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description)
