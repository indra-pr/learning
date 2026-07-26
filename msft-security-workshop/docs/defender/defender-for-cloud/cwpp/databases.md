---
title: Defender for Databases
description: >-
  Microsoft Defender for Databases — threat protection and vulnerability
  assessment for Azure SQL Database, SQL servers on machines, open-source
  relational databases, and Azure Cosmos DB in Microsoft Defender for Cloud.
---

# Microsoft Defender for Databases

*Protect your whole database estate — Azure SQL, SQL Server on machines, PostgreSQL and MySQL, and Azure Cosmos DB — enabled, scanned, baselined, and wired into response, all on this page.*

## Lab details

| Level | Audience | Estimated time | What you'll build |
|---|---|---|---|
| 200 · Intermediate | Cloud security engineer / Database administrator | ~2.5–3 hrs (all 5 surfaces) | A complete Defender for Databases deployment: all four database plans enabled at the right scope, SQL servers on machines auto-discovered and registered, SQL vulnerability assessment with approved baselines, Cosmos DB threat protection, and an alert triage and export pipeline |

!!! info "Complexity: Medium · Est. time: ~2.5–3 hrs total (all 5 surfaces) · ~30 min for the first protected subscription"
    Enabling the Databases plan takes minutes. The time goes into **waiting for SQL Server instances on machines to be discovered and registered**, running the first vulnerability assessment scans, and approving baselines so the findings stop being noise.

!!! warning "Plan-specific licensing and consumption billing"
    Defender for Databases is not a user licence — it is **four separately priced plans** billed on the resources they protect. **Defender for SQL servers on machines is billed per server, not per database.** Defender for Azure SQL Databases, Defender for Open-Source Relational Databases, and Defender for Azure Cosmos DB are each billed against their own resource unit. Turning the **Databases** toggle on activates all four; use **Select types** if you only want some. Confirm current pricing on the [Defender for Cloud pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/) and estimate with the [cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator).

## Why this matters

Databases are the objective, not the route. By the time an attacker reaches one, the interesting telemetry is no longer on the endpoint — it is in the query patterns: an injection probe against a public API, a login from an unfamiliar principal, a single query that extracts more rows than the application has ever asked for. Defender for Databases puts detection on the **engine itself**, and pairs it with vulnerability assessment so the misconfiguration that made the attack possible — an over-permissioned login, a missing audit setting — is visible before it is used.

## Overview video

<div class="video-embed">
<iframe src="https://www.youtube-nocookie.com/embed/n58eHSLoU9w" title="Microsoft Mechanics: Hacker hunting and built-in protections with Microsoft Azure" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p class="video-caption"><strong>▶ Watch — Hacker hunting and built-in protections in Azure</strong><br>Microsoft Mechanics · 16:45 — Includes a demonstration of SQL threat detection catching an injection probe and an anomalous query pattern, plus the investigation flow you follow when a database alert fires in this lab.</p>

## Introduction

**Defender for Databases** in Microsoft Defender for Cloud provides attack detection and threat response for the most popular database types in Azure, plus SQL Server wherever it runs. It comprises four offerings:

1. **Microsoft Defender for Azure SQL Databases** — threat protection for Azure SQL Database and Azure SQL Managed Instance.
2. **Microsoft Defender for SQL Servers on Machines** — protection for SQL Server on virtual machines and physical servers, in Azure, AWS, GCP, and on-premises.
3. **Microsoft Defender for Open-Source Relational Databases** — continuous monitoring and threat detection for open-source relational databases such as PostgreSQL and MySQL.
4. **Microsoft Defender for Azure Cosmos DB** — threat protection and real-time alerts for Azure Cosmos DB.

```mermaid
flowchart LR
    SUB["Databases plan ON<br/>Environment settings"] --> P1["Defender for<br/>Azure SQL Databases"]
    SUB --> P2["Defender for SQL<br/>servers on machines"]
    SUB --> P3["Defender for open-source<br/>relational databases"]
    SUB --> P4["Defender for<br/>Azure Cosmos DB"]
    P1 --> ATP["Advanced threat protection<br/>injection · brute force · anomalous access"]
    P2 --> ATP
    P3 --> ATP
    P4 --> ATP
    P1 --> VA["SQL vulnerability assessment<br/>findings + baselines"]
    P2 --> VA
    ATP --> AL[Security alerts]
    VA --> REC[Recommendations]
    AL --> WFA["Workflow automation<br/>Logic Apps"]
    AL --> SIEM["Continuous export<br/>Microsoft Sentinel / SIEM"]
```

## Core concepts

