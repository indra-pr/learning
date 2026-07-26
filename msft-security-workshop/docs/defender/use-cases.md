---
title: Industry Use Cases
description: >-
  How the Microsoft Defender family applies across financial services,
  telecommunication, public sector & SOE, energy & resources, and
  manufacturing & conglomerates.
---

# Microsoft Defender — Industry Use Cases

!!! info "Complexity: Low to read · Est. time: ~10 min"
    This page maps the **Defender service family** to five industries. Each lab page also carries its own industry examples; this is the cross-service view.

## Service-to-industry matrix

| Service | Financial services | Telecommunication | Public sector & SOE | Energy & resources | Manufacturing & conglomerates |
|---|---|---|---|---|---|
| **[Defender for Office 365](office-365.md)** | Payment-instruction fraud | High-volume shared mailboxes | Preset-policy audit evidence | OT notification mailboxes | Multi-BU domain standardization |
| **[Defender for Endpoint](endpoint.md)** | Trading & treasury device groups | Distributed retail and field fleet | Secure Score for Devices evidence | Semi-automation near OT | Per-BU device tags and groups |
| **[Defender for Identity](identity.md)** | Tier-0 and trading-desk accounts | Multi-forest OSS/BSS estates | Sensitive-group change reports | IT/OT boundary domain controllers | Forests inherited from acquisitions |
| **[Defender for Cloud Apps](cloud-apps.md)** | Block labelled downloads to unmanaged devices | CRM and ticketing SaaS sprawl | Auditable Shadow IT register | Contractor and JV access control | Per-division multi-instance connectors |
| **[CSPM](defender-for-cloud/cspm.md)** | PCI DSS + SWIFT CSCF standards | Management-group-wide assessment | ISO / NIST / CMMC reporting | Attack paths to engineering workstations | One benchmark across BUs and clouds |
| **[CIEM](defender-for-cloud/ciem.md)** | Granted-versus-used evidence | Automation identity sprawl | Segregation of duties | Cut vendor standing access | Per-BU entitlement workbook |
| **[Defender for Servers](defender-for-cloud/cwpp/servers.md)** | Plan 2 + file integrity monitoring | Agentless scanning at fleet scale | OS configuration assessment for auditors | Arc-enabled plant servers | Granular pricing per BU |
| **[Defender for Storage](defender-for-cloud/cwpp/storage.md)** | KYC upload scanning | Subscriber data-lake activity monitoring | Scan results as audit evidence | Contractor file exchange | Subscription-wide policy per BU |
| **[Defender for Databases](defender-for-cloud/cwpp/databases.md)** | All four plans on transaction data | PostgreSQL and MySQL fleets | Arc for legacy on-premises SQL | Historian and asset databases | Azure Policy across BUs |
| **[Defender for Containers](defender-for-cloud/cwpp/containers.md)** | Security gating on critical CVEs | Elastic network-function clusters | Policy initiative in audit mode first | Arc-enabled clusters at plant sites | Component-settings standardization |
| **[Defender for App Service](defender-for-cloud/cwpp/app-service.md)** | Customer portals and payment APIs | Self-service and top-up portals | Dangling DNS on campaign microsites | Contractor and supplier portals | Per-BU subscription coverage |
| **[Defender for Key Vault](defender-for-cloud/cwpp/key-vault.md)** | Rotate on alert, don't just acknowledge | High-volume automation callers | Purge protection and soft delete | Private endpoints for OT-adjacent vaults | Standardize on the RBAC model |
| **[Defender for Resource Manager](defender-for-cloud/cwpp/resource-manager.md)** | Control-plane compromise is reportable | Scoped service principal per pipeline | Shared-services subscriptions | VM extensions as a path toward OT | Tenant-level CA, per-BU response |
| **[Defender for APIs](defender-for-cloud/cwpp/apis.md)** | Open-banking and payment APIs | Partner/dealer API cost sizing | Retire unused citizen-service APIs | No unauthenticated field-data APIs | Supplier integrations across BUs |
| **[Defender for AI Services](defender-for-cloud/cwpp/ai-services.md)** | Regulated grounding data | Wallet attacks on customer assistants | Private endpoints for citizen bots | Poisoning of engineering documentation | AI bill of materials across BUs |

## Financial services

Financial firms are measured on **fraud prevention, least privilege, and evidence**. A typical Defender program:

1. **Protect the money path first** — Strict preset policies and impersonation protection for finance and treasury in **Defender for Office 365**, because payment-instruction fraud starts in email.
2. **Ring-fence high-value endpoints** — a dedicated device group for trading and treasury workstations in **Defender for Endpoint**, with Strict ASR rules and device control on removable storage.
3. **Defend Tier-0** — tag privileged and trading-desk accounts as sensitive in **Defender for Identity** and close every lateral movement path to domain admins.
4. **Control the data exits** — session policies in **Defender for Cloud Apps** that block download of Confidential content to unmanaged devices.
5. **Prove posture** — assign **PCI DSS v4.0.1** and **SWIFT CSCF** in **CSPM**, and produce granted-versus-used permission evidence with **CIEM**.
6. **Cover the regulated data stores** — Defender for **Databases**, **Storage**, **Key Vault**, and **APIs** on every subscription holding customer or transaction data.

