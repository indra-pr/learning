---
title: Cloud Infrastructure Entitlement Management (CIEM)
description: >-
  Microsoft Defender for Cloud CIEM — enable Permissions Management for Azure,
  AWS, and GCP in the Defender CSPM plan, investigate entitlements with cloud
  security explorer, attack paths, and the CIEM workbook, then right-size
  overprovisioned and inactive identities toward least privilege.
---

# Cloud Infrastructure Entitlement Management (CIEM)

*Find every human and workload identity that can reach your cloud resources, prove how much of that access is actually used, and cut the rest away — configured, validated, and rolled out, all on this page.*

## Lab details

| Level | Audience | Estimated time | What you'll build |
|---|---|---|---|
| 300 · Advanced | Cloud security architect / identity administrator | ~3–3.5 hrs (all 4 surfaces) | Multicloud entitlement visibility: Permissions Management enabled for Azure, AWS, and GCP, with CloudTrail and Cloud Logging ingestion, an investigation workflow using cloud security explorer, attack paths and the CIEM workbook, and a remediation loop driven by governance rules |

!!! info "Complexity: High · Est. time: ~3–3.5 hrs total (all 4 surfaces) · ~30 min for the first Azure subscription"
    Toggling Permissions Management on is a two-minute job. The time goes into the AWS and GCP deployments, waiting for recommendations to appear (**a few hours** after enablement), and — the genuinely hard part — negotiating with the owners of every identity you're about to take permissions away from.

!!! warning "CIEM is part of the paid Defender CSPM plan"
    CIEM capabilities are **native to Microsoft Defender for Cloud** and ship inside the **Defender CSPM** plan. You need the plan enabled on the Azure subscription, AWS account, or GCP project, plus the **Security Admin** role to turn Permissions Management on. When Permissions Management is off, the CIEM recommendations inside the Azure/AWS/GCP CSPM standards **aren't calculated at all**.

!!! note "Entra Permissions Management deprecation, and what changed in CIEM"
    The standalone **Microsoft Entra Permissions Management** product is being deprecated. **That deprecation does not affect the CIEM capabilities in Microsoft Defender for Cloud**, which remain available across Azure, AWS, and GCP.

    Two consequences of the updated CIEM logic you must know before you start:

    - The **Permissions Creep Index (PCI)** metric is **deprecated** and no longer appears in recommendations. It is replaced by activity-based logic.
    - **Inactive identity detection now evaluates unused role assignments** rather than sign-in activity, over a **90-day lookback window**. Identities created within the past 90 days are **not** evaluated as inactive.

## Why this matters

An attacker who phishes one developer account inherits everything that account can do — and in most clouds that is far more than the developer has ever used. Overprovisioned service principals and forgotten role assignments are what turn a single compromised workload into a subscription-wide incident. CIEM measures the gap between **granted** and **used** permissions, so least privilege becomes a number you can shrink rather than an aspiration in a policy document.

## Overview video

<div class="video-embed">
<iframe src="https://www.youtube-nocookie.com/embed/9qQiq3wTS2Y" title="Microsoft Mechanics: Manage your multi-cloud identity infrastructure with Microsoft Entra" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p class="video-caption"><strong>▶ Watch — Multicloud permissions: discover, right-size, monitor</strong><br>Microsoft Mechanics · 8:53 — The CIEM lifecycle across Azure, AWS, and GCP: measuring granted versus used permissions, right-sizing overprovisioned identities, and monitoring for anomalous entitlement use. The same capabilities now surface inside Defender for Cloud's Permissions Management experience.</p>

## Introduction

Microsoft Defender for Cloud includes native **cloud infrastructure entitlement management (CIEM)** capabilities within the **Defender Cloud Security Posture Management (CSPM)** plan, to help organizations discover, assess, and manage identity and access risks across multicloud environments. These capabilities secure infrastructure by enforcing the **principle of least privilege (PoLP)**, reducing attack surface, and preventing the misuse of **human and non-human identities** across Azure, AWS, and GCP.

Defender for Cloud continuously analyzes identity configurations and usage patterns to identify excessive, unused, or misconfigured permissions. It assesses users, service principals, groups, managed identities, and service accounts, and supports:

- **Microsoft Entra ID** users, groups, and service principals
- **AWS IAM** users, roles, and groups
- **Google Cloud IAM** users, groups, and service accounts

```mermaid
flowchart LR
    AZ["Microsoft Entra ID<br/>users · groups · service principals"] --> ANALYZE
    AWS["AWS IAM<br/>users · roles · groups<br/>+ CloudTrail"] --> ANALYZE
    GCP["Google Cloud IAM<br/>users · groups · service accounts<br/>+ Cloud Logging"] --> ANALYZE
    ANALYZE["Permissions analysis<br/>granted vs. actually used"] --> GRAPH[Cloud security graph]
    GRAPH --> REC["CIEM recommendations<br/>overprovisioned · inactive · weak auth"]
    GRAPH --> EX[Cloud security explorer]
    GRAPH --> AP["Attack path analysis<br/>lateral movement"]
    REC --> WB[CIEM workbook]
    REC --> GOV["Governance rules<br/>owner + due date"]
```