| Term | What it means |
|---|---|
| **Databases plan** | The single Environment settings toggle that activates all four database offerings; **Select types** lets you enable them individually |
| **Advanced threat protection** | The detection engine behind all four plans — SQL injection, brute force, unusual access patterns, exfiltration, and compromised-identity indicators |
| **SQL vulnerability assessment (VA)** | A lightweight, read-only scan that discovers, tracks, and helps remediate database misconfigurations and vulnerabilities |
| **Express configuration** | The default VA experience for new supported Azure SQL databases — no storage account required, baselines take effect immediately |
| **Classic configuration** | The legacy VA experience that stores scan results in your own storage account; baselines take effect on the next scan |
| **Baseline** | Your approved state for a VA rule; findings that match the baseline stop being reported as failures |
| **Automatic SQL Server discovery and registration** | The mechanism that finds SQL Server instances on connected machines and registers them so the plan can protect them |
| **Azure Arc-enabled servers** | How on-premises and other-cloud machines running SQL Server are projected into Azure so the plan can reach them |
| **Workflow automation** | Defender for Cloud's trigger-to-Logic-App pipeline for alerts and recommendations |
| **Continuous export** | Streaming alerts and recommendations to Log Analytics or Event Hubs, and on to Microsoft Sentinel or another SIEM |

## Prerequisites

=== "Licensing"

    - An **Azure subscription** with **Microsoft Defender for Cloud** available.
    - The **Databases** plan enabled — each of the four offerings is **priced separately**.
    - **Defender for SQL servers on machines** is billed **per server**, not per database, which is why you don't set per-database policies for it.
    - Review pricing on the [Defender for Cloud pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/).

=== "Roles"

    - **Security Admin** or **Owner** on the subscription — to enable or modify Defender plans.
    - **Security Admin** or **Security Reader** — to view SQL vulnerability assessment scan results.
    - **SQL Security Manager** — to change vulnerability assessment settings. For **classic** configuration you additionally need **Owner** and **Storage Blob Data Reader** on the storage account holding scan results.
    - **Contributor** on the database resources — to enable protection at resource level.
    - **Subscription Contributor** — required to generate **sample alerts** for validation.

=== "Scope & limits"

    - **Enable at subscription level** (recommended). When enabled on the subscription, all databases in **Azure SQL Database** and **Azure SQL Managed Instance** are protected; you can then disable individual ones.
    - To enable **Defender for SQL servers on machines** on specific machines only, you must first **disable the plan on the subscription**, then enable it at resource level.
    - **Defender for Azure Cosmos DB supports the Azure Cosmos DB for NoSQL API only.** The APIs for Apache Cassandra, MongoDB, Table, and Apache Gremlin are **not supported**.
    - **Defender for SQL servers on machines** supports **SQL Server 2012 or later** on **Windows Server 2012 R2 or later**.
    - Vulnerability assessment scans run on a schedule — **every 12 hours** for SQL servers on machines; each Azure SQL database is assigned a scan time on a set day of the week.
    - In express configuration, any individual rule that produces more than **1 MB** of results stops; you can't baseline that rule and its results show as **Not applicable**.

=== "Before you start"

    - Inventory your database estate: Azure SQL logical servers and managed instances, SQL Server VMs, Arc-enabled machines running SQL Server, PostgreSQL/MySQL servers, and Cosmos DB accounts. Confirm which Cosmos DB accounts use the **NoSQL** API.
    - Choose the **Log Analytics workspace** for Defender for SQL on machines, or accept the default.
    - Check that **Deny policies won't block Defender for SQL's naming conventions** — it creates a data collection rule named `MicrosoftDefenderForSQL--dcr`, a rules association `/Microsoft.Insights/MicrosoftDefenderForSQL-RulesAssociation`, a resource group `DefaultResourceGroup-`, a Log Analytics workspace `D4SQL--`, and uses `MicrosoftDefenderForSQL` as a `createdBy` database tag.
    - Agree with the DBA team who approves **vulnerability assessment baselines** — this is a security decision with a database owner's signature on it.

## What you'll accomplish

By the end of this lab you will:

- [x] Enable **Defender for Azure SQL Databases** at subscription and resource level and read its alerts
- [x] Enable **Defender for SQL servers on machines**, confirm **automatic discovery and registration**, and run the **SQL vulnerability assessment**
- [x] Enable **Defender for Open-Source Relational Databases** for PostgreSQL and MySQL
- [x] Enable **Defender for Azure Cosmos DB** and understand its alert types and API limits
- [x] Build the **investigate-and-respond** loop: alert triage, VA baselines, workflow automation, and export to Microsoft Sentinel

## Use cases covered

Each use case is one way to implement Defender for Databases, walked through as **preconfig → configure → validate**:

| # | Surface | What you configure | Time |
|---|---|---|---|
| 1 | **Defender for Azure SQL Databases** | Subscription and database-level enablement, alerts | ~30 min |
| 2 | **Defender for SQL servers on machines** | Arc, automatic discovery and registration, SQL VA | ~40 min |
| 3 | **Open-source relational databases** | PostgreSQL, MySQL, flexible servers | ~25 min |
| 4 | **Defender for Azure Cosmos DB** | Enablement and alert types | ~25 min |
| 5 | **Investigate & respond** | Triage, VA baselines, automation, Sentinel export | ~40 min |

## Generate lab data

"Lab data" for this module is one of each protected resource type. Provision only what you intend to work through — each resource is billed by its own service **and** by its Defender plan.

```azurecli
# Variables — server names must be globally unique and lowercase.
RG=rg-mdc-db-lab
LOC=eastus
SQLSRV=sql-mdc-lab-$RANDOM
PGSRV=pg-mdc-lab-$RANDOM
MYSRV=my-mdc-lab-$RANDOM
COSMOS=cosmos-mdc-lab-$RANDOM
ADMIN=labadmin

az group create --name $RG --location $LOC

# 1. Azure SQL logical server + database — for Defender for Azure SQL Databases.
az sql server create \
  --name $SQLSRV \
  --resource-group $RG \
  --location $LOC \
  --admin-user $ADMIN

az sql db create \
  --resource-group $RG \
  --server $SQLSRV \
  --name db-lab \
  --edition GeneralPurpose \
  --family Gen5 \
  --capacity 2

# 2. Azure Database for PostgreSQL flexible server.
az postgres flexible-server create \
  --resource-group $RG \
  --name $PGSRV \
  --location $LOC \
  --admin-user $ADMIN \
  --tier Burstable \
  --sku-name Standard_B1ms

# 3. Azure Database for MySQL flexible server.
az mysql flexible-server create \
  --resource-group $RG \
  --name $MYSRV \
  --location $LOC \
  --admin-user $ADMIN \
  --tier Burstable \
  --sku-name Standard_B1ms

# 4. Azure Cosmos DB account using the NoSQL API — the only API the plan supports.
az cosmosdb create \
  --resource-group $RG \
  --name $COSMOS \
  --locations regionName=$LOC

echo "SQL server:   $SQLSRV"
echo "PostgreSQL:   $PGSRV"
echo "MySQL:        $MYSRV"
echo "Cosmos DB:    $COSMOS"
```

For **Defender for SQL servers on machines**, you need a machine running SQL Server. Either use an Azure **SQL virtual machine** image, or connect an existing on-premises SQL Server host as an **Azure Arc-enabled server** and let automatic discovery find the instance:

```azurecli
# Confirm which machines are connected through Azure Arc.
az connectedmachine list --output table

# After the plan is enabled, list the SQL Server instances Defender has registered.
az resource list --resource-type "Microsoft.AzureArcData/sqlServerInstances" --output table
```

!!! warning "Delete the lab when you're done"
    Every resource above is billed by its own service and by the corresponding Defender plan. Run `az group delete --name $RG --yes --no-wait` when the lab is finished.

## Recommended policy setup

!!! tip "Turn the whole plan on, then subtract"
    Enabling the **Databases** plan activates all four offerings and protects every supported database in the subscription — including the ones nobody told you about. That is the point. Start there, and disable individual resource types only where you have a documented reason, not because the inventory looked short.

| Setting | Recommended start |
|---|---|
| Scope | **Subscription level** for every subscription containing data |
| Resource types | All four; use **Select types** only for a phased rollout |
| SQL vulnerability assessment | **Express configuration** for Azure SQL — no storage account, immediate baselines |
| VA baselines | Approve a baseline per database **after** the first clean review, not before |
| SQL Server automatic registration | Leave **On** so new instances on connected machines are protected without manual work |
| Log Analytics workspace (SQL on machines) | Default workspace unless data residency or retention requires a custom one |
| Cosmos DB | Enable on all **NoSQL API** accounts; confirm other APIs are out of scope |
| Alert routing | Workflow automation for High and Medium severity, plus continuous export to Microsoft Sentinel |
| Sample alerts | Generate once per subscription after enabling, to validate routing |

## Use case 1 — Defender for Azure SQL Databases

*Your customer-facing API talks to one Azure SQL database. If someone finds an injection point in that API, the database engine is the only place that will see the malformed query — turn on detection there and make sure the alert reaches a human.*

### Preconfig

