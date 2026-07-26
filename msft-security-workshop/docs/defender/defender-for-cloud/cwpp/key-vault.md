---
title: Defender for Key Vault
description: >-
  Microsoft Defender for Key Vault — detect unusual and potentially harmful
  attempts to access Azure Key Vault, harden the vault with RBAC, purge
  protection and network controls, and automate the response.
---

# Microsoft Defender for Key Vault

*Detect stolen-credential access to your secrets, harden the vault, and rehearse the rotation response — configured, validated, and rolled out, all on this page.*

## Lab details

| Level | Audience | Estimated time | What you'll build |
|---|---|---|---|
| 200 · Intermediate | Cloud security engineer / Platform or PKI owner | ~2.5 hrs (all 4 surfaces) | A protected Key Vault estate: the Defender plan enabled, a known alert surface with tuned suppression rules, vaults hardened with RBAC, purge protection, firewall and diagnostic logging, and a rehearsed respond-and-rotate playbook |

!!! info "Complexity: Low–Medium · Est. time: ~2.5 hrs total (all 4 surfaces) · ~20 min for the first protected subscription"
    Enabling the plan is a single subscription-level switch. The time goes into learning the alert surface, hardening the vaults, and — most importantly — rehearsing the **rotate the affected secrets** response so it isn't invented during a real incident.

!!! warning "Plan cost and billing unit"
    Defender for Cloud plans are enabled **per subscription** and billed on **consumption**, not per user. Microsoft Defender for Key Vault is **generally available (GA)** and is *"billed as shown on the pricing page"* — see the [Defender for Cloud pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/) and model your estimate with the [Defender for Cloud cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator). Turning on **Key Vault diagnostic logging** adds separate Log Analytics or storage cost.

## Why this matters

Key Vault holds the credentials that unlock everything else — connection strings, certificates, signing keys, service principal secrets. An attacker who reaches a vault does not need an exploit; they need a **stolen credential and a `Get Secret` call**. Defender for Key Vault detects unusual and potentially harmful attempts to access or exploit Key Vault accounts, which means it catches legitimate-looking access made by the wrong identity, from the wrong place, or at the wrong volume.

## Overview video

<div class="video-embed">
<iframe src="https://www.youtube-nocookie.com/embed/nRk1_koNBB8" title="Microsoft Mechanics: Azure Essentials — Identity and Access Management" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p class="video-caption"><strong>▶ Watch — Who can reach your Azure resources, and how that access is granted</strong><br>Microsoft Mechanics · 5:35 — The identity and role-assignment model behind every Key Vault data-plane call. Understanding which principals hold `Get`/`List` permissions is what makes a Defender for Key Vault alert actionable rather than ambiguous.</p>

## Introduction

Azure Key Vault safeguards encryption keys and secrets like certificates, connection strings, and passwords. **Microsoft Defender for Key Vault** adds Azure-native, advanced threat protection for Key Vault — another layer of security intelligence that detects anomalous access patterns and raises alerts with the details of the suspicious activity plus recommendations on how to investigate and remediate.

```mermaid
flowchart LR
    U["User / service principal"] --> KV["Azure Key Vault<br/>secrets · keys · certificates"]
    IP["External IP · Tor exit node"] --> KV
    KV --> DFKV["Defender for Key Vault<br/>behavioural analytics"]
    DFKV --> A1["Unusual identity or<br/>user-application pair"]
    DFKV --> A2["Access from suspicious IP<br/>or Tor exit node"]
    DFKV --> A3["Anomalous operation volume<br/>and secret-dumping patterns"]
    A1 --> ALR["Security alerts<br/>Object ID · UPN or IP"]
    A2 --> ALR
    A3 --> ALR
    ALR --> SURF["Key Vault Security page<br/>Workload protections<br/>Defender for Cloud alerts"]
    KV -.diagnostic logs.-> LAW["Log Analytics<br/>caller IP · object ID · operation"]
    LAW --> SURF
```

!!! tip "Alerts appear in three places"
    Defender for Key Vault alerts surface on the **key vault's Security page**, in **Workload protections**, and on **Defender for Cloud's security alerts page** — so the vault owner and the SOC can both see them without extra plumbing.

