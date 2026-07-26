---
title: Defender for Storage
description: >-
  Microsoft Defender for Storage — activity monitoring, on-upload malware
  scanning, and sensitive data threat detection for Azure Blob Storage,
  Azure Files, and Azure Data Lake Storage, with automated response.
---

# Microsoft Defender for Storage

*Detect malicious uploads, sensitive-data exfiltration, and anomalous access across Blob Storage, Azure Files, and Data Lake Storage — enabled, tuned, validated, and automated, all on this page.*

## Lab details

| Level | Audience | Estimated time | What you'll build |
|---|---|---|---|
| 200 · Intermediate | Cloud security engineer / Data platform administrator | ~2.5 hrs (all 5 surfaces) | A complete Defender for Storage deployment: subscription-scope enablement with per-account overrides, on-upload malware scanning with a monthly cap, sensitive data threat detection, an alert triage path, and automated quarantine of malicious blobs |

!!! info "Complexity: Medium · Est. time: ~2.5 hrs total (all 5 surfaces) · ~25 min for the first protected subscription"
    Enabling the plan takes minutes. The time goes into **sizing the malware scanning cap**, wiring the Event Grid and Logic App response path, and confirming that scan results actually reach the application team that has to act on them.

!!! warning "Plan-specific licensing and consumption billing"
    Defender for Storage has **no user licence** — it is billed per subscription on **storage transactions**, and **malware scanning is billed separately per GB scanned**. Sensitive data threat detection is included at no extra cost. Because malware scanning cost scales with upload volume, set the **monthly GB cap per storage account** deliberately: the default limit is **10,000 GB per storage account per month**, and `-1` means unlimited. Confirm current pricing on the [Defender for Cloud pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/) and estimate with the [cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator).

## Why this matters

Storage accounts are the quiet middle of most breaches. Malware arrives as a user upload to a public-facing intake container and is served back out to an internal system. Sensitive data leaves as an "anomalous extraction" that looks exactly like a large legitimate export. Neither shows up on an endpoint. Defender for Storage watches the **data plane and the control plane** of the accounts themselves, scans what gets uploaded, and tells you when the blob involved contains regulated data — which is the difference between a low-priority alert and a notifiable incident.

## Overview video

<div class="video-embed">
<iframe src="https://www.youtube-nocookie.com/embed/OTGMi0ksjXY" title="Microsoft Mechanics: Azure Essentials — Defense in depth security" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p class="video-caption"><strong>▶ Watch — Defense in depth for Azure data services</strong><br>Microsoft Mechanics · 7:32 — How the layers around an Azure storage account fit together — network restrictions, identity and key management, encryption, and monitoring — which is the context for the data-plane detections and malware scanning you switch on in this lab.</p>

## Introduction

**Microsoft Defender for Storage** is an Azure-native plan that detects and mitigates threats to storage accounts. It protects **Azure Blob Storage**, **Azure Files**, and **Azure Data Lake Storage**, and combines three capabilities: **activity monitoring** using Microsoft Defender Threat Intelligence, **malware scanning** powered by Microsoft Defender Antivirus, and **sensitive data threat detection** powered by sensitive data discovery.

```mermaid
flowchart LR
    UP[Blob upload / file write] --> SA[Storage account]
    SA --> AM["Activity monitoring<br/>data plane + control plane logs"]
    SA --> MS["Malware scanning<br/>on-upload · on-demand"]
    SA --> SD["Sensitive data discovery<br/>sensitivity context"]
    AM --> AL[Security alerts]
    MS --> RES["Scan result<br/>clean / malicious"]
    SD --> AL
    RES --> IDX[Blob index tags]
    RES --> EG[Event Grid custom topic]
    RES --> LA[Log Analytics workspace]
    EG --> LOGIC["Logic App<br/>move · delete · notify"]
    AL --> XDR["Defender portal<br/>incidents · hunting"]
```

!!! tip "You don't have to turn on resource logs"
    Activity monitoring continuously analyses **data and control plane logs** from protected storage accounts without you enabling diagnostic settings, and **doesn't affect performance, ingestion capacity, or data access**.

## Core concepts