## Telecommunication

Telecommunication operators run **enormous, fast-changing estates** with heavy automation:

1. **Scale without deployment windows** — agentless scanning in **Defender for Servers** and **Containers** for network-function and OSS/BSS workloads.
2. **Watch the identity plane across forests** — one **Defender for Identity** sensor deployment per forest, including the forests OSS/BSS platforms live in.
3. **Tame SaaS sprawl** — API connectors in **Defender for Cloud Apps** across CRM, ticketing, and field-service apps to see cross-app sharing of subscriber data.
4. **Contain agent-account compromise** — outbound spam limits and Safe Links in **Defender for Office 365** for high-volume support and billing mailboxes.
5. **Control entitlement sprawl** — **CIEM** focused first on service principals and service accounts used by provisioning and billing pipelines.
6. **Size the paid plans deliberately** — measure 30-day request volumes before enabling **Defender for APIs**, and monitor **wallet attacks** on customer assistants with **Defender for AI Services**.

## Public sector & SOE

Public bodies emphasize **transparency, auditability, and defensible records**:

1. **Report against recognized frameworks** — **ISO/IEC 27001:2022**, **NIST SP 800-53 R5**, or **CMMC Level 2** in **CSPM**, with exemptions carrying documented justification and expiry rather than disabled rules.
2. **Keep the evidence trail** — Configuration analyzer output in **Defender for Office 365**, Secure Score for Devices and Action center history in **Defender for Endpoint**, and storage scan results exported to Log Analytics.
3. **Make Shadow IT auditable** — a continuous Cloud Discovery register in **Defender for Cloud Apps** with a recorded sanctioned/unsanctioned decision per app.
4. **Bring legacy in scope** — **Azure Arc** to cover on-premises SQL Server and servers under **Defender for Databases** and **Defender for Servers**.
5. **Shrink the citizen-facing surface** — retire unused endpoints found by **Defender for APIs** and eliminate **dangling DNS** on retired microsites with **Defender for App Service**.
6. **Prove least privilege** — **CIEM** reports demonstrating segregation of duties and that administrative privilege is granted, used, and reviewed.

## Energy & resources

Energy organizations protect **IP and the IT systems adjacent to operational technology**:

1. **Never interrupt operations** — keep OT-adjacent and remote-site machines on **Semi** automation in **Defender for Endpoint**, and plan patching around maintenance windows.
2. **Guard the pivot point** — corporate domain controllers authenticate engineering workstations, so **Defender for Identity** coverage at the IT/OT boundary is the priority.
3. **Prioritize by attack path** — in **CSPM**, work the attack paths that reach engineering workstations or historian databases first.
4. **Cover hard-to-agent estates** — **Azure Arc** plus agentless scanning for plant servers and clusters (**Defender for Servers**, **Containers**).
5. **Lock down the control plane** — a VM extension pushed through **Azure Resource Manager** is a direct path toward OT-adjacent infrastructure, so alert on extension operations and require change tickets.
6. **Protect the credential and knowledge stores** — private endpoints for OT-adjacent **Key Vaults**, contractor file-exchange scanning in **Defender for Storage**, and poisoning detection on engineering documentation used to ground AI assistants.

## Manufacturing & conglomerates

Diversified manufacturers manage **many autonomous business units**:

1. **Standardize the baseline centrally** — preset policies scoped by group in **Defender for Office 365**, one Intune-driven endpoint baseline, and one benchmark (MCSB) in **CSPM** across every cloud.
2. **Delegate operations locally** — device tags and device groups in **Defender for Endpoint**, per-instance connectors in **Defender for Cloud Apps**, and the governance report per owner in **CSPM** so each BU sees only its own findings.
3. **Cover inherited identity infrastructure** — sensors per forest in **Defender for Identity** for the forests and trusts that arrived with acquisitions.
4. **Enable plans by policy, not by hand** — **Azure Policy** to enable Defender for **Storage**, **Databases**, **Containers**, and **App Service** so newly created resources in a BU subscription inherit protection.
5. **Right-size the spend** — granular pricing in **Defender for Servers** so low-risk BU workloads run Plan 1 while critical ones run Plan 2.
6. **Know what the BUs shipped** — the **AI bill of materials** from Defender CSPM and **Defender for AI Services** is the highest-value artifact when business units build AI features independently.

!!! note "Illustrative, not prescriptive"
    These scenarios are teaching examples that combine Defender services grounded in Microsoft Learn. Validate the exact capabilities, licensing, and regulatory fit for your organization against the linked Learn documentation.

## Sources

- [What is Microsoft Defender XDR?](https://learn.microsoft.com/defender-xdr/microsoft-365-defender)
- [What is Microsoft Defender for Cloud?](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-cloud-introduction)
- [Regulatory compliance standards in Microsoft Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/concept-regulatory-compliance-standards)
- [Zero Trust with Microsoft Defender XDR](https://learn.microsoft.com/defender-xdr/zero-trust-with-microsoft-365-defender)
- [Microsoft Defender service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description)