## Core concepts

| Term | What it means |
|---|---|
| **Defender plan** | A per-subscription workload protection plan in Defender for Cloud; Key Vault is one of them |
| **Behavioural baseline** | The normal pattern of who accesses which vault, from where, and how often |
| **Alert elements** | Every Key Vault alert carries an **Object ID** and a **User Principal Name or IP address** (some fields may be absent depending on access type) |
| **Azure RBAC permission model** | Role-based access control at management-group/subscription/RG/vault/secret scope — the recommended model |
| **Access policies** | The legacy per-vault permission model, managed on the vault itself |
| **Purge protection** | Prevents permanent deletion of a soft-deleted vault or object before the retention period elapses |
| **Key Vault firewall** | Network restrictions limiting the vault to trusted resources and virtual networks |
| **Private endpoint** | Reaches the vault over a private IP in your VNet instead of the public endpoint |
| **Diagnostic logging** | Key Vault logging that records the operations performed on the vault — the audit evidence for Step 3 of the response |
| **Suppression rule** | A scoped rule to eliminate known-benign alert noise instead of dismissing alerts one by one |

## Prerequisites

=== "Licensing"

    - **Microsoft Defender for Key Vault** is **generally available (GA)** and is billed as shown on the [Defender for Cloud pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/); estimate with the [cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator).
    - **Defender for Cloud** enabled on the subscription — see [Enable enhanced security features](https://learn.microsoft.com/azure/defender-for-cloud/connect-azure-subscription).
    - Check plan availability per cloud in the [Defender for Cloud support matrix](https://learn.microsoft.com/azure/defender-for-cloud/support-matrix-defender-for-cloud).

=== "Roles"

    - **Subscription Owner** or **Contributor** — to turn the Defender plan on or off in **Environment settings**.
    - **Security Admin** — to create suppression rules and configure automation.
    - **Key Vault Administrator** (or Owner on the vault) — to switch the permission model, edit access policies, and configure the firewall.
    - **Key Vault Secrets Officer** / **Key Vault Crypto Officer** — the least-privilege data-plane roles used during rotation.
    - **Security Reader** — read-only review of alerts and recommendations.

=== "Scope & limits"

    - The plan is enabled at **subscription** scope; it covers the key vaults in that subscription. There is no per-vault enable switch — plan *per subscription*, then use **suppression rules** for per-vault noise.
    - Alert fields depend on the access type: an application-based access has **no User Principal Name**, and traffic originating outside Azure has **no Object ID**.
    - Azure virtual machines are assigned Microsoft IPs, so an alert can contain a **Microsoft IP** even though the activity came from outside Microsoft — investigate anyway.
    - Reviewing the *previous* operations of a caller IP, user principal, or object ID requires **key vault diagnostic logs** to already be enabled.

=== "Before you start"

    - Inventory your key vaults, their owners, and which applications legitimately call each one.
    - Decide the diagnostic log destination (Log Analytics workspace) and enable it **before** you need it.
    - Write down the **rotation** procedure for each secret type in the vault — the response to a real alert ends with rotation, not with dismissal.
    - Have a **non-production** vault available so you can change the permission model and firewall without risking an outage.

## What you'll accomplish

By the end of this lab you will:

- [x] Enable **Microsoft Defender for Key Vault** on a subscription and understand the per-vault considerations
- [x] Learn the **alert surface** and build scoped **suppression rules** for known-benign access
- [x] Harden the vault — **RBAC vs access policies**, **purge protection**, **firewall / private endpoint**, and **diagnostic logging**
- [x] **Respond and automate** — triage, rotate, workflow automation, and Sentinel export

## Use cases covered

Each use case is one way to implement Microsoft Defender for Key Vault, walked through as **preconfig → configure → validate**:

| # | Surface | What you configure | Time |
|---|---|---|---|
| 1 | **Plan enablement** | Defender for Key Vault on the subscription | ~20 min |
| 2 | **Alert surface & suppression** | Alert catalogue, tuning, suppression rules | ~40 min |
| 3 | **Vault hardening** | RBAC, purge protection, firewall, logging | ~45 min |
| 4 | **Respond & automate** | Triage, rotation, automation, Sentinel export | ~45 min |

## Generate lab data

"Lab data" here is a **disposable key vault with a few secrets, an application identity that reads them, and diagnostic logging**, so the behavioural baseline has something to learn. Run this in a lab subscription only.

```bash
# Azure CLI — lab Key Vault environment for Defender for Key Vault.
LOC="southeastasia"
RG="rg-mdc-keyvault-lab"
KV="kv-mdc-lab-$RANDOM"
LAW="law-mdc-lab"

az group create --name "$RG" --location "$LOC"

# 1. Vault using the Azure RBAC permission model, with soft delete + purge protection.
az keyvault create --name "$KV" --resource-group "$RG" --location "$LOC" \
    --enable-rbac-authorization true \
    --enable-purge-protection true \
    --retention-days 90

KV_ID=$(az keyvault show --name "$KV" --resource-group "$RG" --query id -o tsv)
ME=$(az ad signed-in-user show --query id -o tsv)

# 2. Grant yourself the least-privilege data-plane role, then seed a few secrets.
az role assignment create --assignee-object-id "$ME" \
    --assignee-principal-type User \
    --role "Key Vault Secrets Officer" --scope "$KV_ID"

az keyvault secret set --vault-name "$KV" --name "lab-app-connstring" --value "lab-value-1"
az keyvault secret set --vault-name "$KV" --name "lab-api-key"       --value "lab-value-2"
az keyvault secret set --vault-name "$KV" --name "lab-signing-seed"  --value "lab-value-3"

echo "Vault resource id: $KV_ID"
```

```bash
# 3. Enable Key Vault diagnostic logging — required to review previous operations
#    for a caller IP, user principal, or object ID during an investigation.
WS_ID=$(az monitor log-analytics workspace show --resource-group "$RG" \
    --workspace-name "$LAW" --query id -o tsv)

az monitor diagnostic-settings create \
    --name "mdc-keyvault-diag" \
    --resource "$KV_ID" \
    --workspace "$WS_ID" \
    --logs '[{"category":"AuditEvent","enabled":true},
             {"category":"AzurePolicyEvaluationDetails","enabled":true}]' \
    --metrics '[{"category":"AllMetrics","enabled":true}]'
```

!!! warning "Simulate alerts the supported way"
    Do not attempt to generate alerts by attacking a vault. Microsoft documents a supported simulation approach — see the *"You can simulate Microsoft Defender for Key Vault alerts"* tip in the [Defender for Key Vault overview](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-key-vault-introduction) — and use the [alert reference](https://learn.microsoft.com/azure/defender-for-cloud/alerts-azure-key-vault) to learn the surface.

## Recommended policy setup

!!! tip "Never dismiss an alert just because you recognise the user"
    Defender for Key Vault is designed to help identify suspicious activity **caused by stolen credentials**. Recognising the user or application is not verification. Contact the owner, confirm the activity was legitimate, and only then create a **suppression rule** to remove the noise.

| Setting | Recommended start |
|---|---|
| Plan scope | **All subscriptions** that contain key vaults, starting with one non-production subscription |
| Permission model | **Azure RBAC**, scoped to the vault (or individual secret) rather than the subscription |
| Purge protection | **On**, with a soft-delete retention period that matches your recovery requirement |
| Network access | **Key Vault firewall** on, restricted to trusted resources and virtual networks; **private endpoint** for vaults holding production secrets |
| Diagnostic logging | **On** for every vault, sent to a central Log Analytics workspace |
| Alert handling | Triage every alert; suppress only after the owner confirms the activity, and always **time-bound** the suppression |
| Response outcome | **Rotate** every secret, key, and certificate the suspicious identity touched |
| Alert routing | Vault owner **and** SOC; continuous export to Sentinel for retention |

## Use case 1 — Enable Defender for Key Vault on the subscription

*Your platform team runs 60 key vaults across a shared subscription and has no detection on the data plane — turn the plan on for the subscription and confirm every vault is now in scope.*

### Preconfig

A subscription containing at least one key vault, **Owner** or **Contributor** on that subscription, and Defender for Cloud already enabled on it ([Enable Defender for Cloud on your Azure subscription](https://learn.microsoft.com/azure/defender-for-cloud/get-started)).

### Configure

=== "Azure portal"

    1. Sign in to the [Azure portal](https://portal.azure.com) and search for **Microsoft Defender for Cloud**.
    2. In the Defender for Cloud menu, select **Environment settings**.
    3. Select the subscription that contains your key vaults.
    4. On the **Defender plans** page, set **Key Vault** to **On**.
    5. Select **Save**.

=== "Azure CLI"

    ```bash
    # Enable the Key Vault Defender plan on the current subscription.
    az security pricing create -n KeyVaults --tier "standard"

    # Confirm the state of every Defender plan on the subscription.
    az security pricing list --query "value[].{plan:name, tier:pricingTier}" -o table
    ```

=== "PowerShell"

    ```powershell
    # Enable the Key Vault Defender plan on the current subscription.
    Set-AzSecurityPricing -Name "KeyVaults" -PricingTier "Standard"

    # Confirm the state of every Defender plan on the subscription.
    Get-AzSecurityPricing | Format-Table Name, PricingTier
    ```

!!! info "Per-vault considerations"
    The plan is enabled at **subscription** scope — there is no per-vault toggle. If one vault is intentionally noisy (a high-volume automation vault, a CI/CD vault called from many agents), keep the plan on and handle it with a **scoped [suppression rule](https://learn.microsoft.com/azure/defender-for-cloud/alerts-suppression-rules)** in Use case 2. If a set of vaults genuinely needs different economics or policy, separate them into their own **subscription**.

### Validate

1. Reopen **Defender for Cloud → Environment settings → &lt;subscription&gt; → Defender plans** and confirm **Key Vault** shows as **On**.
2. Run `az security pricing show -n KeyVaults` (or `Get-AzSecurityPricing -Name "KeyVaults"`) and confirm the tier is **Standard**.
3. Open any key vault in the subscription and confirm the **Security** page is available and reporting.
4. Confirm coverage across subscriptions with the [coverage workbook](https://learn.microsoft.com/azure/defender-for-cloud/custom-dashboards-azure-workbooks).

!!! success "What 'good' looks like"
    The plan reports **On**, every vault in the subscription has a working **Security** page, and the SOC can see Key Vault alerts in **Defender for Cloud → Security alerts**.

---

## Use case 2 — Alert surface and suppression rules

*A nightly build agent lists and reads 200 secrets from the CI vault at 03:00 and trips a volume anomaly every night — you want to keep the real detections and remove exactly that noise, without going blind to the same pattern from a different identity.*

### Preconfig

Use case 1 complete, read access to **Defender for Cloud → Security alerts**, and **Security Admin** to create suppression rules.

### Configure

=== "Know the catalogue"

    Learn the surface from the [Alerts for Azure Key Vault](https://learn.microsoft.com/azure/defender-for-cloud/alerts-azure-key-vault) reference. The alerts group into three families:

    | Family | Documented alerts |
    |---|---|
    | **Suspicious origin** | *Access from a suspicious IP address to a key vault* (`KV_SuspiciousIPAccess`) · *Access from a TOR exit node to a key vault* (`KV_TORAccess`) · *Unusual access to the key vault from a suspicious IP (Non-Microsoft or external)* (`KV_UnusualAccessSuspiciousIP`) |
    | **Unusual identity** | *Unusual user accessed a key vault* (`KV_UserAnomaly`) · *Unusual user-application pair accessed a key vault* (`KV_UserAppAnomaly`) · *Unusual access denied - Unusual user accessing key vault denied* (`KV_UserAccessDeniedAnomaly`) |
    | **Volume and pattern** | *High volume of operations in a key vault* (`KV_OperationVolumeAnomaly`) · *User accessed high volume of key vaults* (`KV_AccountVolumeAnomaly`) · *Unusual access denied - User accessing high volume of key vaults denied* (`KV_AccountVolumeAccessDeniedAnomaly`) · *Suspicious policy change and secret query in a key vault* (`KV_PutGetAnomaly`) |

    Most of these map to the **Credential Access** MITRE tactic; the denied-access variants map to **Discovery** and **Initial Access**.

=== "Triage before you tune"

    1. Open the alert in **Defender for Cloud → Security alerts** (or on the vault's **Security** page).
    2. Read the two identifying elements every Key Vault alert carries: the **Object ID** and the **User Principal Name or IP address**.
    3. Verify whether the traffic originated **within your Azure tenant**. If the key vault firewall is enabled, it's likely you granted access to the user or application that triggered the alert.
    4. If you can identify the source in your tenant, **contact the user or the application owner** and confirm the activity was legitimate.

    !!! warning "A Microsoft IP is not an exoneration"
        Azure virtual machines are assigned Microsoft IPs, so an alert can contain a Microsoft IP even though the activity was performed from outside Microsoft. Investigate the alert on its merits.

=== "Suppress the confirmed noise"

    1. Open **Defender for Cloud → Security alerts** and select the alert you have confirmed as benign.
    2. Create a **[suppression rule](https://learn.microsoft.com/azure/defender-for-cloud/alerts-suppression-rules)** and scope it as tightly as the rule allows — a single subscription and a single vault, not the whole environment.
    3. Give the rule an **expiry date** and an owner, and record why it exists.
    4. Review every suppression rule on a fixed cadence and delete the ones that no longer apply.

### Validate

1. Confirm the alert appears on the **vault's Security page**, in **Workload protections**, and in **Defender for Cloud → Security alerts**.
2. Confirm the alert exposes the **Object ID** and the **UPN or IP address** you need to identify the caller.
3. After creating the suppression rule, confirm the next occurrence of the same benign pattern is suppressed and that an equivalent pattern from a **different identity or vault** still alerts.
4. Confirm every active suppression rule has an owner, a reason, and an expiry date.

---

## Use case 3 — Harden the vault

*A regulator asks how a stolen developer token would be stopped from reading production secrets — you replace vault-wide access policies with scoped RBAC, lock the vault behind the firewall, and turn on purge protection so an attacker can't destroy the evidence.*

### Preconfig

Use case 1 complete, **Key Vault Administrator** or Owner on the vault, an inventory of every application that calls the vault, and a **non-production** vault to change first.

### Configure

=== "Azure portal"

    1. Open the key vault → **Settings → Access configuration** and select the **Azure role-based access control** permission model.
    2. Assign least-privilege data-plane roles (for example **Key Vault Secrets User** for read-only application access) at the **vault or individual secret** scope.
    3. Open **Settings → Properties** and confirm **soft delete** and **purge protection** are enabled with an appropriate retention period.
    4. Open **Settings → Networking**, restrict public access, and configure the firewall with your **trusted resources and virtual networks** — see [Configure Azure Key Vault firewalls and virtual networks](https://learn.microsoft.com/azure/key-vault/general/network-security).
    5. For production vaults, add a **private endpoint** so the vault is reachable only from your VNet.
    6. Open **Monitoring → Diagnostic settings** and send **AuditEvent** logs to your Log Analytics workspace — see [Key Vault logging](https://learn.microsoft.com/azure/key-vault/general/logging).

=== "Azure CLI"

    ```bash
    # Switch the vault to the Azure RBAC permission model.
    az keyvault update --name "$KV" --resource-group "$RG" \
        --enable-rbac-authorization true

    # Enable purge protection (irreversible once enabled).
    az keyvault update --name "$KV" --resource-group "$RG" \
        --enable-purge-protection true

    # Grant an application least-privilege read access at the vault scope.
    az role assignment create --assignee "<app-object-id>" \
        --role "Key Vault Secrets User" --scope "$KV_ID"

    # Close the vault to the internet, then allow trusted Azure services and your VNet.
    az keyvault update --name "$KV" --resource-group "$RG" \
        --default-action Deny --bypass AzureServices

    az keyvault network-rule add --name "$KV" --resource-group "$RG" \
        --subnet "<subnet-resource-id>"
    ```

=== "PowerShell"

    ```powershell
    # Switch the vault to the Azure RBAC permission model and enable purge protection.
    Update-AzKeyVault -ResourceGroupName $RG -VaultName $KV `
        -EnableRbacAuthorization $true

    Update-AzKeyVault -ResourceGroupName $RG -VaultName $KV `
        -EnablePurgeProtection

    # Least-privilege data-plane role for an application identity.
    New-AzRoleAssignment -ObjectId "<app-object-id>" `
        -RoleDefinitionName "Key Vault Secrets User" -Scope $KvId

    # Default-deny network access, allowing trusted Azure services.
    Update-AzKeyVaultNetworkRuleSet -VaultName $KV -ResourceGroupName $RG `
        -DefaultAction Deny -Bypass AzureServices
    ```

!!! warning "Sequence matters"
    Assign the RBAC roles **before** switching the permission model, and add the network rules **before** setting the default action to `Deny` — otherwise you will lock out the applications that depend on the vault. Do this on a non-production vault first.

### Validate

1. Confirm an application with only **Key Vault Secrets User** can read a secret but **cannot** set or delete one.
2. Confirm an identity with no role assignment is denied — and that the denial shows up in the **AuditEvent** diagnostic logs.
3. Confirm the vault cannot be reached from an untrusted network, and that trusted VNets and Azure services still work.
4. Confirm **purge protection** is on: `az keyvault show --name "$KV" --query "properties.enablePurgeProtection"`.
5. Query the Log Analytics workspace for Key Vault `AuditEvent` rows from the last hour and confirm the **caller IP, object ID, and operation** are captured.
6. Review the Key Vault hardening guidance in [Secure your Azure Key Vault](https://learn.microsoft.com/azure/key-vault/general/secure-key-vault) and close any remaining gaps.

!!! success "What 'good' looks like"
    Access is granted by **scoped RBAC roles**, the vault refuses traffic from anywhere but trusted networks, purge protection prevents destructive cleanup, and every operation is recorded in a workspace the SOC can query.

---

## Use case 4 — Respond and automate

*A `KV_TORAccess` alert fires against the production vault at 02:00 — you need the vault owner paged, the accessed secrets identified within minutes, and every one of them rotated before the shift ends.*

### Preconfig

Use cases 1–3 complete, **diagnostic logging** already enabled (you cannot retro-fit history), a documented **rotation** procedure per secret type, and permission to create automation resources.

### Configure

=== "Respond"

    Follow the documented four-step response — [Respond to Microsoft Defender for Key Vault](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-key-vault-usage):

    | Step | Action |
    |---|---|
    | **1. Identify the source** | Verify whether the traffic came from within your Azure tenant. If you can identify it, contact the user or application owner. If you can't, go to step 2. |
    | **2. Respond accordingly** | Unrecognised IP → enable and configure the **Key Vault firewall** with trusted resources and virtual networks. Unauthorised application or suspicious user → open the vault's access policy settings and **remove the security principal**, or restrict the operations it can perform. Source holds a **Microsoft Entra role** → contact your administrator and decide whether to reduce or revoke the permissions. |
    | **3. Measure the impact** | Open the vault's **Security** page, select the triggered alert, and review the **list of secrets that were accessed** and the timestamp. With diagnostic logs enabled, review previous operations for the same caller IP, user principal, or object ID. |
    | **4. Take action** | **Rotate** every secret, key, and certificate on that list immediately. Disable or delete affected secrets. If credentials were used by an application, ask its administrator to audit the environment for uses since compromise and mitigate the impact. |

=== "Automate"

    1. In **Defender for Cloud**, use **workflow automation** to trigger a Logic App when a Key Vault alert is created — page the vault owner, open a high-priority ticket, and attach the vault resource ID and the alert's Object ID / UPN.
    2. Keep automation **notification-first**. Automatic network lockdown of a production vault is a self-inflicted outage; make it a human decision with a one-click runbook behind it.
    3. Scope triggers by subscription and severity so a noisy lab vault can't page the on-call engineer.
    4. Attach your rotation runbook to the ticket template so step 4 starts immediately.

=== "Export to Sentinel"

    1. Open **Defender for Cloud → Environment settings**, select the subscription, and configure **[continuous export](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export)** of **security alerts** and **recommendations**.
    2. Send them to the **Log Analytics workspace** backing Microsoft Sentinel (or to **Event Hubs** for a third-party SIEM) — see [Stream alerts to a SIEM, SOAR, or IT Service Management solution](https://learn.microsoft.com/azure/defender-for-cloud/export-to-siem).
    3. Correlate the exported alerts with the vault's **AuditEvent** logs in the same workspace to build the full access story for the incident.
    4. Save the correlation as a Sentinel analytics rule so the next occurrence creates an incident automatically.

### Validate

1. Walk a **tabletop** of the four response steps against a lab alert and confirm each step has a named owner and a tool.
2. Confirm you can produce the **list of accessed secrets** and their timestamps from the alert plus the diagnostic logs.
3. Rotate one lab secret end-to-end and confirm the consuming application picks up the new value without downtime.
4. Trigger the workflow automation on a test alert and confirm the vault owner is paged with the resource ID.
5. Query the Sentinel workspace and confirm Key Vault alerts and `AuditEvent` rows are both present and joinable.

## Extensibility

- **Microsoft Sentinel / SIEM** — [continuous export](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export) and [stream to SIEM](https://learn.microsoft.com/azure/defender-for-cloud/export-to-siem) put Key Vault alerts next to identity and network telemetry. See the [Microsoft Sentinel lab](../../../sentinel/index.md).
- **Microsoft Defender XDR** — Defender for Cloud [integrates with Defender XDR](https://learn.microsoft.com/azure/defender-for-cloud/concept-integration-365) so a compromised identity and its Key Vault access appear in one incident.
- **Microsoft Entra ID** — the identity that triggered the alert is an Entra principal; Conditional Access and PIM reduce the chance it can be used at all. See the [Microsoft Entra lab](../../../entra/index.md).
- **Defender CSPM** — [attack path analysis](https://learn.microsoft.com/azure/defender-for-cloud/concept-attack-path) shows how an exposed workload reaches a vault holding production credentials. See the [Defender CSPM lab](../cspm.md).
- **Defender for Resource Manager** — control-plane detections catch toolkits that extract keys and secrets through ARM operations. See the [Defender for Resource Manager lab](resource-manager.md).
- **Azure Policy** — enforce purge protection, RBAC authorization, and diagnostic settings so new vaults start compliant; see [Azure Policy Regulatory Compliance controls for Azure Key Vault](https://learn.microsoft.com/azure/key-vault/security-controls-policy).

### Integration requirements

| Integration | Requirement |
|---|---|
| Defender for Key Vault alerts | Defender for Key Vault plan enabled on the subscription |
| Reviewing previous operations for a caller | Key Vault diagnostic logging enabled **before** the incident |
| Alerts on the vault's Security page | Plan enabled; no per-vault configuration needed |
| Defender XDR incident correlation | Defender for Cloud connected to Defender XDR |
| Sentinel streaming | Continuous export configured to a Log Analytics workspace |
| Suppression rules | Security Admin permissions in Defender for Cloud |

## Industry use cases

=== "Financial services"

    Vaults hold payment gateway credentials and signing keys, so the response bar is rotation, not acknowledgement. Enforce RBAC and private endpoints, keep `AuditEvent` logs in a regulated workspace, and treat every *access from a suspicious IP* alert as a credential-compromise investigation.

=== "Telecommunication"

    Provisioning and billing platforms call vaults at very high volume from automation identities. Establish the baseline before tuning, and use tightly scoped suppression rules for known batch windows rather than disabling volume detections.

=== "Public sector & SOE"

    Purge protection plus soft-delete retention gives you a defensible recovery position and prevents an attacker from destroying evidence. Retain exported alerts and vault audit logs for the full statutory period.

=== "Energy & resources"

    Vaults that back OT-adjacent gateways should be firewalled to a single subnet with a private endpoint. Pair the *unusual user-application pair* alerts with your change calendar — legitimate access spikes should correlate with planned maintenance.

=== "Manufacturing & conglomerates"

    Different business units run vaults with different maturity. Enable the plan on every subscription, standardise on the RBAC permission model, and route all alerts to one SOC so a compromise in one BU is visible to the group.

## Change management & rollout

Enabling the plan is non-disruptive — it observes access, it does not block it. The disruptive work is in **Use case 3**: switching from access policies to RBAC and turning on the firewall can break applications if the role assignments and network rules aren't in place first. Sequence that carefully and rehearse the response before you need it.

| Phase | What you do | Who's affected | Move on when… |
|---|---|---|---|
| **1. Pilot** | Enable the plan on one non-production subscription; turn on diagnostic logging; harden one lab vault (RBAC, purge protection, firewall). | Platform + security team | A week of baseline telemetry, and the lab vault hardened with no broken callers |
| **2. Expand** | Enable on business-unit subscriptions; triage the first real alerts with vault owners; create time-bounded suppression rules for confirmed benign patterns. | Vault owners, app teams | Alert volume is understood and every suppression has an owner and an expiry |
| **3. Tenant-wide** | Enable on every subscription with key vaults; enforce RBAC, purge protection, and diagnostic settings via Azure Policy; add private endpoints for production vaults. | All vault owners | Coverage workbook shows no uncovered subscriptions and policy compliance is green |
| **4. Operate** | Triage alerts against the four-step response, rehearse rotation quarterly, review suppression rules monthly, keep continuous export healthy. | Ongoing | — |

!!! tip "Least-disruption levers"
    - **Start in a safe mode:** enable the plan first (observation only), and stage the RBAC and firewall changes on a non-production vault before touching production.
    - **Communicate first:** tell application owners that they will be contacted to verify Key Vault access, and that verification is required even when the identity is familiar.
    - **Keep a rollback path:** the plan can be set back to the free tier per subscription (`az security pricing create -n KeyVaults --tier "free"`), and firewall rules can be reverted instantly — but note **purge protection cannot be turned off** once enabled.
    - **Log the change:** record the subscription, plan, permission-model change, and firewall scope in your change-management system.

## Summary & golden rules

- **Recognising the identity is not verification.** The plan exists to catch stolen credentials used by familiar principals — always contact the owner before you suppress.
- **Enable diagnostic logging before the incident.** Step 3 of the documented response depends on history you can only collect in advance.
- **The response ends with rotation.** Every secret, key, and certificate the suspicious caller touched must be rotated, not just reviewed.
- **Harden the vault so the alert is rare** — RBAC over access policies, firewall or private endpoint over public access, purge protection on.

## Sources

- [Overview of Microsoft Defender for Key Vault](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-key-vault-introduction)
- [Respond to Microsoft Defender for Key Vault](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-key-vault-usage)
- [Alerts for Azure Key Vault](https://learn.microsoft.com/azure/defender-for-cloud/alerts-azure-key-vault)
- [Configure Azure Key Vault firewalls and virtual networks](https://learn.microsoft.com/azure/key-vault/general/network-security)
- [Azure Key Vault logging](https://learn.microsoft.com/azure/key-vault/general/logging)
- [Secure your Azure Key Vault](https://learn.microsoft.com/azure/key-vault/general/secure-key-vault)
- [Azure Policy Regulatory Compliance controls for Azure Key Vault](https://learn.microsoft.com/azure/key-vault/security-controls-policy)
- [Enable enhanced security features](https://learn.microsoft.com/azure/defender-for-cloud/connect-azure-subscription)
- [Enable Defender for Cloud on your Azure subscription](https://learn.microsoft.com/azure/defender-for-cloud/get-started)
- [Defender for Cloud support matrices for Azure commercial/other clouds](https://learn.microsoft.com/azure/defender-for-cloud/support-matrix-defender-for-cloud)
- [Estimate costs with the Defender for Cloud cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator)
- [Suppress security alerts](https://learn.microsoft.com/azure/defender-for-cloud/alerts-suppression-rules)
- [Manage and respond to security alerts](https://learn.microsoft.com/azure/defender-for-cloud/manage-respond-alerts)
- [Continuous export](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export)
- [Stream alerts to a SIEM, SOAR, or IT Service Management solution](https://learn.microsoft.com/azure/defender-for-cloud/export-to-siem)
- [Defender for Cloud and Microsoft Defender XDR integration](https://learn.microsoft.com/azure/defender-for-cloud/concept-integration-365)
- [Azure workbooks in Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/custom-dashboards-azure-workbooks)
- [Set-AzSecurityPricing](https://learn.microsoft.com/powershell/module/az.security/set-azsecuritypricing)