| Term | What it means |
|---|---|
| **Activity monitoring** | Continuous analysis of storage data-plane and control-plane telemetry against Microsoft Threat Intelligence and behavioral baselines — malicious IPs, Tor exit nodes, potentially dangerous apps, anomalous access |
| **Malware scanning** | Agentless scanning of storage content with **Microsoft Defender Antivirus**, billed per GB scanned |
| **On-upload scanning** | Scans blobs automatically as they are uploaded or modified — the mode for user-upload and intake workloads |
| **On-demand scanning** | Manually scans existing blobs — for baselining stored data, incident response, and compliance checks |
| **Monthly cap** | `capGBPerMonth` / `-OnUploadCapGbPerMonth` — the maximum data scanned per storage account per month; default **10,000 GB**, `-1` for unlimited |
| **Sensitive data threat detection** | Adds sensitivity context (labels, sensitive information types) to alerts so you can triage by data impact; **included at no extra cost** and on by default |
| **Blob index tags** | An option for writing the malware scan verdict back onto the blob itself, so downstream applications can gate on it |
| **`StorageDataScanner`** | A managed service resource with a system-assigned managed identity granted **Storage Blob Data Owner**, used to read blob data for malware scanning and sensitive data discovery |
| **`DefenderForStorageSecurityOperator`** | A subscription-level identity created when malware scanning is enabled at subscription scope; it configures and maintains scanning settings on existing and new storage accounts |
| **Override subscription-level settings** | The per-storage-account switch that lets one account differ from the subscription baseline — or be excluded entirely |

## Prerequisites