!!! tip "CIEM answers a different question than Entra ID Governance"
    Entra ID Governance manages *who should have access* (access reviews, entitlement packages, PIM). CIEM measures *what that access can actually do in the cloud control plane and how much of it is used*. They complement each other — use CIEM findings as the evidence that drives your access reviews.

## Core concepts

| Term | What it means |
|---|---|
| **Entitlement** | A permission granted to an identity over a cloud resource — an Azure role assignment, an AWS IAM policy attachment, a GCP IAM binding |
| **Effective permissions** | What an identity can actually do after inheritance, group membership, role assumption, and scope are resolved — not just what is directly assigned |
| **Overprovisioned identity** | An active identity holding privileges it hasn't used; the blast radius if the identity, key, or resource is compromised is far larger than the job requires |
| **Inactive identity** | An identity whose **role assignments are unused** over the **90-day lookback**; identities created in the past 90 days are excluded from evaluation |
| **Human identity** | A user account — Entra ID user, AWS IAM user, Google Cloud IAM user — usually interactive and MFA-capable |
| **Workload (non-human) identity** | A service principal, managed identity, AWS role assumed by a service, or GCP service account; has narrow, defined responsibilities, which makes overprovisioning both more common and more dangerous |
| **Least privilege (PoLP)** | A resource should only have access to exactly what it needs to function — the principle CIEM operationalizes |
| **Lateral movement path** | A chain where a compromised resource or identity with excessive rights allows an attacker to reach a further, more sensitive target |
| **Cloud security explorer** | Query interface over the cloud security graph — map every identity's entitlements with contextual information about the resources they can reach |
| **Attack path analysis** | Visualizes exploitable paths, including those that originate from overprivileged identities, so you can prioritize identity issues with real impact |
| **CIEM workbook** | A customizable Azure Workbook giving a visual report of cloud identity security posture — identity insights, unhealthy recommendations, and attack paths |
| **Permissions Creep Index (PCI)** | **Deprecated.** Replaced by activity-based CIEM logic; it no longer appears in recommendations |

## Prerequisites

