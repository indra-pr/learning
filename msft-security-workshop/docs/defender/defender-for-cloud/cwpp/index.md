---
title: CWPP — Overview
description: >-
  Cloud Workload Protection Platform (CWPP) in Microsoft Defender for Cloud —
  the workload-specific Defender plans for servers, storage, databases,
  containers, App Service, Key Vault, Resource Manager, APIs, and AI services.
---

# Cloud Workload Protection (CWPP)

!!! info "Complexity: Low to read · Est. time: ~10 min"
    This is the module map for the **cloud workload protection** side of Microsoft Defender for Cloud. Each plan below has its own deep-dive lab with prerequisites, a lab-data script, recommended plan settings, a step-by-step walkthrough, and validation.

## What CWPP means in Defender for Cloud

Cloud workload protection platforms **provide workload-specific recommendations that guide you to the right security controls to protect your workloads**. In Defender for Cloud this is expressed as a set of **Defender plans** — one per resource family. You turn a plan on (the pricing tier moves from `Free` to `Standard`), Defender for Cloud starts collecting the telemetry that plan needs, and it raises **security alerts** that describe the nature and severity of a threat so you can respond.

Two properties matter for every plan in this module:

- **Enablement is per subscription (recommended), with per-resource overrides.** Plans are enabled on an Azure subscription, AWS account, or GCP project from **Environment settings**. Some plans also allow resource-level enable/disable when you need granularity — but capabilities that depend on subscription-scope enablement won't apply to resources onboarded only at resource level.
- **Billing is consumption-based.** Each plan is priced separately against its own unit (server, storage transaction or GB scanned, database resource, vCore, and so on), so cost follows the estate you protect rather than a per-user licence.

```mermaid
flowchart LR
    SUB["Subscription / AWS account / GCP project<br/>Environment settings"] --> PLAN["Defender plan ON<br/>pricingTier = Standard"]
    PLAN --> COLL["Telemetry collection<br/>agentless scanning · sensors · control-plane logs"]
    COLL --> DET["Workload-specific detections"]
    DET --> AL["Security alerts<br/>Defender for Cloud"]
    AL --> XDR["Microsoft Defender portal<br/>incidents · hunting"]
    AL --> WFA["Workflow automation<br/>Logic Apps · SIEM export"]
```

!!! tip "CWPP protects, CSPM prevents"
    A plan being **on** does not fix a misconfiguration — it tells you when someone exploits one. Run CWPP and CSPM together: posture reduces the attack surface, workload protection catches what still gets through.

## Plans in this module

<div class="grid cards" markdown>

-   :material-server:{ .lg .middle } __Defender for Servers__

    ---

    EDR, vulnerability assessment, agentless scanning, JIT VM access, and file integrity monitoring for Windows and Linux machines in Azure, AWS, GCP, and on-premises.

    [:octicons-arrow-right-24: Open the Servers lab](servers.md)

-   :material-database-lock:{ .lg .middle } __Defender for Storage__

    ---

    Activity monitoring, on-upload malware scanning, and sensitive data threat detection for Blob Storage, Azure Files, and Data Lake Storage.

    [:octicons-arrow-right-24: Open the Storage lab](storage.md)

-   :material-database-cog:{ .lg .middle } __Defender for Databases__

    ---

    Threat protection and vulnerability assessment across Azure SQL, SQL servers on machines, open-source relational databases, and Azure Cosmos DB.

    [:octicons-arrow-right-24: Open the Databases lab](databases.md)

-   :material-kubernetes:{ .lg .middle } __Defender for Containers__

    ---

    Registry and runtime vulnerability assessment, Kubernetes runtime threat protection, hardening, and admission control across AKS, EKS, GKE, and Arc.

    [:octicons-arrow-right-24: Open the Containers lab](containers.md)

-   :material-web:{ .lg .middle } __Defender for App Service__

    ---

    Detect attacks targeting applications running over App Service, including web-shell and reconnaissance activity.

    [:octicons-arrow-right-24: Open the App Service lab](app-service.md)

-   :material-key-variant:{ .lg .middle } __Defender for Key Vault__

    ---

    Detect unusual and potentially harmful attempts to access or exploit key vault accounts.

    [:octicons-arrow-right-24: Open the Key Vault lab](key-vault.md)

-   :material-cog-sync:{ .lg .middle } __Defender for Resource Manager__

    ---

    Monitor resource management operations from the portal, REST APIs, Azure CLI, and other clients for suspicious activity.

    [:octicons-arrow-right-24: Open the Resource Manager lab](resource-manager.md)

-   :material-api:{ .lg .middle } __Defender for APIs__

    ---

    Discover, protect, and investigate API endpoints published through Azure API Management.

    [:octicons-arrow-right-24: Open the APIs lab](apis.md)

-   :material-robot-outline:{ .lg .middle } __Defender for AI Services__

    ---

    AI threat protection for generative AI workloads, paired with AI security posture management.

    [:octicons-arrow-right-24: Open the AI services lab](ai-services.md)