=== "Licensing"

    - An **Azure subscription** with **Microsoft Defender for Cloud** available.
    - **Defender for Storage** enabled — billed per storage transaction, with **malware scanning billed separately per GB scanned**.
    - **Sensitive data threat detection** is included in the price of Defender for Storage.
    - If you are on the **classic** Defender for Storage plan, [migrate to the new plan](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-storage-classic-migrate) — malware scanning and sensitive data threat detection are only in the new plan.
    - Review [prerequisites for Defender for Storage](https://learn.microsoft.com/azure/defender-for-cloud/support-matrix-defender-for-storage) before you enable.

=== "Roles"

    - **Security Admin** or **Owner** on each subscription you enable the plan on.
    - **Owner** or **Contributor** on a storage account to apply per-account overrides.
    - **Security Reader** — read-only review of alerts and plan settings.
    - **Subscription Contributor** — required to generate **sample alerts** for validation.
    - Malware scanning creates managed identities on your behalf; the account enabling the plan needs permission to create role assignments.

=== "Scope & limits"

    - **Enable at subscription level** so all current storage accounts are protected. Protection for storage accounts **created after** subscription-level enablement starts **up to 24 hours after creation**.
    - Per-account settings require the **Override Defender for Storage subscription-level settings** switch — without it, the account inherits subscription settings regardless of what you set.
    - Malware scanning deploys required Azure resources: an **Event Grid system topic** in the same resource group as the storage account, the **`StorageDataScanner`** resource, and (for subscription-level enablement) the **`DefenderForStorageSecurityOperator`** resource. Deleting or modifying them can stop scanning.
    - **Scan durations vary** with file size, file type, service load, and storage account read latency — applications that depend on scan results must tolerate variable scan times.
    - Setting the malware scanning cap to **0 GB is not a valid configuration** — it effectively disables scanning.

=== "Before you start"

    - Inventory your storage accounts and classify them: **intake** (untrusted uploads), **internal**, and **archive**. Only intake accounts really need on-upload scanning.
    - Estimate **monthly upload volume in GB** per intake account so you can set a defensible cap.
    - Decide where scan results go: **blob index tags**, an **Event Grid custom topic**, a **Log Analytics workspace**, or a combination.
    - Agree the **response action** for a malicious verdict — soft-delete, move to quarantine container, or notify only.
    - Review your Microsoft Purview sensitive information types so the sensitivity context in alerts is meaningful.

## What you'll accomplish

By the end of this lab you will:

- [x] Enable **Defender for Storage** at **subscription scope** and apply a **per-account override**
- [x] Turn on **on-upload malware scanning**, set a **monthly GB cap**, and choose the **scan-result destinations**
- [x] Enable **sensitive data threat detection** and read the sensitivity context in an alert
- [x] Triage an **activity monitoring alert** and hunt for related storage activity
- [x] Automate the response with **Event Grid**, a **Logic App**, and **workflow automation**

## Use cases covered

Each use case is one way to implement Defender for Storage, walked through as **preconfig → configure → validate**:

| # | Surface | What you configure | Time |
|---|---|---|---|
| 1 | **Plan enablement** | Subscription scope plus per-account override | ~25 min |
| 2 | **Malware scanning** | On-upload scanning, monthly cap, result options | ~35 min |
| 3 | **Sensitive data threat detection** | Sensitivity context on alerts | ~25 min |
| 4 | **Activity monitoring & response** | Alert triage, investigation, hunting | ~30 min |
| 5 | **Automated response** | Event Grid, Logic Apps, workflow automation | ~35 min |

## Generate lab data

"Lab data" here is two storage accounts — an **intake** account that receives untrusted uploads and an **internal** account that stays on subscription defaults — plus a quarantine container and a harmless industry-standard test file.

```azurecli
# Variables — storage account names must be globally unique and lowercase.
RG=rg-mdc-storage-lab
LOC=eastus
SA_INTAKE=stmdcintakelab$RANDOM
SA_INTERNAL=stmdcinternallab$RANDOM

az group create --name $RG --location $LOC

# 1. Intake account — untrusted uploads, gets on-upload malware scanning.
az storage account create \
  --name $SA_INTAKE \
  --resource-group $RG \
  --location $LOC \
  --sku Standard_LRS \
  --kind StorageV2 \
  --min-tls-version TLS1_2 \
  --allow-blob-public-access false

# 2. Internal account — inherits the subscription baseline.
az storage account create \
  --name $SA_INTERNAL \
  --resource-group $RG \
  --location $LOC \
  --sku Standard_LRS \
  --kind StorageV2 \
  --min-tls-version TLS1_2 \
  --allow-blob-public-access false

# 3. Containers: uploads for new content, quarantine for malicious verdicts.
az storage container create --name uploads    --account-name $SA_INTAKE --auth-mode login
az storage container create --name quarantine --account-name $SA_INTAKE --auth-mode login

# 4. A Log Analytics workspace for scan-result logging.
az monitor log-analytics workspace create \
  --resource-group $RG \
  --workspace-name law-mdc-storage-lab \
  --location $LOC

echo "Intake account:   $SA_INTAKE"
echo "Internal account: $SA_INTERNAL"
```

Create the safe test payloads used for validation:

```powershell
# EICAR anti-malware test file (harmless industry-standard test string — NOT real malware).
# Your local antivirus will quarantine it; that is the expected behaviour.
$eicar = 'X5O!P%@AP[4\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*'
Set-Content -Path .\eicar-test.txt -Value $eicar -NoNewline

# A clean file that contains sample sensitive-looking data for the sensitivity context test.
# Use documented test values only — never real customer data in a lab.
@'
Name,Card
Test Customer,4111111111111111
'@ | Set-Content -Path .\sample-sensitive.csv
```

Upload them once the plan is enabled:

```azurecli
az storage blob upload \
  --account-name $SA_INTAKE \
  --container-name uploads \
  --name eicar-test.txt \
  --file ./eicar-test.txt \
  --auth-mode login

az storage blob upload \
  --account-name $SA_INTAKE \
  --container-name uploads \
  --name sample-sensitive.csv \
  --file ./sample-sensitive.csv \
  --auth-mode login
```

!!! warning "Delete the lab when you're done"
    Both accounts are billed as storage **and** as protected accounts under the Defender plan, and every uploaded GB counts against the malware scanning meter. Run `az group delete --name $RG --yes --no-wait` when finished.

## Recommended policy setup

!!! tip "Enable at subscription level, then override the exceptions"
    Microsoft recommends enabling Defender for Storage on the **entire subscription** so all existing and future storage accounts are protected. Use per-account overrides only where an account genuinely needs different settings — and disable protection on an account only with a documented reason.

| Setting | Recommended start |
|---|---|
| Scope | **Subscription level** for every subscription that holds data |
| Deployment method | **Azure built-in policy** for at-scale, drift-resistant enablement |
| On-upload malware scanning | **On** for intake accounts; consider off for archive-only accounts with no writes |
| Monthly GB cap | Set to roughly **1.5×** your measured monthly upload volume per intake account; leave the **10,000 GB** default only if it fits your budget |
| Sensitive data threat detection | **On** everywhere — it is included in the plan price |
| Scan results | **Blob index tags** for application gating, **Event Grid custom topic** for near-real-time response, **Log Analytics** for audit retention |
| Malicious blob handling | **Soft delete** or move to a quarantine container — never leave a malicious blob in the intake path |
| New accounts | Rely on subscription-level inheritance; allow **up to 24 hours** before a brand-new account is protected |

## Use case 1 — Enable Defender for Storage at subscription scope

*Your data platform team creates storage accounts weekly and nobody remembers to protect them — enable the plan once at subscription level so every current and future account inherits protection, then override the one archive account that doesn't need upload scanning.*

### Preconfig

**Security Admin** or **Owner** on the subscription, and the two lab accounts from [lab data](#generate-lab-data). Register the `Microsoft.Security` resource provider if you plan to script the enablement.

### Configure

=== "Azure portal"

    1. Sign in to the **[Azure portal](https://portal.azure.com)** and open **Microsoft Defender for Cloud**.
    2. Select **Environment settings**, then the relevant **subscription**.
    3. On the **Defender plans** page, toggle **Storage** to **On**.
    4. Select **Settings** on the Storage row and confirm **On-upload malware scanning** and **Sensitive data threat detection** are enabled.
    5. Select **Save**.

    To override a single account:

    6. Go to the **storage account** → **Security + networking** → **Microsoft Defender for Cloud**.
    7. Select **Settings** under Microsoft Defender for Storage.
    8. Under **Advanced settings**, set **Override Defender for Storage subscription-level settings** to **On**.
    9. Adjust the features for this account — or set Microsoft Defender for Storage to **Off** to exclude it entirely.
    10. Select **Save**.

=== "PowerShell"

    ```powershell
    # Install the module and register the resource provider once.
    Install-Module -Name Az.Security
    Connect-AzAccount
    Set-AzContext -Subscription '<subscriptionId>'
    Register-AzResourceProvider -ProviderNamespace 'Microsoft.Security'

    # Enable Defender for Storage on the subscription. If you don't supply
    # extension properties, malware scanning and sensitive data discovery are
    # enabled by default.
    Set-AzSecurityPricing -Name 'StorageAccounts' -PricingTier 'Standard' -SubPlan 'DefenderForStorageV2'

    # Verify.
    Get-AzSecurityPricing -Name 'StorageAccounts'
    ```

    Enable across every subscription in the tenant:

    ```powershell
    $subscriptions = Get-AzSubscription
    foreach ($sub in $subscriptions) {
        Set-AzContext -SubscriptionId $sub.Id
        Write-Host "Enabling Defender for Storage on subscription: $($sub.Name)"
        Set-AzSecurityPricing -Name 'StorageAccounts' -PricingTier 'Standard' -SubPlan 'DefenderForStorageV2'
    }
    ```

    !!! note "Permissions"
        You need the **Security Admin** or **Owner** role on each subscription you update.

=== "REST API (per account)"

    ```rest
    PUT
    https://management.azure.com/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Storage/storageAccounts/{accountName}/providers/Microsoft.Security/DefenderForStorageSettings/current?api-version=2022-12-01-preview
    ```

    ```json
    {
        "properties": {
            "isEnabled": true,
            "malwareScanning": {
                "onUpload": {
                    "isEnabled": true,
                    "capGBPerMonth": 10000
                }
            },
            "sensitiveDataDiscovery": {
                "isEnabled": true
            },
            "overrideSubscriptionLevelSettings": true
        }
    }
    ```

### Validate

1. Return to **Environment settings → Defender plans** and confirm **Storage** shows **On**.
2. Run `Get-AzSecurityPricing -Name 'StorageAccounts'` and confirm the pricing tier is `Standard` and the subplan is `DefenderForStorageV2`.
3. Open each lab storage account → **Security + networking → Microsoft Defender for Cloud** and confirm protection is reported as enabled.
4. Create a **new** storage account in the subscription and confirm it becomes protected — allow **up to 24 hours**.

!!! success "What 'good' looks like"
    The plan is on for the subscription, every existing account inherits it, the one deliberately overridden account shows its own settings, and a newly created account picks up protection without anyone touching it.

---

## Use case 2 — Malware scanning: on-upload, capped, and routed

*A customer-facing portal writes uploaded documents straight into a container that an internal process later reads — scan every upload before that process sees it, cap the monthly spend, and write the verdict somewhere the application can act on.*

### Preconfig

Defender for Storage enabled from use case 1, the **intake** storage account, and a measured or estimated **monthly upload volume in GB**. Decide up front whether the application will read the verdict from **blob index tags** or react to an **Event Grid** event.

### Configure

=== "Azure portal"

    1. Go to the **intake storage account** → **Security + networking** → **Microsoft Defender for Cloud** → **Settings**.
    2. Confirm **On-upload malware scanning** is **On**.
    3. Set the **limit of gigabytes scanned per month** for this account. The default is **10,000 GB**; use `-1` for unlimited.
    4. Configure **filtering of on-upload scans** if only certain paths or blob types should be scanned.
    5. Turn on **storage of scan results as blob index tags** so downstream applications can gate on the verdict.
    6. Turn on **soft deletion of malicious blobs** if you want Defender to remove the blob automatically.
    7. Set **sending scan results to an Azure Event Grid topic** for near-real-time automated response, and **sending scan results to Log Analytics** for compliance and audit retention.
    8. Select **Save**.

=== "PowerShell"

    ```powershell
    # Configure malware scanning on a single storage account, overriding the
    # subscription baseline. Without -OverrideSubscriptionLevelSetting the
    # extension settings follow the subscription regardless of what you pass.
    Update-AzSecurityDefenderForStorage `
        -ResourceId "/subscriptions/<SubscriptionId>/resourcegroups/<ResourceGroupName>/providers/Microsoft.Storage/storageAccounts/<StorageAccountName>" `
        -IsEnabled `
        -OverrideSubscriptionLevelSetting `
        -OnUploadIsEnabled `
        -OnUploadCapGbPerMonth 7000 `
        -SensitiveDataDiscoveryIsEnabled
    ```

    Route scan results to an Event Grid custom topic by adding the topic's resource ID:

    ```powershell
    Update-AzSecurityDefenderForStorage `
        -ResourceId "/subscriptions/<SubscriptionId>/resourcegroups/<ResourceGroupName>/providers/Microsoft.Storage/storageAccounts/<StorageAccountName>" `
        -IsEnabled `
        -OverrideSubscriptionLevelSetting `
        -OnUploadIsEnabled `
        -MalwareScanningScanResultsEventGridTopicResourceId "<eventGridTopicResourceId>"
    ```

    To turn a feature off, use `-OnUploadIsEnabled:$false` or `-SensitiveDataDiscoveryIsEnabled:$false`. To disable the plan on the account, use `-IsEnabled:$false`. Use `-OnUploadCapGbPerMonth -1` to permit unlimited scanning.

=== "On-demand scanning"

    Use **on-demand malware scanning** to scan blobs that already exist — for example, to establish a security baseline for a container you inherited, during incident response, or as a periodic compliance check. On-demand scanning is initiated from the storage account's Defender for Cloud settings and scans the existing content rather than waiting for a write.

!!! warning "Resources are created on your behalf"
    Enabling malware scanning deploys an **Event Grid system topic** in the storage account's resource group, the **`StorageDataScanner`** resource (system-assigned identity, granted **Storage Blob Data Owner**, added to the account's network ACL so scanning works when public network access is restricted), and — for subscription-level enablement — the **`DefenderForStorageSecurityOperator`** resource. If any of these are deleted or modified, malware scanning may stop working. If it becomes nonfunctional, **disable and re-enable** the feature to recreate the components.

### Validate

1. Upload the **EICAR test file** created in [lab data](#generate-lab-data) to the `uploads` container.
2. Within a short scan window, confirm a **malware alert** appears in **Defender for Cloud → Security alerts** for the intake account.
3. Inspect the blob's **index tags** and confirm the scan verdict was written.
4. If you configured soft delete, confirm the blob is no longer readable in `uploads`.
5. Query the **Log Analytics workspace** and confirm the scan result was logged.
6. Confirm the **monthly cap** is reflected in the account's Defender settings.

!!! tip "Design for variable scan time"
    Scan durations vary with file size, file type, service load, and read latency. If an application must not process a blob until it is scanned, make it wait on the **verdict** (index tag or Event Grid event) — never on a fixed timer.

---

## Use case 3 — Sensitive data threat detection

*Two identical "anomalous extraction" alerts arrive. One container held marketing images, the other held a payroll export — sensitivity context is what tells your analyst which one to escalate in the first five minutes.*

### Preconfig

Defender for Storage enabled. **Sensitive data threat detection is enabled by default** when you enable the plan and is **included in the price**. Review your Microsoft Purview **sensitive information types** and sensitivity labels so the findings map to categories your organization already recognizes.

### Configure

=== "Azure portal"

    1. **Environment settings → Defender plans → Storage → Settings**.
    2. Confirm **Sensitive data threat detection** is **On** (it is on by default; clearing the checkbox disables it).
    3. Select **Save**.
    4. To differ on a single account, use the **Override Defender for Storage subscription-level settings** switch on that account and set the feature there.

=== "PowerShell"

    ```powershell
    # Enable sensitive data discovery on a specific storage account.
    Update-AzSecurityDefenderForStorage `
        -ResourceId "/subscriptions/<SubscriptionId>/resourcegroups/<ResourceGroupName>/providers/Microsoft.Storage/storageAccounts/<StorageAccountName>" `
        -IsEnabled `
        -OverrideSubscriptionLevelSetting `
        -SensitiveDataDiscoveryIsEnabled
    ```

=== "Reading the sensitivity context"

    Alerts for accounts with sensitive data threat detection carry scan findings in the alert's **extended properties**, for the affected **blob container**:

    | Property | What it tells you |
    |---|---|
    | **Sensitivity scanning time (UTC)** | When the container was last scanned — how current the finding is |
    | **Top sensitivity label** | The most sensitive label found in the container |
    | **Sensitive information types** | Which information types were found, and whether they came from **custom** rules |
    | **Sensitive file types** | The file types the sensitive data was found in |

### Validate

1. Upload `sample-sensitive.csv` from [lab data](#generate-lab-data) to the `uploads` container and allow time for a discovery scan.
2. Open **Defender for Cloud → Security alerts**, select a storage alert on that account, and expand the **extended properties**.
3. Confirm the **sensitivity scanning time**, **top sensitivity label**, **sensitive information types**, and **sensitive file types** fields are populated.
4. Confirm your triage runbook actually uses these fields to set severity — a finding nobody reads is not a control.

!!! tip "Pair this with DSPM"
    Sensitivity context in a Defender for Storage alert answers *"was this incident about regulated data?"*. To answer *"where is that data, and who can reach it?"* across the wider estate, use [Data Security Posture Management](../../../purview/data-security/dspm.md) in Microsoft Purview.

---

## Use case 4 — Activity monitoring alerts and response

*Someone authenticates to a storage account from a Tor exit node at 02:00 and enumerates every container. Nothing was uploaded and nothing was deleted — but that is the reconnaissance step, and you want it triaged before the extraction step.*

### Preconfig

Defender for Storage enabled and at least a few hours of normal activity so the behavioral baseline is meaningful. Confirm who owns storage alerts in your triage rota.

### Configure

=== "Triage in the portal"

    1. Open **Defender for Cloud → Security alerts** and filter by resource type **Storage account**.
    2. Open an alert and read the **affected resource**, **alert severity**, **MITRE ATT&CK tactic**, and the **extended properties** — including the sensitivity findings from use case 3.
    3. Follow the alert's **investigation steps** and **remediation actions**.
    4. Set the alert **status** (Active, In progress, Dismissed) so the queue reflects reality.
    5. Confirm whether the source IP, application, or identity is expected — Microsoft Threat Intelligence flags **malicious IP addresses, Tor exit nodes, and potentially dangerous apps**.

=== "Investigate in the Defender portal"

    1. Open the **[Microsoft Defender portal](https://security.microsoft.com)** → **Incidents & alerts**.
    2. Confirm the storage alert is correlated with the identity that performed the access and any device involved.
    3. Use **Advanced hunting** to pivot on the identity and the source IP across the rest of your estate.

=== "Contain"

    1. Rotate or revoke the credential used — account keys, SAS tokens, or the compromised identity's sessions.
    2. Restrict **network access** on the account to the expected virtual networks and IP ranges.
    3. If the alert involved uploads, run an **on-demand malware scan** on the affected container.
    4. Record the containment actions on the alert before you close it.

### Validate

1. Generate **sample alerts** for the Storage plan (**Security alerts → Sample alerts**, as a **Subscription Contributor**) and confirm they appear in the alerts page.
2. Confirm the same alerts reach your **SIEM** and **email notification** recipients.
3. Confirm the incident appears in the **Microsoft Defender portal** with the identity attached.
4. Walk one alert end to end with the on-call analyst and time it — if triage takes longer than the alert's usefulness, fix the runbook, not the plan.

---

## Use case 5 — Automate the response to a malicious verdict

*Nobody watches an alert queue at 03:00. When a malware scan returns "malicious", the blob should be out of the intake path and the owning team notified before anyone reads the alert.*

### Preconfig

**Malware scanning** enabled with an **Event Grid custom topic** configured as a scan-result destination (use case 2), the `quarantine` container from [lab data](#generate-lab-data), and a Logic App with permission to act on the storage account.

### Configure

=== "Event Grid + Logic App"

    1. Create an **Event Grid custom topic** in the same region as the storage account.
    2. In the storage account's Defender for Storage settings, set **sending scan results to an Azure Event Grid topic** to that topic — this gives **near-real-time automatic response based on every scanning result**.
    3. Create a **Logic App** with an **Event Grid** trigger subscribed to the topic.
    4. In the Logic App, branch on the scan verdict:
        - **Malicious** → copy the blob to the `quarantine` container, delete it from `uploads`, and notify the owning team.
        - **Clean** → optionally signal the downstream application that the blob is safe to process.
    5. Save and enable the Logic App.

=== "Blob index tags"

    If the consuming application is under your control, the simplest gate needs no automation at all: turn on **storage of scan results as blob index tags**, and have the application refuse to process any blob whose verdict tag is missing or malicious. Defender's own **soft deletion of malicious blobs** option can remove the blob for you as a second layer.

=== "Workflow automation"

    1. In Defender for Cloud, open **Workflow automation → Add workflow automation**.
    2. Scope it to the **subscription**, set the trigger to **Security alert**, and filter to storage-related alerts by severity or name.
    3. Select the **Logic App** to run — ticket creation, Teams notification, or a containment playbook.
    4. Save. Community playbooks are published in the [Microsoft Defender for Cloud GitHub repository](https://github.com/Azure/Microsoft-Defender-for-Cloud).

=== "Log Analytics"

    Send scan results to a **Log Analytics workspace** to keep every verdict in a centralized log repository for compliance and audit — this is the record you will be asked for, not the alert.

### Validate

1. Upload the **EICAR test file** to `uploads` again.
2. Confirm the Logic App run history shows a successful run triggered by the Event Grid event.
3. Confirm the blob is now in `quarantine` (or soft-deleted) and no longer readable from `uploads`.
4. Confirm the owning team received the notification.
5. Confirm the verdict is present in the **Log Analytics workspace** for audit.
6. Upload a clean file and confirm it is **not** quarantined — a response automation that quarantines everything is worse than none.

## Extensibility

- **Azure Event Grid** — the near-real-time channel for every malware scan result; the foundation for any automated response.
- **Azure Logic Apps** — the runtime for both scan-result automation and Defender for Cloud **workflow automation**; community playbooks are published in the Defender for Cloud GitHub repository.
- **Log Analytics** — centralized retention of scan results for compliance and audit.
- **Microsoft Purview** — sensitive information types and sensitivity labels give the alert its data context; see [Data Security Posture Management](../../../purview/data-security/dspm.md) for the estate-wide view.
- **Microsoft Sentinel / SIEM** — export storage alerts for correlation with identity and network telemetry.
- **Azure Policy** — the recommended at-scale enablement path; a built-in policy enables and configures Defender for Storage and repairs drift.
- **Infrastructure as code** — Terraform, Bicep, and ARM templates enable and configure the plan alongside the storage accounts themselves.

### Integration requirements

| Integration | Requirement |
|---|---|
| Malware scanning | New (non-classic) Defender for Storage plan; billed per GB scanned |
| Scan results to Event Grid | An **Event Grid custom topic**, referenced by resource ID in the plan settings |
| Scan results to Log Analytics | A Log Analytics workspace, configured in the malware scanning advanced settings |
| Blob index tags | On-upload malware scanning enabled with the index-tag result option |
| Sensitive data threat detection | Included in Defender for Storage; on by default |
| Per-account settings | **Override Defender for Storage subscription-level settings** switched on for that account |
| At-scale enablement | Azure built-in policy, or `Set-AzSecurityPricing` with the `DefenderForStorageV2` subplan |
| Sample alerts | **Subscription Contributor** role |

## Industry use cases

=== "Financial services"

    Scan **customer document intake** — KYC uploads, statements, loan attachments — on upload, and gate the downstream processing pipeline on the blob index tag verdict. Sensitivity context turns a generic extraction alert on a statements container into a prioritized incident.

=== "Telecommunication"

    Protect **high-volume subscriber data lakes** where activity monitoring is the only practical control at that scale, and reserve on-upload malware scanning for the smaller partner-facing intake accounts to keep the per-GB meter predictable.

=== "Public sector & SOE"

    Send every **scan result to Log Analytics** as auditable evidence that uploaded content is inspected, and use the **override** switch sparingly and with a documented justification — auditors will ask which accounts were excluded and why.

=== "Energy & resources"

    Guard **contractor and supplier file exchange** accounts, which are routinely the least controlled part of the estate, with on-upload scanning and automatic quarantine so a malicious document never reaches an engineering workstation.

=== "Manufacturing & conglomerates"

    Enable at **subscription level across every business unit** with an Azure built-in policy so newly created accounts in autonomous BUs inherit protection without central IT chasing them, then set per-BU caps that match each unit's upload volume.

## Change management & rollout

Defender for Storage is low-risk to enable and high-risk to enable *carelessly*: the malware scanning meter follows upload volume, and an automated quarantine action can remove a file a business process depends on. Roll it out so cost and behavioral change are both visible before they are irreversible.

| Phase | What you do | Who's affected | Move on when… |
|---|---|---|---|
| **1. Pilot** | Enable the plan on one non-production subscription with **sensitive data threat detection on** and **malware scanning off**; measure alert volume and quality. | Pilot subscription owners | Alerts are meaningful, routing works, and the baseline has settled |
| **2. Expand** | Turn on **on-upload malware scanning** for intake accounts only, with a conservative monthly cap; write results to blob index tags and Log Analytics; keep response **notify-only**. | Application teams owning intake accounts | Scan volume and cost match the forecast, and no legitimate file is misjudged |
| **3. Tenant-wide** | Enable the plan on all subscriptions via **Azure built-in policy**; switch response automation from notify-only to **quarantine or soft delete**; document every override. | Everyone with storage | Policy compliance is green and new accounts inherit protection automatically |
| **4. Operate** | Review the cap versus actual scanned GB monthly; review overrides and excluded accounts quarterly; re-test the response playbook after any Logic App change. | Ongoing | — |

!!! tip "Least-disruption levers"
    - **Start in a safe mode:** run malware scanning in **notify-only** first — write the verdict to blob index tags and alert, but don't delete or move anything until you trust it.
    - **Communicate first:** tell application owners that uploads will be scanned, where the verdict appears, and what happens to a blob judged malicious.
    - **Keep a rollback path:** malware scanning can be disabled per account with the override switch, and the whole plan can be set back to `Free` in one action without touching the data.
    - **Log the change:** record the subscription, the accounts overridden, the monthly cap, and the response action in your change-management system.

## Summary & golden rules

- Enable at **subscription level** so future storage accounts are protected automatically — and expect **up to 24 hours** for a brand-new account to pick it up.
- **Cap malware scanning per account** against measured upload volume; the default is 10,000 GB per account per month and `-1` is unlimited.
- **Never leave a malicious blob in the intake path** — gate on the blob index tag, quarantine via Event Grid, or use soft delete.
- Turn on **sensitive data threat detection** everywhere: it costs nothing extra and it is what makes an alert triageable.

## Sources

- [What is Microsoft Defender for Storage](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-storage-introduction)
- [Deploy Microsoft Defender for Storage](https://learn.microsoft.com/azure/defender-for-cloud/tutorial-enable-storage-plan)
- [Enable and configure Defender for Storage by using the Azure portal](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-storage-azure-portal-enablement)
- [Enable and configure Microsoft Defender for Storage with Azure PowerShell](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-storage-powershell-enablement)
- [Enable Defender for Storage by using infrastructure as code](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-storage-infrastructure-as-code-enablement)
- [Enable Defender for Storage with Azure built-in policy](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-storage-policy-enablement)
- [Introduction to malware scanning](https://learn.microsoft.com/azure/defender-for-cloud/introduction-malware-scanning)
- [On-upload malware scanning](https://learn.microsoft.com/azure/defender-for-cloud/on-upload-malware-scanning)
- [On-demand malware scanning](https://learn.microsoft.com/azure/defender-for-cloud/on-demand-malware-scanning)
- [Advanced configurations for malware scanning](https://learn.microsoft.com/azure/defender-for-cloud/advanced-configurations-for-malware-scanning)
- [Set up a response for malware scanning results](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-storage-configure-malware-scan)
- [Enable sensitive data threat detection](https://learn.microsoft.com/azure/defender-for-cloud/enable-defender-for-storage-data-sensitivity)
- [Sensitive data discovery in Defender for Storage](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-storage-data-sensitivity)
- [Prerequisites for Microsoft Defender for Storage](https://learn.microsoft.com/azure/defender-for-cloud/support-matrix-defender-for-storage)
- [Migrate to the new Defender for Storage plan](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-storage-classic-migrate)
- [Validate alerts in Microsoft Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/alert-validation)