=== "Licensing"

    - The **Defender CSPM** plan (paid) enabled on each Azure subscription, AWS account, or GCP project you want evaluated. CIEM is not available on Foundational CSPM.
    - Complete [use case 2 of the CSPM lab](cspm.md#use-case-2-enable-the-defender-cspm-plan-and-its-components) first if the plan isn't on yet.
    - A **30-day free trial** applies per subscription/account; see [free trial status](https://learn.microsoft.com/azure/defender-for-cloud/free-trial) and model spend with the [cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator).
    - **AWS CloudTrail ingestion** and **GCP Cloud Logging ingestion** are configured inside the Defender CSPM plan and are required for accurate evaluation of some identity types.

=== "Roles"

    - **Security Admin** — required to enable Permissions Management (CIEM).
    - When enabling CIEM as part of an **AWS or GCP connector**, the onboarding user also needs the **Security Admin** role and the `Application.ReadWrite.All` permission for the tenant.
    - **Owner** or **User Access Administrator** on the Azure scope — to actually remove or change role assignments during remediation.
    - **IAM administrative rights** in AWS and GCP to remediate there.
    - **Security Reader** / **Reader** — read-only review of CIEM recommendations, explorer results, and the workbook.
    - CIEM onboarding **no longer requires elevated high-risk permissions**.

=== "Scope & limits"

    - Recommendations appear **within a few hours** of enabling Permissions Management — not immediately.
    - **Inactivity is evaluated over a 90-day lookback of unused role assignments**, not sign-in activity. Identities created within the past 90 days aren't flagged as inactive, so a freshly created lab identity will never appear in the inactive recommendation.
    - **Azure** — inactive identity recommendations include evaluation of read-level permissions.
    - **AWS** — CIEM evaluates users and roles whose permissions can be reliably assessed. **SAML and SSO identities require CloudTrail log ingestion.** Serverless and compute identities are excluded from CIEM inactivity evaluation, which changes recommendation counts.
    - **GCP** — CIEM evaluation **requires Cloud Logging ingestion** to be enabled in the Defender CSPM plan.
    - Disabling Permissions Management stops the CIEM recommendations inside the Azure/AWS/GCP CSPM standards from being calculated.

=== "Before you start"

    - Inventory your **break-glass and emergency access accounts** and exclude them from any automated remediation — they are inactive by design.
    - Identify the owners of the **top 20 service principals and service accounts** in your environment; you will need them to agree to permission cuts.
    - Decide the **remediation pattern** in advance: replace broad built-in roles with scoped custom roles, or narrow the assignment scope, or remove the assignment entirely.
    - Have an **AWS account** (with CloudTrail configured) and a **GCP project** (with Cloud Logging) available if you plan to do use case 2.
    - Agree a **rollback plan** — removing a role assignment can break an automated pipeline within minutes.

## What you'll accomplish

By the end of this lab you will:

- [x] Enable **Permissions Management (CIEM)** for an Azure subscription inside the Defender CSPM plan
- [x] Enable CIEM for **AWS** (CloudFormation deployment plus CloudTrail ingestion) and for **GCP** (Cloud Logging ingestion)
- [x] Investigate entitlements with the **cloud security explorer**, **attack path analysis**, and the **CIEM workbook**
- [x] Right-size **overprovisioned identities** and revoke **inactive identities**
- [x] Enforce **MFA and strong authentication** on IAM users and limit administrative privileges
- [x] Operationalize the loop with **governance rules**, owners, and remediation SLAs

## Use cases covered

Each use case is one way to implement CIEM, walked through as **preconfig → configure → validate**:

| # | Surface | What you configure | Time |
|---|---|---|---|
| 1 | **Azure entitlements** | Permissions Management (CIEM) in the Defender CSPM plan for a subscription | ~30 min |
| 2 | **AWS & GCP entitlements** | CloudFormation deployment + CloudTrail ingestion; GCP script + Cloud Logging ingestion | ~60 min |
| 3 | **Investigation** | Cloud security explorer, attack path analysis, CIEM workbook | ~45 min |
| 4 | **Remediation & operations** | Right-size, revoke, enforce strong auth, governance rules | ~45 min |

## Generate lab data

"Lab data" for CIEM is a set of **deliberately overprivileged identities** so the overprovisioned-identity recommendation has something to find. The script below creates a service principal with subscription-scoped **Contributor** and a user-assigned managed identity with **Owner** on a resource group.

!!! danger "Isolated lab subscription only"
    These identities hold **excessive privilege by design**. Create them only in a throwaway subscription that contains no production data, protect the generated client secret like a real credential, and delete both identities at the end of the lab using the cleanup commands below.

!!! warning "You cannot demo 'inactive identity' with a new identity"
    Inactivity uses a **90-day lookback of unused role assignments**, and identities created in the past 90 days are excluded. Newly created lab identities will surface under **overprovisioned identities**, not under **inactive identities**. To validate the inactive recommendation, look at an identity that has existed in your tenant for more than 90 days.

=== "Azure CLI"

    ```bash
    az account set --subscription "<LAB_SUBSCRIPTION_ID>"
    SUB=$(az account show --query id -o tsv)
    RG="rg-ciem-lab"
    LOCATION="southeastasia"

    az group create --name $RG --location $LOCATION

    # 1. Service principal with far more than it needs: Contributor at subscription scope.
    az ad sp create-for-rbac \
      --name "sp-ciem-lab-overprovisioned" \
      --role Contributor \
      --scopes "/subscriptions/$SUB"

    # 2. User-assigned managed identity with Owner on the lab resource group.
    az identity create --name "id-ciem-lab" --resource-group $RG --location $LOCATION
    MI_PRINCIPAL=$(az identity show --name "id-ciem-lab" --resource-group $RG --query principalId -o tsv)

    az role assignment create \
      --assignee-object-id $MI_PRINCIPAL \
      --assignee-principal-type ServicePrincipal \
      --role Owner \
      --scope "/subscriptions/$SUB/resourceGroups/$RG"

    echo "Lab identities created. CIEM recommendations appear within a few hours."
    ```

=== "PowerShell"

    ```powershell
    Connect-AzAccount
    Set-AzContext -Subscription "<LAB_SUBSCRIPTION_ID>"

    $sub      = (Get-AzContext).Subscription.Id
    $rg       = "rg-ciem-lab"
    $location = "southeastasia"

    New-AzResourceGroup -Name $rg -Location $location

    # 1. Service principal with subscription-scoped Contributor.
    $sp = New-AzADServicePrincipal -DisplayName "sp-ciem-lab-overprovisioned"
    New-AzRoleAssignment -ObjectId $sp.Id -RoleDefinitionName "Contributor" `
        -Scope "/subscriptions/$sub"

    # 2. User-assigned managed identity with Owner on the lab resource group.
    $mi = New-AzUserAssignedIdentity -ResourceGroupName $rg -Name "id-ciem-lab" -Location $location
    New-AzRoleAssignment -ObjectId $mi.PrincipalId -RoleDefinitionName "Owner" `
        -Scope "/subscriptions/$sub/resourceGroups/$rg"

    Write-Host "Lab identities created. CIEM recommendations appear within a few hours." -ForegroundColor Green
    ```

Clean up when you finish the lab:

```bash
az ad sp delete --id "$(az ad sp list --display-name 'sp-ciem-lab-overprovisioned' --query '[0].id' -o tsv)"
az group delete --name rg-ciem-lab --yes --no-wait
```

## Recommended entitlement policy setup

!!! tip "Measure first, cut second, automate third"
    Never let a script remove role assignments in week one. Run CIEM in observation mode for a full evaluation window, publish the findings to identity owners, then remediate the identities you have consensus on — and only then wire governance rules with enforced SLAs.

| Setting | Recommended start |
|---|---|
| Permissions Management | **On** for every subscription/account with the Defender CSPM plan |
| AWS CloudTrail ingestion | **On** — required for SAML/SSO identities and improves accuracy for all AWS findings |
| GCP Cloud Logging ingestion | **On** — required for GCP CIEM evaluation at all |
| First remediation targets | **Workload identities** (service principals, service accounts) — no human is blocked when you cut them |
| Break-glass accounts | **Excluded** from remediation and documented as intentional exceptions (use exemptions) |
| Human identity handling | Right-size through **Entra ID Governance access reviews**, using CIEM findings as evidence |
| Standing administrative access | Replace with **just-in-time elevation**; limit permanent admins to a small named set |
| Strong authentication | Enforce **MFA** and strong password policy for all IAM users |
| Governance rules | Owner + due date on the CIEM recommendation categories, grace period during the pilot |
| Cadence | Re-review entitlements at least **quarterly**; the 90-day lookback aligns naturally with a quarterly rhythm |

## Use case 1 — Enable Permissions Management (CIEM) for Azure

*Turn on Permissions Management for the lab subscription so the **Azure CSPM** standard starts calculating its CIEM recommendations, and the overprivileged service principal you just created shows up as an **overprovisioned identity**.*

### Preconfig

The **Defender CSPM** plan enabled on the subscription, the **Security Admin** role, and the identities from [Generate lab data](#generate-lab-data). Note that when you enable Defender CSPM on an Azure subscription, the **Azure CSPM** regulatory compliance standard is assigned automatically — that standard is where the CIEM recommendations live.

### Configure

=== "Azure portal"

    1. Sign in to the [Azure portal](https://portal.azure.com) and search for **Microsoft Defender for Cloud**.
    2. Go to **Environment settings**.
    3. Select the relevant **subscription**.
    4. Locate the **Defender CSPM** plan row and select **Settings**.
    5. Toggle **Permissions Management (CIEM)** to **On**.
    6. Select **Continue**.
    7. Select **Save**.

    The applicable CIEM recommendations appear on the subscription **within a few hours**.

=== "Verify the plan state"

    ```powershell
    # Confirm the Defender CSPM plan is on before expecting any CIEM output.
    Get-AzSecurityPricing -Name "CloudPosture" | Format-List Name, PricingTier, Extensions
    ```

The two Azure CIEM recommendations you should expect:

| Recommendation | What it flags |
|---|---|
| **Azure overprovisioned identities should have only the necessary permissions** | An active identity holding privileges it hasn't used — the gap between granted and used permissions |
| **Permissions of inactive identities in your Azure subscription should be revoked** | Identities whose role assignments went unused across the 90-day lookback (read-level permissions are included in the evaluation) |

### Validate

1. **Environment settings → subscription → Defender CSPM → Settings** shows **Permissions Management (CIEM): On**.
2. After a few hours, **Recommendations** contains **Azure overprovisioned identities should have only the necessary permissions**, and the affected-resources list includes `sp-ciem-lab-overprovisioned` and/or `id-ciem-lab`.
3. **Regulatory compliance** → **Azure CSPM** standard shows the CIEM controls being assessed rather than "not applicable".
4. Open the recommendation and confirm it shows the identity, the scope of its assignment, and the remediation guidance.

!!! success "What 'good' looks like"
    The overprovisioned-identity recommendation is populated with real identities from your subscription, each showing granted-versus-used permissions — the evidence you need to start the conversation with their owners.

---

## Use case 2 — Enable CIEM for AWS and GCP

*Your identity risk doesn't stop at the Azure boundary. Deploy the **CloudFormation** template for AWS and the **`gcloud`** script for GCP, and turn on the log ingestion each cloud needs so CIEM evaluates what identities really did — not just what they were granted.*

### Preconfig

An existing **AWS connector** and **GCP connector** in Defender for Cloud with the **Defender CSPM** plan enabled (see [CSPM use case 6](cspm.md#use-case-6-multicloud-posture-devops-security-and-ai-spm)). You need **Security Admin** plus `Application.ReadWrite.All` for the tenant, administrative rights in AWS to run CloudFormation, and administrative rights in GCP to run the deployment script. Confirm CloudTrail is already collecting management events in AWS.

### Configure

=== "AWS"

    1. Sign in to the [Azure portal](https://portal.azure.com) → **Microsoft Defender for Cloud** → **Environment settings**.
    2. Select the relevant **AWS account**.
    3. Locate the **Defender CSPM** plan and select **Settings**.
    4. Enable **Permissions Management (CIEM)**.
    5. Enable **AWS CloudTrail log ingestion** to get more accurate CIEM recommendations and insights. This is **required** for SAML and SSO identities to be evaluated, and it is supported for single AWS accounts and for AWS Organizations using centralized logging.
    6. Select **Configure access**.
    7. Select a **deployment method** (CloudFormation Stack or Terraform).
    8. Run the **CloudFormation deployment script** in your AWS environment following the on-screen instructions.
    9. Tick **CloudFormation template has been updated on AWS environment (Stack)**.
    10. Select **Review and generate** → **Update**.

    The **AWS CSPM** standard is assigned automatically when Defender CSPM is enabled on the account, and it is where the AWS CIEM recommendations are calculated.

=== "GCP"

    1. **Environment settings** → select the relevant **GCP project**.
    2. Locate the **Defender CSPM** plan and select **Settings**.
    3. Toggle **Permissions Management (CIEM)** to **On**.
    4. Enable **GCP Cloud Logging ingestion** — **CIEM evaluation for GCP requires it**; without it your GCP identities aren't evaluated for permission risks.
    5. Select **Save**.
    6. Select **Next: Configure access**.
    7. Select the **permissions type** (Default access or Least privilege access).
    8. Select a **deployment method** (Cloud Shell or Terraform).
    9. Run the deployment script in your GCP environment following the on-screen instructions.
    10. Tick **I ran the deployment template for the changes to take effect**.
    11. Select **Review and generate** → complete the update.

    The **GCP CSPM** standard is assigned automatically and provides the GCP CIEM recommendations.

Recommendations to expect once evaluation completes:

| Cloud | Recommendation |
|---|---|
| AWS | AWS overprovisioned identities should have only the necessary permissions |
| AWS | Permissions of inactive identities in your AWS account should be revoked |
| GCP | GCP overprovisioned identities should have only the necessary permissions |
| GCP | Permissions of inactive identities in your GCP project should be revoked |

!!! warning "Coverage caveats you must communicate"
    - **AWS** — serverless and compute identities are **excluded** from CIEM inactivity evaluation, so recommendation counts will not equal your total identity count.
    - **AWS** — SAML/SSO identities are only evaluated when **CloudTrail ingestion** is on.
    - **GCP** — with **Cloud Logging ingestion** off, there is no GCP CIEM evaluation at all; an empty result is not a clean result.

### Validate

1. **Environment settings** shows **Permissions Management (CIEM): On** for both the AWS account and the GCP project, with the log-ingestion toggles enabled.
2. In AWS, the CloudFormation stack shows **CREATE_COMPLETE** / **UPDATE_COMPLETE**; in GCP, the script completed and the required APIs are enabled.
3. **Regulatory compliance** shows the **AWS CSPM** and **GCP CSPM** standards with CIEM controls assessed.
4. **Recommendations**, filtered by environment, lists AWS and GCP overprovisioned/inactive identity findings.
5. Cloud security explorer returns AWS IAM roles and GCP service accounts when you query identities with access to a resource.

!!! success "What 'good' looks like"
    One recommendation list covering Entra ID service principals, AWS IAM roles, and GCP service accounts — all evaluated on **observed usage**, not just on what the IAM policy says.

---

## Use case 3 — Investigate entitlements

*A recommendation says an identity is overprovisioned. Before you cut anything you need to answer: what can it actually reach, does anything sensitive sit at the end of that reach, and is it part of a path an attacker could walk? Use the **cloud security explorer**, **attack path analysis**, and the **CIEM workbook**.*

### Preconfig

Use cases 1 and 2 complete, with recommendations populated. Roles for viewing: **Security Reader**, **Security Admin**, **Reader**, **Contributor**, or **Owner**. If you enabled **sensitive data discovery** in the CSPM lab, your queries can also filter on resources that contain sensitive data — which is what turns "overprivileged" into "urgent".

### Configure

=== "Cloud security explorer"

    1. **Microsoft Defender for Cloud** → **Cloud security explorer**.
    2. Query all identities in your environment that have access to resources, to get a complete mapping of cloud entitlements with contextual information about the resources they can reach.
    3. Useful investigation queries:
        - Identities that **can access** a storage resource **containing sensitive data**.
        - Identities that **can access** compute resources that are **exposed to the internet**.
        - **Service principals / service accounts** with permissions at **subscription or project scope**.
        - Identities with **administrative** roles across more than one scope.
    4. Select a result to see **who has access, what level of access, and how that access could be exploited**.
    5. Save the queries you'll re-run each quarter.

=== "Attack path analysis"

    1. **Microsoft Defender for Cloud** → **Attack path analysis**.
    2. Look for paths where an identity is a **hop**, not the destination — for example an internet-exposed VM whose attached managed identity can reach a database with sensitive data.
    3. Open the path to see the visual chain and which node contributes the identity risk.
    4. Note the **recommendations that break the path** — often removing a single role assignment is enough.
    5. Paths are ordered by **risk level** from the context-aware prioritization engine; work top-down.

=== "CIEM workbook"

    1. **Microsoft Defender for Cloud** → **Workbooks**.
    2. Open the **CIEM workbook** — a customizable visual report of your cloud identity security posture.
    3. Review the three things it is built to show: **identity insights**, **unhealthy recommendations**, and **attack paths** involving identities.
    4. Scope the workbook to a subscription, an AWS account, or a GCP project to produce a per-owner view.
    5. Save a copy of the workbook and pin the key tiles to a dashboard for the monthly identity-risk review.

### Validate

1. A cloud security explorer query returns your lab service principal and shows the resources it can reach.
2. You can articulate, for one flagged identity: what it was granted, what it actually used, and what it can reach.
3. **Attack path analysis** shows at least one path where an identity contributes to the risk (use the internet-exposed VM from the CSPM lab if you built it).
4. The **CIEM workbook** renders with your environment's data and shows the unhealthy CIEM recommendations and the identities behind them.
5. You have an exported shortlist of identities to remediate in use case 4, with an owner name against each.

!!! success "What 'good' looks like"
    Every identity you plan to touch has a one-line justification — "granted Contributor at subscription scope, used only 4 read actions in 90 days, can reach a storage account with customer data" — that its owner can't reasonably argue with.

---

## Use case 4 — Remediate and operationalize

*Turn the findings into permanent change: right-size the overprovisioned identities, revoke the inactive ones, enforce strong authentication on IAM users, and put a **governance rule** behind the whole thing so the next batch of findings has an owner and a due date without anybody chasing.*

### Preconfig

The shortlist from use case 3, plus **Owner** or **User Access Administrator** on the Azure scope and IAM administrative rights in AWS/GCP. Confirm your **rollback plan** and a **change window** — removing a role assignment can break an automated pipeline within minutes. Identify break-glass accounts now so you don't revoke them.

### Configure

=== "Right-size overprovisioned identities"

    1. Open **Azure overprovisioned identities should have only the necessary permissions** (or the AWS/GCP equivalent).
    2. For each affected identity, compare **granted** to **used** permissions and pick the smallest change that keeps it working:
        - **Narrow the scope** — move a subscription-scoped assignment down to a resource group or a single resource.
        - **Narrow the role** — replace a broad built-in role (Contributor, Owner) with a purpose-built **custom role** containing only the actions actually used.
        - **Remove the assignment** if nothing was used at all.
    3. Apply the change to **workload identities first** — no human is blocked when a service principal loses unused rights.
    4. Notify the identity owner **before** the change and give them a rollback contact.

    ```powershell
    # Review the current assignments for the lab service principal before changing anything.
    $sp = Get-AzADServicePrincipal -DisplayName "sp-ciem-lab-overprovisioned"
    Get-AzRoleAssignment -ObjectId $sp.Id | Format-Table RoleDefinitionName, Scope

    # Right-size: remove the subscription-scoped Contributor assignment.
    Remove-AzRoleAssignment -ObjectId $sp.Id -RoleDefinitionName "Contributor" `
        -Scope "/subscriptions/$((Get-AzContext).Subscription.Id)"
    ```

=== "Revoke inactive identities"

    1. Open **Permissions of inactive identities in your … should be revoked**.
    2. Remember the logic: **unused role assignments over a 90-day lookback**, excluding identities created in the past 90 days. Azure evaluation includes read-level permissions.
    3. Triage each identity into one of three buckets:
        - **Decommission** — the identity itself is obsolete; delete it.
        - **Revoke assignments** — keep the identity, remove the unused role assignments.
        - **Exempt** — genuinely intentional (break-glass, disaster-recovery automation); record a Defender for Cloud **exemption** with justification and an expiry date.
    4. Also act on the related identity-risk guidance: **remove inactive, guest, or blocked accounts with access**, and **limit administrative privileges to a defined set of users**.

=== "Enforce strong authentication"

    1. Act on the recommendations to **enforce MFA and strong password policies for IAM users** in AWS and GCP.
    2. For **Microsoft Entra ID**, enforce phishing-resistant MFA through Conditional Access, and require it for anyone holding privileged roles. See the [Entra module](../../entra/index.md).
    3. Replace standing administrative access with **just-in-time elevation** so the privileged role isn't held permanently.
    4. Re-check the CIEM recommendations after the next evaluation cycle — the identities you hardened should drop out of the unhealthy list.

=== "Operationalize with governance rules"

    1. **Environment settings** → select the scope → **Governance rules** → **Create governance rule**.
    2. Scope it to the **CIEM recommendation categories** (overprovisioned identities, inactive identities) so current and future individual recommendations of that type are covered.
    3. Assign the **owner** — either a named identity/platform team, or **by resource tag** so ownership follows the estate.
    4. Set the **remediation timeframe** (an SLA in days) and use a **grace period** during the pilot so nothing goes overdue while owners learn the process.
    5. Enable **owner notification** and the **weekly digest**.
    6. Add **workflow automation** or **continuous export** so each new CIEM finding raises a ticket and lands in the SIEM — see [CSPM use case 5](cspm.md#use-case-5-governance-rules-and-workflow-automation).

### Validate

1. Re-run your cloud security explorer query — the right-sized identity no longer returns the resources you removed access to.
2. After the next evaluation cycle, the identity disappears from **overprovisioned identities**, or its finding severity drops.
3. Any **attack path** that depended on that identity is gone or has dropped in risk level.
4. The application or pipeline using the identity **still works** — check its logs for authorization failures in the hours after the change.
5. The CIEM recommendations show an assigned **owner** and **due date**, and the **governance report** shows the CIEM categories with on-time/overdue counts.
6. Exempted identities appear as **Exempted** with a justification and an expiry, not silently missing.

!!! success "What 'good' looks like"
    The count of overprovisioned and inactive identities trends down quarter over quarter, every remaining one has either an owner working it or a time-boxed exemption, and nothing broke in production when you cut the permissions.

## Extensibility

- **Microsoft Entra ID and Entra ID Governance** — use CIEM findings as the evidence that drives **access reviews**, entitlement management, and **just-in-time elevation** for privileged roles. See the [Entra module](../../entra/index.md).
- **Defender for Cloud CSPM** — CIEM shares the cloud security graph with attack paths, cloud security explorer, governance rules, and continuous export. See the [CSPM lab](cspm.md).
- **Defender for Cloud CWPP** — an overprivileged identity attached to a workload is far more dangerous when that workload is unprotected at runtime. See the [CWPP labs](cwpp/index.md).
- **Microsoft Purview DSPM** — CIEM tells you *who can reach* the data; Purview tells you *how sensitive it is*. Pair them to prioritize the identities that can reach regulated data. See [Purview DSPM](../../purview/data-security/dspm.md).
- **Microsoft Sentinel / SIEM** — continuously export CIEM recommendations and attack paths for correlation with sign-in and control-plane telemetry. See the [Sentinel module](../../sentinel/index.md).
- **Azure Workbooks** — clone and customize the **CIEM workbook** to produce a per-business-unit identity-risk report.
- **ServiceNow / Logic Apps** — raise a ticket per identity owner automatically as new CIEM findings appear.

### Integration requirements

| Integration | Requirement |
|---|---|
| CIEM for Azure | **Defender CSPM** plan on the subscription + **Security Admin**; Azure CSPM standard assigned |
| CIEM for AWS | Defender CSPM on the AWS connector + **CloudFormation** deployment; **CloudTrail ingestion** for SAML/SSO identities and improved accuracy |
| CIEM for GCP | Defender CSPM on the GCP connector + deployment script; **Cloud Logging ingestion** is **required** for evaluation |
| Connector onboarding with CIEM | **Security Admin** role + `Application.ReadWrite.All` for the tenant |
| Attack path analysis | Defender CSPM with **agentless scanning** enabled by a **Subscription Owner** |
| Sensitive-data context in queries | **Sensitive data discovery** enabled in the Defender CSPM plan |
| CIEM workbook | Access to Defender for Cloud **Workbooks**; reader access to the scoped environments |
| Governance rules & export | Defender CSPM; **Security Admin** on the scope; Log Analytics workspace or Event Hubs for export |
| Remediation | **Owner** / **User Access Administrator** in Azure; IAM administrative rights in AWS and GCP |

## Industry use cases

=== "Financial services"

    Evidence least privilege for auditors: quarterly CIEM reports showing granted-versus-used permissions for every identity that can reach cardholder or core-banking data, with each exception recorded as an exemption carrying a justification and expiry. Prioritize identities that appear in **attack paths** ending at regulated data stores.

=== "Telecommunication"

    Control a sprawling estate of automation identities: focus first on **service principals and service accounts** used by provisioning and billing pipelines, which typically hold subscription-wide rights they never use, and use tag-based governance so findings route to the owning product team automatically.

=== "Public sector & SOE"

    Meet segregation-of-duties and least-privilege obligations under frameworks like ISO 27001 and NIST: use CIEM to prove that administrative privilege is limited to a defined set of users, that inactive accounts have had permissions revoked, and that MFA is enforced on all IAM users.

=== "Energy & resources"

    Reduce blast radius around IT systems adjacent to operational technology: cut standing access from engineering and vendor identities, replace permanent admin roles with just-in-time elevation, and treat any identity that can reach historian or SCADA-adjacent infrastructure as a top-priority remediation.

=== "Manufacturing & conglomerates"

    Normalize entitlement hygiene across many subsidiaries and clouds: run one CIEM policy across Azure, AWS, and GCP, then use a per-business-unit CIEM workbook so each subsidiary sees only its identities while group security tracks the consolidated trend.

## Change management & rollout

Entitlement remediation is the highest-risk posture work you can do — removing permissions breaks things, sometimes silently and sometimes at 3 a.m. Sequence it so you build evidence and trust before you cut anything.

| Phase | What you do | Who's affected | Move on when… |
|---|---|---|---|
| **1. Pilot** | Enable Permissions Management on **one non-production subscription**. Let a full evaluation window pass. Review findings with the identity owners — change nothing yet. | Platform/identity team | Owners agree the findings are accurate and understand granted-versus-used |
| **2. Expand** | Enable across production subscriptions plus AWS and GCP with log ingestion. Remediate **workload identities only**, in a change window, with rollback ready. | App and automation owners | A remediation round completes with no production incidents |
| **3. Tenant-wide** | Extend to **human identities** via Entra ID Governance access reviews, enforce MFA/strong auth on IAM users, and replace standing admin access with just-in-time elevation. | All privileged users | Overprovisioned/inactive counts are falling and exemptions are documented |
| **4. Operate** | Governance rules with enforced SLAs, quarterly entitlement review aligned to the 90-day lookback, exemptions re-validated before expiry, workbook reviewed monthly. | Ongoing | — |

!!! tip "Least-disruption levers"
    - **Start in a safe mode:** enable CIEM and observe for a full evaluation window before removing a single permission — visibility is non-destructive.
    - **Communicate first:** send each identity owner their granted-versus-used evidence and a change date; never let the first signal be a failed pipeline.
    - **Keep a rollback path:** record the exact role definition and scope before you remove an assignment so it can be restored in one command, and remediate inside a change window.
    - **Log the change:** capture every revocation, right-sizing, and exemption (with justification and expiry) in your change-management system.

## Summary & golden rules

- **Granted is not used.** CIEM's whole value is the gap between them — right-size against observed activity, not against what someone once asked for.
- **Start with workload identities.** Service principals and service accounts hold the most excess privilege and cost nothing in human disruption when you trim them.
- **Understand the evaluation logic before you argue with the findings.** Inactivity means **unused role assignments over 90 days**, identities under 90 days old are excluded, PCI is deprecated, and GCP produces nothing without Cloud Logging ingestion.
- **Least privilege is a cadence, not a project.** Quarterly review, named owners, enforced SLAs, and time-boxed exemptions — otherwise entitlements creep straight back.

## Sources

- [Cloud infrastructure entitlement management (CIEM)](https://learn.microsoft.com/azure/defender-for-cloud/permissions-management)
- [Enable cloud infrastructure entitlement management (CIEM)](https://learn.microsoft.com/azure/defender-for-cloud/enable-permissions-management)
- [Integrate AWS CloudTrail logs with Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/integrate-cloud-trail)
- [GCP Cloud Logging ingestion](https://learn.microsoft.com/azure/defender-for-cloud/logging-ingestion)
- [Identity and access security recommendations](https://learn.microsoft.com/azure/defender-for-cloud/recommendations-reference-identity-access)
- [What is Cloud Security Posture Management (CSPM)?](https://learn.microsoft.com/azure/defender-for-cloud/concept-cloud-security-posture-management)
- [Protect your resources with Defender CSPM](https://learn.microsoft.com/azure/defender-for-cloud/tutorial-enable-cspm-plan)
- [Security explorer and attack paths](https://learn.microsoft.com/azure/defender-for-cloud/concept-attack-path)
- [Identify and remediate attack paths](https://learn.microsoft.com/azure/defender-for-cloud/how-to-manage-attack-path)
- [Build queries with cloud security explorer](https://learn.microsoft.com/azure/defender-for-cloud/how-to-manage-cloud-security-explorer)
- [Azure Workbooks in Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/custom-dashboards-azure-workbooks)
- [Governance rules](https://learn.microsoft.com/azure/defender-for-cloud/governance-rules)
- [Exempt a resource from recommendations](https://learn.microsoft.com/azure/defender-for-cloud/exempt-resource)
- [Regulatory compliance standards in Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/concept-regulatory-compliance-standards)
- [Connect your AWS account](https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-aws)
- [Connect your GCP project](https://learn.microsoft.com/azure/defender-for-cloud/quickstart-onboard-gcp)
- [What's new in Defender for Cloud — updated CIEM recommendation logic](https://learn.microsoft.com/azure/defender-for-cloud/release-notes)
- [Defender for Cloud what's new archive](https://learn.microsoft.com/azure/defender-for-cloud/release-notes-archive)
- [The future of CIEM in Microsoft Defender for Cloud](https://aka.ms/mdc-ciem)