The Azure SQL logical server and database from [lab data](#generate-lab-data), and **Security Admin** or **Owner** on the subscription. Decide whether you want subscription-wide protection (recommended) or hand-managed per-database protection.

### Configure

=== "Azure portal (subscription)"

    1. Sign in to the **[Azure portal](https://portal.azure.com)** and open **Microsoft Defender for Cloud**.
    2. Select **Environment settings**, then the relevant **subscription**.
    3. On the **Defender plans** page, switch the **Databases** plan to **On**. This activates all four database offerings.
    4. To enable only some offerings, select **Select types**, toggle the resource types you want to **On**, then select **Continue**.
    5. Select **Save**.

    When enabled at subscription level, **all databases in Azure SQL Database and Azure SQL Managed Instance are protected**. You can disable individual databases afterwards.

=== "Azure portal (resource level)"

    1. In the Azure portal, select **SQL databases** and open your database.
    2. On the **Overview** page, select the **Server name** link to open the logical server.
    3. On the **SQL server** page, find the **Security** section and select **Defender for Cloud**.
    4. Set **Microsoft Defender for SQL** to **ON**.

    !!! note "Manual management means manual management"
        If you want to choose which databases are protected one by one, disable the plan at subscription level first, then enable it on each database you want covered — otherwise the subscription setting wins.

=== "Programmatic"

    Defender plans can be enabled with the **REST API (Pricings API)**, **Azure CLI**, **Azure PowerShell**, or **Azure Policy**. For the whole subscription:

    ```powershell
    Connect-AzAccount
    Get-AzSecurityPricing | Format-Table Name, PricingTier, SubPlan
    ```

    Use Azure Policy when you need enablement to be **enforced and self-healing** across many subscriptions rather than set once by hand.

### Validate

1. Return to **Environment settings → Defender plans** and confirm **Databases** shows **On**, with the expected resource types selected.
2. Open the SQL server's **Security → Defender for Cloud** page and confirm Microsoft Defender for SQL reports as enabled.
3. Generate **sample alerts** for the Databases plans (**Security alerts → Sample alerts**, as **Subscription Contributor**) and confirm they appear.
4. Confirm the recommendation set for Azure SQL — including **auditing** and **vulnerability findings** — is now visible in **Recommendations**.

!!! success "What 'good' looks like"
    The plan is on at subscription scope, every Azure SQL database in the subscription is covered without anyone maintaining a list, and a sample alert has proven the routing path to your SOC.

---

## Use case 2 — Defender for SQL servers on machines

*Half your SQL Server estate is on VMs and in a datacentre, not in Azure SQL. Project those hosts into Azure with Arc, let Defender find the instances on them, and get vulnerability findings for databases you were not previously scanning at all.*

### Preconfig

Machines running **SQL Server 2012 or later** on **Windows Server 2012 R2 or later**, connected either as Azure VMs (SQL virtual machines) or as **Azure Arc-enabled servers**. Confirm no Deny policy blocks the Defender for SQL resource naming conventions listed in **Prerequisites**.

### Configure

=== "Azure portal (subscription)"

    1. **Microsoft Defender for Cloud → Environment settings →** select the subscription.
    2. On the **Defender plans** page, locate the **Databases** plan and select **Select types**.
    3. In the resource types selection window, toggle **SQL Servers on Machines** to **On**.
    4. Select **Continue**, then **Save**.

=== "Workspace & auto-provisioning"

    1. On the **Defender plans** page, in the **Databases** row, **Monitoring Coverage** column, select **Settings**.
    2. In the **Azure Monitoring Agent for SQL Server on Machines** section, in the **Configurations** column, select **Edit Configurations**.
    3. On the **Autoprovisioning Configuration** page, choose the **Default Workspace** or specify a **Custom Workspace**.
    4. Leave **SQL Server automatic registration** enabled so newly discovered instances are registered and protected automatically.
    5. Save.

=== "Azure portal (resource level)"

    To protect specific machines only, first [disable the plan on the subscription](https://learn.microsoft.com/azure/defender-for-cloud/disable-sql-on-machines), then:

    1. In the Azure portal, search for and select **Azure Arc → Data services → SQL Server instances**, or **SQL virtual machines**.
    2. Select the relevant SQL Server instance.
    3. In the security menu, select **Microsoft Defender for Cloud**.
    4. Select **Enable Microsoft Defender for SQL servers on Machines**.

=== "SQL vulnerability assessment"

    The integrated **vulnerability assessment scanner** discovers, tracks, and helps remediate potential database vulnerabilities. For SQL servers on machines it **scans every 12 hours**.

    1. In Defender for Cloud, open **Recommendations**.
    2. Select **SQL servers on machines should have vulnerability findings resolved**.
    3. Open **Affected resources** and select a server to see the scanned databases and the security checks that ran.
    4. Select a database to see findings grouped for that database, sorted by **Severity**.
    5. Drill into a finding for impact, why the check failed, and the remediation script or guidance.

    !!! note "The scan is safe"
        It is **lightweight, read-only, takes a few seconds per database, and makes no changes** to your database. Execute permissions on `xp_instance_regread` and `sysmail_help_profile_sp` are required for some rules to run correctly.

### Validate

1. Allow approximately **30 minutes** after enabling for deployment to complete, then confirm the plan reports as enabled.
2. Confirm your SQL Server instances appear as registered — for Arc machines, under **Azure Arc → Data services → SQL Server instances**.
3. [Verify that all machines are protected](https://learn.microsoft.com/azure/defender-for-cloud/verify-machine-protection) — do not skip this step; discovery can take a few hours depending on the environment.
4. Confirm the first vulnerability assessment results appear in the **SQL servers on machines should have vulnerability findings resolved** recommendation.
5. Confirm the data collection rule and workspace were created with the expected `MicrosoftDefenderForSQL` naming, and that no policy blocked them.

!!! warning "Per server, not per database"
    Defender for SQL servers on machines is **billed per server**, so the vulnerability assessment reports on all databases on that server by design. That is also why per-database policies are not part of this plan.

---

## Use case 3 — Defender for Open-Source Relational Databases

*Your platform team standardized on PostgreSQL and MySQL flexible servers for new services. Those engines see the same brute-force and anomalous-access attempts as SQL Server, and nothing is watching them yet.*

### Preconfig

The PostgreSQL and MySQL flexible servers from [lab data](#generate-lab-data), and **Security Admin**/**Owner** or **Contributor** on the servers. Check the [Defender for Cloud support matrix](https://learn.microsoft.com/azure/defender-for-cloud/support-matrix-defender-for-cloud) for the current list of supported services and deployment models before you commit — if your estate still includes **Azure Database for MariaDB**, confirm its support state there rather than assuming parity.

### Configure

=== "Azure portal (subscription)"

    1. **Microsoft Defender for Cloud → Environment settings →** select the subscription.
    2. Locate the **Databases** plan and select **Select types**.
    3. Toggle **Open-source relational databases** to **On**.
    4. Select **Continue**, then **Save**.

=== "Azure portal (per server)"

    1. Sign in to the **[Azure portal](https://portal.azure.com)**.
    2. Search for and select **Azure Database for MySQL servers** or **Azure Database for PostgreSQL servers**.
    3. Select the relevant **database server**.
    4. Expand the **Security** menu.
    5. Select **Microsoft Defender for Cloud**.
    6. If the plan isn't enabled, select **Enable Microsoft Defender for [Database type]** — for example, *Microsoft Defender for MySQL*.
    7. Select **Save**.

    !!! note "Same page, both engines"
        This portal page is identical for PostgreSQL and MySQL.

=== "What it detects"

    The plan provides **continuous monitoring and threat detection** for open-source relational databases, surfacing anomalous activities that indicate unusual and potentially harmful attempts to access or exploit the database — brute-force sign-in attempts, logins from unfamiliar principals or locations, and access patterns that deviate from the learned baseline. Alerts land in **Defender for Cloud → Security alerts** alongside every other database alert.

### Validate

1. Open each server's **Security → Microsoft Defender for Cloud** page and confirm protection is enabled.
2. Confirm the servers appear in Defender for Cloud's **Inventory** with the plan applied.
3. Generate **sample alerts** for the open-source relational databases plan and confirm they appear in **Security alerts** and in your SIEM.
4. Confirm the alerts carry the correct **affected resource** so the on-call analyst knows which service is impacted.

---

## Use case 4 — Defender for Azure Cosmos DB

*Your mobile back end reads and writes to a Cosmos DB NoSQL account through a thin API. An injection probe or an unusual bulk read against that account is the earliest signal you will get that the API has been abused.*

### Preconfig

The Cosmos DB account from [lab data](#generate-lab-data), using the **NoSQL** API. Confirm that any other Cosmos DB accounts you own use APIs that are **not supported** by this plan, and record that gap.

### Configure

=== "Azure portal"

    Subscription level (recommended):

    1. Sign in to the **[Azure portal](https://portal.azure.com)**.
    2. Go to **Microsoft Defender for Cloud → Environment settings**.
    3. Select the relevant **subscription**.
    4. Locate **Databases** and toggle the switch to **On**. When enhanced security features are enabled on the subscription, **Microsoft Defender for Azure Cosmos DB is automatically enabled for all of your Azure Cosmos DB accounts**.
    5. Select **Save**.

    Resource level:

    6. Go to **your Azure Cosmos DB account → Settings → Microsoft Defender for Cloud**.
    7. Select **Enable Microsoft Defender for Azure Cosmos DB**.

=== "Azure CLI"

    ```azurecli
    # Enable on a single Cosmos DB account.
    az security atp cosmosdb update \
        --resource-group <resource-group> \
        --cosmosdb-account <cosmosdb-account> \
        --is-enabled true

    # Check the current setting.
    az security atp cosmosdb show \
        --resource-group <resource-group> \
        --cosmosdb-account <cosmosdb-account>
    ```

=== "PowerShell"

    ```powershell
    # Install the Az.Security module, then enable protection on one account.
    Enable-AzSecurityAdvancedThreatProtection -ResourceId "/subscriptions/<Your subscription ID>/resourceGroups/myResourceGroup/providers/Microsoft.DocumentDb/databaseAccounts/myCosmosDBAccount/"

    # Verify the setting.
    Get-AzSecurityAdvancedThreatProtection -ResourceId "/subscriptions/<Your subscription ID>/resourceGroups/myResourceGroup/providers/Microsoft.DocumentDb/databaseAccounts/myCosmosDBAccount/"
    ```

=== "Azure Policy"

    Use Azure Policy to enable protection across Cosmos DB accounts under a subscription or resource group:

    1. Open the **Azure Policy → Definitions** page.
    2. Search for **Configure Microsoft Defender for Azure Cosmos DB to be enabled** and open the policy definition.
    3. Select **Assign** for the built-in policy.
    4. Specify the Azure **subscription** (or resource group) as the assignment scope.
    5. Complete the assignment, including a **remediation task** so existing accounts are brought into compliance.

!!! warning "NoSQL API only"
    Defender for Azure Cosmos DB supports **Azure Cosmos DB for NoSQL**. The APIs for **Apache Cassandra, MongoDB, Table, and Apache Gremlin are not supported**. Protecting those workloads needs a different control — network isolation, identity hardening, and application-layer logging.

### Validate

1. Confirm the account's **Microsoft Defender for Cloud** page reports protection as enabled, or that `az security atp cosmosdb show` returns enabled.
2. Create **sample alerts** for the Cosmos DB plan: **Security alerts → Sample alerts**, select the subscription and the relevant plans, then **Create sample alerts**. Alerts appear after a few minutes.
3. Confirm the sample alerts also reach your connected **SIEM** and **email notification** recipients.
4. Review the [Cosmos DB alerts reference](https://learn.microsoft.com/azure/defender-for-cloud/alerts-azure-cosmos-db) so your analysts recognise the alert names — the plan detects **potential SQL injections**, **known bad actors** based on Microsoft Defender Threat Intelligence, **suspicious access patterns**, and **potential exploitation through compromised identities or malicious insiders**.

!!! note "No performance impact"
    Defender for Azure Cosmos DB **doesn't access the Azure Cosmos DB account data** and **doesn't affect the service's performance** — it analyses the telemetry stream from the service.

---

## Use case 5 — Investigate and respond

*A "potential SQL injection" alert fires on the customer database at 02:00. The analyst needs the alert, the vulnerability context, and a ticket — without waiting for a DBA to wake up.*

### Preconfig

At least one protected database, **Subscription Contributor** for sample alerts, a Logic App for automation, and a Log Analytics workspace or Event Hub if you plan to export to Microsoft Sentinel.

### Configure

=== "Alert triage"

    1. Open **Defender for Cloud → Security alerts** and filter by resource type.
    2. Open the alert and read the **affected resource**, **severity**, **MITRE ATT&CK tactic**, and the **investigation steps** and **remediation actions** it carries.
    3. Correlate with the database's own audit log to see the exact statements involved.
    4. Set the alert **status** so the queue reflects reality, and record containment actions on the alert.
    5. Contain: rotate the affected credential, restrict network access to the server, and review the application code path that produced the query.

=== "Vulnerability assessment baselines"

    1. Open the relevant recommendation — **SQL databases should have vulnerability findings resolved** or **SQL servers on machines should have vulnerability findings resolved**.
    2. Review each finding with the database owner and remediate what should be remediated.
    3. For findings that reflect an **approved** configuration, set a **baseline** so future scans stop reporting them as failures.
    4. Re-scan and verify the remediated findings appear as healthy.

    | Configuration | When the baseline takes effect | Storage account required |
    |---|---|---|
    | **Express** | **Immediately** — refresh the Vulnerability Assessment tab | No |
    | **Classic** | On the **next scan** — run another on-demand scan to apply it | Yes |

    !!! warning "Baseline is an approval, not a mute button"
        A baselined finding is a documented risk acceptance. Record who approved it and when, and re-review baselines when the database's exposure changes.

=== "Workflow automation"

    1. **Defender for Cloud → Workflow automation → Add workflow automation**.
    2. Scope to the **subscription**, trigger on **Security alert**, and filter by severity or alert name.
    3. Select the **Logic App** to run — create a ticket, notify the DBA channel, or start a containment playbook.
    4. Add a second automation triggered on **Recommendation** to catch vulnerability-assessment drift.
    5. Save. Community playbooks are published in the [Microsoft Defender for Cloud GitHub repository](https://github.com/Azure/Microsoft-Defender-for-Cloud).

    Express configuration has no built-in weekly VA email. You can reproduce it with **workflow automation and Logic Apps email scheduling** using **time-based triggers**, **scan-based triggers**, and support for **disabled rules**.

=== "Export to Microsoft Sentinel"

    1. Configure **continuous export** (**Environment settings → Continuous export**) to stream **security alerts** and **recommendations** to a **Log Analytics workspace** or **Event Hub**.
    2. Connect Microsoft Sentinel to that workspace, or ingest the Event Hub into your SIEM of choice.
    3. Build correlation rules that join database alerts with identity sign-in data — a database alert plus an anomalous sign-in for the same principal is a very different incident from either alone.

### Validate

1. Confirm **sample alerts** for the Databases plans appear in **Security alerts**, in the **SIEM**, and in email.
2. Confirm the **workflow automation** fired — check the Logic App run history for one successful run per alert.
3. Confirm a **baselined** VA finding no longer appears as a failure after the next scan (or immediately, in express configuration).
4. Confirm alerts and recommendations are landing in the **Log Analytics workspace** or **Event Hub** you configured for export.
5. Time one alert from firing to ticket creation — if that takes longer than the containment window, fix the automation, not the plan.

## Extensibility

- **Microsoft Sentinel / SIEM** — use **continuous export** to stream database alerts and recommendations for correlation with identity, network, and endpoint telemetry.
- **Azure Logic Apps** — the runtime behind workflow automation; also the way to rebuild scheduled vulnerability-assessment reporting under express configuration.
- **Azure Policy** — enforce plan enablement at scale, including the built-in **Configure Microsoft Defender for Azure Cosmos DB to be enabled** definition with a remediation task.
- **Azure Arc** — projects on-premises and other-cloud SQL Server hosts into Azure so Defender for SQL servers on machines can discover and protect them.
- **Azure Workbooks** — Defender for Cloud's **coverage workbook** shows which plans are enabled on which subscriptions and resources.
- **SQL auditing** — pair Defender alerts with database auditing so you can see the exact statements behind a detection.
- **REST API and PowerShell** — the Pricings API and `Az.Security` cmdlets script every enablement step in this lab; the same APIs revert vulnerability assessment from express to classic configuration if you need to.

### Integration requirements

| Integration | Requirement |
|---|---|
| Azure SQL Database protection | Databases plan on the subscription, or Microsoft Defender for SQL enabled on the logical server |
| SQL servers on machines | Azure VM or **Azure Arc-enabled server**; SQL Server 2012+; Windows Server 2012 R2+; a Log Analytics workspace |
| Automatic SQL Server registration | Auto-provisioning left enabled in the Databases plan monitoring settings |
| Open-source relational databases | Plan enabled on the subscription, or per-server from the server's Security menu |
| Azure Cosmos DB | **NoSQL API** account; plan enabled at subscription or resource level |
| SQL vulnerability assessment (express) | Supported Azure SQL resource; **SQL Security Manager** to configure; no storage account |
| SQL vulnerability assessment (classic) | Storage account, plus **Owner** and **Storage Blob Data Reader** on it |
| Workflow automation | Logic App in the same tenant, plus permission to trigger it |
| Sentinel / SIEM export | Continuous export to a Log Analytics workspace or Event Hub |
| Sample alerts | **Subscription Contributor** role |

## Industry use cases

=== "Financial services"

    Enable all four plans across every subscription holding customer or transaction data, and treat **SQL vulnerability assessment baselines** as a formal control with a named approver — the baseline record is exactly the evidence an auditor will ask for.

=== "Telecommunication"

    Protect the **PostgreSQL and MySQL fleets** behind subscriber-facing services, where scale makes per-database hand configuration impossible, and rely on subscription-level enablement so new servers are covered from the day they are created.

=== "Public sector & SOE"

    Use **Defender for SQL servers on machines** with **Azure Arc** to bring legacy on-premises SQL Server instances into the same detection and vulnerability-assessment regime as cloud databases, and export findings to a sovereign Log Analytics workspace for retention.

=== "Energy & resources"

    Cover **historian and asset-management databases** that sit close to operational networks, and use workflow automation to notify the plant IT contact directly — a database alert in that context needs a local responder, not just a central SOC ticket.

=== "Manufacturing & conglomerates"

    Enable the Databases plan through **Azure Policy** across many autonomous business units so newly created databases in a BU subscription are protected without central IT chasing them, then review coverage centrally with the Defender for Cloud coverage workbook.

## Change management & rollout

Enabling Defender for Databases doesn't change how a database behaves — but it does change what your DBAs are asked to do. The first vulnerability assessment scan will produce a long list of findings on databases nobody has reviewed in years, and if that list arrives unannounced it will be ignored. Roll out so the findings land with an owner who expected them.

| Phase | What you do | Who's affected | Move on when… |
|---|---|---|---|
| **1. Pilot** | Enable the **Databases** plan on one non-production subscription; run the first VA scans; review findings with the DBA team and agree what a baseline means. | Pilot subscription and DBA team | Findings are triaged, baselines are agreed, and alert routing is proven with sample alerts |
| **2. Expand** | Add production subscriptions in waves; enable **SQL servers on machines** and onboard Arc hosts; keep automation **notify-only**. | DBAs and application owners | Discovery and registration match the inventory, and VA noise has settled |
| **3. Tenant-wide** | Enable the plan on all remaining subscriptions via **Azure Policy** with remediation tasks; switch automation to ticket-creating; export to Microsoft Sentinel. | Everyone running databases | Policy compliance is green and no protected resource type is missing |
| **4. Operate** | Review alerts weekly; re-review **baselines** quarterly and after major schema or exposure changes; re-verify machine protection after infrastructure changes. | Ongoing | — |

!!! tip "Least-disruption levers"
    - **Start in a safe mode:** enable the plan and let the first scans run in **observe-only** — no automated tickets, no forced remediation deadlines, until the finding volume is understood.
    - **Communicate first:** tell DBAs that vulnerability assessment will scan their databases, that the scan is read-only and takes seconds, and who approves a baseline.
    - **Keep a rollback path:** each resource type can be toggled off individually with **Select types**, the plan can be disabled per subscription, and vulnerability assessment can be reverted from express to classic configuration via the REST APIs and PowerShell cmdlets.
    - **Log the change:** record the subscription, the resource types enabled, the workspace used, and the date in your change-management system.

## Summary & golden rules

- Enable the **Databases** plan at **subscription level** — it protects every supported database including the ones missing from your inventory.
- **Defender for SQL servers on machines is billed per server**, needs **Azure Arc** for anything outside Azure, and depends on **automatic discovery and registration** staying on.
- **Defender for Azure Cosmos DB covers the NoSQL API only** — plan a different control for Cassandra, MongoDB, Table, and Gremlin accounts.
- A **vulnerability assessment baseline is a documented risk acceptance**, not a way to make a finding disappear; record who approved it and re-review it.

## Sources

- [Overview of Microsoft Defender for Databases](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-databases-overview)
- [Protect your databases with Defender for Databases](https://learn.microsoft.com/azure/defender-for-cloud/tutorial-enable-databases-plan)
- [Overview of Microsoft Defender for Azure SQL Database](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-sql-introduction)
- [Microsoft Defender for SQL (Azure SQL Database)](https://learn.microsoft.com/azure/azure-sql/database/azure-defender-for-sql)
- [Overview of Microsoft Defender for SQL servers on machines](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-sql-servers-introduction)
- [Enable Defender for SQL Servers on Machines](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-sql-usage)
- [Verify that machines are protected](https://learn.microsoft.com/azure/defender-for-cloud/verify-machine-protection)
- [Scan your SQL servers for vulnerabilities](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-sql-on-machines-vulnerability-assessment)
- [SQL vulnerability assessment overview](https://learn.microsoft.com/azure/defender-for-cloud/sql-azure-vulnerability-assessment-overview)
- [Enable vulnerability assessment (express configuration)](https://learn.microsoft.com/azure/defender-for-cloud/sql-azure-vulnerability-assessment-enable)
- [Review and remediate SQL vulnerability assessment findings](https://learn.microsoft.com/azure/defender-for-cloud/sql-azure-vulnerability-assessment-find)
- [Overview of Microsoft Defender for open-source relational databases](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-databases-introduction)
- [Enable Defender for open-source relational databases on Azure](https://learn.microsoft.com/azure/defender-for-cloud/enable-defender-for-databases-azure)
- [Overview of Microsoft Defender for Azure Cosmos DB](https://learn.microsoft.com/azure/defender-for-cloud/concept-defender-for-cosmos)
- [Enable Microsoft Defender for Azure Cosmos DB](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-databases-enable-cosmos-protections)
- [Alerts for Azure Cosmos DB](https://learn.microsoft.com/azure/defender-for-cloud/alerts-azure-cosmos-db)
- [Common questions about Microsoft Defender for Databases](https://learn.microsoft.com/azure/defender-for-cloud/faq-defender-for-databases)
- [Continuous export of Defender for Cloud data](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export)
- [Validate alerts in Microsoft Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/alert-validation)