</div>

## Choosing what to enable first

Turn plans on where a compromise would be **material and hard to detect any other way**. The table below is a practical starting order.

| Plan | What it protects | Typical first alert | Billing unit |
|---|---|---|---|
| **Defender for Servers** | Windows/Linux VMs in Azure, AWS, GCP, and on-premises (via Azure Arc) | Suspicious process or fileless activity on a VM, surfaced through the Defender for Endpoint integration | Per server (Plan 1 or Plan 2) |
| **Defender for Storage** | Blob Storage, Azure Files, Azure Data Lake Storage | Access from a Tor exit node or an anomalous extraction of blob data | Per storage transaction, plus per GB scanned for malware scanning |
| **Defender for Databases** | Azure SQL Database, SQL servers on machines, PostgreSQL/MySQL/MariaDB, Azure Cosmos DB | Potential SQL injection or a brute-force sign-in attempt on a database | Per protected database resource (each of the four plans is priced separately) |
| **Defender for Containers** | Kubernetes clusters, nodes, workloads, registries, and images | Suspicious `exec` into a running pod, or a control-plane anomaly from Kubernetes audit logs | Per vCore for cluster protection, plus per image for registry scanning |
| **Defender for App Service** | Web apps and APIs hosted on App Service | Web-shell upload or suspicious process execution in the App Service sandbox | Per App Service plan instance |
| **Defender for Key Vault** | Key vault control-plane and secret access | Access from an unusual IP address or an anomalous secret enumeration | Per 10,000 vault transactions |
| **Defender for Resource Manager** | The Azure control plane itself | Suspicious use of an exploitation toolkit against Resource Manager | Per management operation |
| **Defender for APIs** | APIs published through Azure API Management | Suspicious API usage patterns or exposure of sensitive data in responses | Per API call |
| **Defender for AI Services** | Generative AI workloads | Prompt-injection or jailbreak attempts against a model deployment | Per AI workload consumption |

!!! warning "Start the clock deliberately"
    Enabling a Defender plan starts a **30-day trial period** on that subscription for plans that offer one — and you can't stop, pause, or extend it. Have your evaluation goals and validation checklist ready *before* you flip the switch.

## How CWPP relates to CSPM and CIEM

The three sides of Defender for Cloud answer different questions about the same estate:

| | Question it answers | Where it lives in this workshop |
|---|---|---|
| **CSPM** | *Is this resource configured safely, and what is my most dangerous attack path?* | [Cloud Security Posture Management](../cspm.md) |
| **CIEM** | *Who — or what identity — can reach this resource, and do they need to?* | [Cloud Infrastructure Entitlement Management](../ciem.md) |
| **CWPP** | *Is something malicious happening on this resource right now?* | This module |

They compound. Agentless machine scanning enabled through **Defender for Servers Plan 2** feeds the same cloud security graph that [CSPM](../cspm.md) uses to compute attack paths, and vulnerability findings from **Defender for Containers** appear as nodes on those paths. Excessive permissions surfaced by [CIEM](../ciem.md) are what turn a single workload alert into a lateral-movement incident — so treat a CWPP alert on an over-permissioned resource as higher severity than the same alert on a least-privileged one.

## Sources

- [What is Microsoft Defender for Cloud? — Cloud workload protection platform (CWPP)](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-cloud-introduction#cloud-workload-protection-platform-cwpp)
- [What is Microsoft Defender for Cloud? — Cloud Native Application Protection Platform (CNAPP)](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-cloud-introduction#cloud-native-application-protection-platform-cnapp)
- [Review workload protection](https://learn.microsoft.com/azure/defender-for-cloud/workload-protections-dashboard)
- [Determine multicloud dependencies — CWPP](https://learn.microsoft.com/azure/defender-for-cloud/plan-multicloud-security-determine-multicloud-dependencies#cwpp)
- [Security alerts and incidents](https://learn.microsoft.com/azure/defender-for-cloud/alerts-overview)
- [Protect your servers with Defender for Servers](https://learn.microsoft.com/azure/defender-for-cloud/tutorial-enable-servers-plan)
- [Deploy Microsoft Defender for Storage](https://learn.microsoft.com/azure/defender-for-cloud/tutorial-enable-storage-plan)
- [Protect your databases with Defender for Databases](https://learn.microsoft.com/azure/defender-for-cloud/tutorial-enable-databases-plan)
- [Introduction to Microsoft Defender for Containers](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-containers-introduction)
- [Protect your resources with Defender for Resource Manager](https://learn.microsoft.com/azure/defender-for-cloud/tutorial-enable-resource-manager-plan)
- [Protect your resources with Defender CSPM](https://learn.microsoft.com/azure/defender-for-cloud/tutorial-enable-cspm-plan)
- [Cloud overview dashboard](https://learn.microsoft.com/azure/defender-for-cloud/cloud-infrastructure-dashboard#feature-tiles)
