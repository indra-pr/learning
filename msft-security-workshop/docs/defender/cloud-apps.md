---
title: Defender for Cloud Apps
description: >-
  Microsoft Defender for Cloud Apps — discover shadow IT, score and sanction
  SaaS apps, connect apps with API connectors, protect sessions with
  Conditional Access app control, and remediate SaaS posture and OAuth risk.
---

# Defender for Cloud Apps

*Discover the SaaS and GenAI apps your people actually use, score them, connect the ones you keep, and control the sessions and data inside them — configured, validated, and rolled out, all on this page.*

## Lab details

| Level | Audience | Estimated time | What you'll build |
|---|---|---|---|
| 300 · Advanced | Security administrator / Cloud security architect | ~4.5–5 hrs (all 7 surfaces) | A complete Defender for Cloud Apps deployment: Cloud Discovery, app sanctioning, API app connectors, file policies with sensitivity labels, Conditional Access app control, threat detection, and SaaS posture plus GenAI governance |

!!! info "Complexity: High · Est. time: ~4.5–5 hrs total (all 7 surfaces) · ~45 min for the first Cloud Discovery snapshot report"
    Uploading a firewall log and reading the discovered apps dashboard takes under an hour. The time goes into connecting apps by API, waiting for the first full scan, and tuning session policies so they don't break legitimate work.

!!! warning "Licensing"
    - **Microsoft Defender for Cloud Apps** is available **standalone** and is included in **Microsoft 365 E5/A5/G5**, **Enterprise Mobility + Security (EMS) E5/A5/G5**, the **Microsoft Defender Suite**, and the **Microsoft Purview Suite**. It is a security tool and does not require Microsoft 365 productivity licences.
    - **Conditional Access app control** (access policies and session policies) additionally requires a **Microsoft Entra ID P1** licence, plus a Microsoft Entra Conditional Access policy that routes traffic to Defender for Cloud Apps.
    - **Automatic sensitivity labelling** applied by Defender for Cloud Apps requires **Information Protection for Office 365 – Premium** licences (service plan `MIP_S_CLP2` — the Azure Information Protection Premium P2 plan), and a Microsoft Purview licence for the labels themselves.
    - **Microsoft 365 Cloud App Security** is a reduced edition scoped to Microsoft 365 apps only — see [the edition comparison](https://learn.microsoft.com/defender-cloud-apps/editions-cloud-app-security-o365).
    - Blocking unsanctioned apps through Defender for Endpoint requires **Defender for Cloud Apps + Defender for Endpoint**, or **Microsoft 365 E5**.

## Why this matters

Your employees adopt SaaS faster than IT can approve it, and every unmanaged app is a place your corporate data can land, be shared publicly, or be reached by an OAuth token nobody reviewed. Defender for Cloud Apps is the cloud access security broker (CASB) that makes that surface visible — over **31,000** apps in the catalog, each scored on **more than 90 risk factors** — and then lets you act on it: sanction, block, connect, inspect, and control sessions in real time. Because it is part of Microsoft Defender XDR, a risky download in Salesforce lands in the same incident queue as the phish that started it.

## Overview video

<div class="video-embed">
<iframe src="https://www.youtube-nocookie.com/embed/ZW4R5aT1Hxc" title="Microsoft Mechanics: Microsoft Cloud App Security Updates" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p class="video-caption"><strong>▶ Watch — Cloud app discovery, app connectors &amp; session control</strong><br>Microsoft Mechanics · 13:50 — A tour of the CASB capabilities this lab configures (the service is now Microsoft Defender for Cloud Apps): Shadow IT discovery from firewall logs, sanctioning and blocking apps, API connectors for deep visibility, file policies, and real-time session control.</p>

## Introduction

**Microsoft Defender for Cloud Apps** protects software-as-a-service applications across four capability areas: classic **CASB** functions (Shadow IT discovery, information protection, compliance assessment), **SaaS Security Posture Management (SSPM)**, **advanced threat protection** as part of Microsoft Defender XDR, and **app-to-app protection** for OAuth-enabled apps. Management lives in the **Microsoft Defender portal** at [security.microsoft.com](https://security.microsoft.com) under **Cloud apps** — the classic standalone portal was converged into the Defender portal.

```mermaid
flowchart LR
    SRC["Traffic logs<br/>firewall · proxy · Defender for Endpoint"] --> D["1 · Discover<br/>Cloud Discovery<br/>snapshot & continuous reports"]
    D --> A["2 · Assess<br/>Cloud app catalog<br/>90+ risk factors, 0-10 risk score"]
    A --> C["3 · Control<br/>API app connectors · session proxy<br/>file · activity · session policies"]
    API["SaaS APIs<br/>Microsoft 365 · Salesforce · Box · AWS · GCP · ServiceNow"] --> C
    C --> P["4 · Protect<br/>Alerts · governance actions<br/>SSPM · app governance"]
    P --> XDR["Microsoft Defender portal<br/>incidents · alerts · advanced hunting"]
```

!!! tip "Three deployment modes, not one"
    Defender for Cloud Apps sees your estate three different ways: **log collection** (what apps exist), **API connectors** (what happens inside apps you own), and **reverse proxy** (what happens in a live browser session). Most organizations need all three — but you only need to start with one.

## Core concepts

| Term | What it means |
|---|---|
| **Cloud Discovery** | Analyzes traffic logs against the cloud app catalog to reveal which apps are used, by whom, and how much |
| **Log collector** | A container that runs on your network, receives firewall/proxy logs over **Syslog or FTP**, and uploads them automatically for **continuous reports** |
| **Cloud app catalog** | Microsoft's catalog of 31,000+ discoverable SaaS apps with security, compliance, legal, and general attributes |
| **Risk score** | A 0–10 weighted score per app derived from 90+ risk factors across **General, Security, Compliance, and Legal** categories; can be re-weighted or overridden |
| **Sanctioned / Unsanctioned** | App tags. *Unsanctioned* doesn't block by itself, but is **automatically blocked on devices onboarded to Defender for Endpoint**, or via an exported block script for other appliances |
| **App connector (API)** | An API connection to an app you own (Microsoft 365, Salesforce, Box, AWS, GCP, ServiceNow, Okta, Workday, and more) giving account, audit, file, and governance visibility |
| **Conditional Access app control** | Reverse-proxy control of browser sessions, routed from Microsoft Entra Conditional Access. **Access policies** allow or block sign-in outright; **session policies** allow the session but monitor and limit activities inside it |
| **App governance** | Security and policy management for **OAuth-enabled apps** registered on Microsoft Entra ID, Google, and Salesforce — visibility, detections, policies, and remediation |
| **SSPM** | SaaS Security Posture Management — security configuration recommendations per connected app, surfaced in **Microsoft Secure Score** and **Microsoft Security Exposure Management** |
| **File policy** | An API-based policy that scans files in connected apps using metadata filters plus content inspection, then applies governance actions |
| **Activity policy** | A policy over user and admin activities from connected apps (for example, download from an unexpected country/region) |
| **Anomaly detection policy** | Built-in UEBA and machine-learning detections (impossible travel, activity from a TOR IP address, unusual file download, activity by a terminated user) that need no configuration to start |
| **Governance action** | The automated response attached to a policy — suspend user, remove public access, quarantine file, apply a sensitivity label, revoke an OAuth app |
| **OAuth app** | A non-Microsoft app that a user consented to, holding delegated or application permissions to your data — a common, low-noise persistence path for attackers |

## Prerequisites

=== "Licensing"

    - **Microsoft Defender for Cloud Apps**, standalone or as part of **Microsoft 365 E5/A5/G5**, **EMS E5/A5/G5**, the **Microsoft Defender Suite**, or the **Microsoft Purview Suite**.
    - **Microsoft Entra ID P1** for Conditional Access app control (access and session policies).
    - **Microsoft Purview** licensing for sensitivity labels, plus **Information Protection for Office 365 – Premium** (`MIP_S_CLP2`) for automatic labelling performed by Defender for Cloud Apps.
    - **Defender for Endpoint** (or Microsoft 365 E5) to block unsanctioned apps on managed devices.
    - Confirm entitlements in the [Microsoft Defender service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description).

=== "Roles"

    - **Security Administrator** or **Cloud App Security Administrator** — full permissions: policies, settings, log upload, governance actions, SIEM agents.
    - **Compliance Administrator** / **Compliance Data Administrator** — read-only plus file policies and file governance actions.
    - **Security Operator** / **Security Reader** / **Global Reader** — read-only and alert management; cannot create policies, upload logs, or sanction apps.
    - **Conditional Access Administrator** (Microsoft Entra) — to create the Conditional Access policy that routes sessions to Defender for Cloud Apps.
    - App governance can be turned on by **Global Administrator**, **Security Administrator**, **Compliance Administrator**, **Compliance Data Administrator**, or **Cloud App Security Administrator**.

=== "Scope & limits"

    - Defender for Cloud Apps is **enabled tenant-wide by default**; use [scoped deployment](https://learn.microsoft.com/defender-cloud-apps/scoped-deployment) to limit monitoring to licensed users.
    - **File policies retire on 6 January 2027**, and the **Files** page was deprecated on 1 September 2024. Plan the move to Microsoft Purview DLP or auto-labeling policies. Current limit: **50 file policies** per tenant.
    - Applying sensitivity labels is limited to **100 apply-label actions per app, per tenant, per day**, files up to **30 MB**, for **Word, Excel, PowerPoint, and PDF** files in **Box, Google Workspace, SharePoint Online, and OneDrive**.
    - Conditional Access app control applies at **application level, not file level** — you can't exclude individual files. It covers interactive SSO over **SAML 2.0** for any IdP, plus **OpenID Connect** for Microsoft Entra ID apps. Non-interactive sign-in flows are not supported.
    - Multi-instance connectors are supported for **API-connected apps only** — not for Microsoft 365 or Azure, and not for discovered or proxy-connected apps.
    - A log collector handles up to **50 GB per hour**; you're alerted if no data arrives for **48 hours**. Connector data scans run **every 12 hours** plus near-real-time on change, so the first full scan can take hours.

=== "Before you start"

    - Export a **sample traffic log** from your firewall or proxy in a supported format — or plan to turn on the **Defender for Endpoint** integration instead (no log plumbing required).
    - Allow the Defender for Cloud Apps IP ranges through your firewall — see [Network requirements](https://learn.microsoft.com/defender-cloud-apps/network-requirements).
    - Turn on **auditing in Microsoft Purview** and **Exchange mailbox audit logging**; the Microsoft 365 connector depends on them.
    - **Publish sensitivity labels** in Microsoft Purview with a scope that includes at least **Files & emails**, otherwise Defender for Cloud Apps can't read or apply them.
    - For app blocking on endpoints: turn on **cloud-delivered protection** and **network protection in block mode**, and install the **Microsoft Defender Browser Protection** add-on for non-Microsoft browsers.
    - Define your **IP address ranges** early — untagged corporate egress IPs are the single biggest source of anomaly-detection false positives.
    - Do **not** disable the Microsoft Entra service principals named `Microsoft Defender for Cloud Apps – …`; the service depends on them.

## What you'll accomplish

By the end of this lab you will:

- [x] Run **Cloud Discovery** — a snapshot report plus continuous reporting via log collector or Defender for Endpoint
- [x] Use the **cloud app catalog** and **risk scores** to tag apps **sanctioned** or **unsanctioned**, and block the unsanctioned ones
- [x] Connect apps with **API app connectors** (Microsoft 365 plus one third-party SaaS app)
- [x] Detect and remediate oversharing with **file policies** and **Microsoft Purview sensitivity labels**
- [x] Control live sessions with **Conditional Access app control** — an access policy and a session policy
- [x] Turn on **anomaly detection**, **activity**, and **OAuth/app governance** policies and triage the resulting alerts
- [x] Remediate **SSPM** recommendations in Secure Score and govern **GenAI app** usage

## Use cases covered

Each use case is one way to implement Defender for Cloud Apps, walked through as **preconfig → configure → validate**:

| # | Surface | What you configure | Time |
|---|---|---|---|
| 1 | **Cloud Discovery — shadow IT** | Snapshot report, continuous reports, discovered apps dashboard | ~45 min |
| 2 | **App governance and sanctioning** | Cloud app catalog, risk scores, sanctioned/unsanctioned tags, blocking | ~30 min |
| 3 | **App connectors (API)** | Microsoft 365 plus one third-party SaaS connector | ~40 min |
| 4 | **Information protection** | File policies with Microsoft Purview sensitivity labels | ~40 min |
| 5 | **Conditional Access app control** | Access policy and session policy via reverse proxy | ~50 min |
| 6 | **Threat detection** | Anomaly, activity, and OAuth/app governance policies; alert triage | ~45 min |
| 7 | **SSPM and GenAI governance** | Secure Score recommendations, AI app discovery and control | ~30 min |

## Generate lab data

"Lab data" here is a **pilot group** to scope policies to, **discovery data** so the dashboards aren't empty, and a **clearly fake sensitive file** to trip a file policy. Everything below uses synthetic values only.

```powershell
# 1. Create the pilot group used to scope every policy in this lab (Microsoft Graph PowerShell).
Connect-MgGraph -Scopes "Group.ReadWrite.All","User.Read.All"

$pilot = New-MgGroup -DisplayName "MDA Pilot - Cloud Apps" `
    -MailNickname "mda-pilot-cloudapps" `
    -Description "Scope group for Microsoft Defender for Cloud Apps lab policies" `
    -MailEnabled:$false -SecurityEnabled:$true

# 2. Add a handful of mixed-role pilot users (replace with real UPNs from your tenant).
@(
    "pilot1@contoso.onmicrosoft.com",
    "pilot2@contoso.onmicrosoft.com",
    "pilot3@contoso.onmicrosoft.com"
) | ForEach-Object {
    $user = Get-MgUser -UserId $_
    New-MgGroupMember -GroupId $pilot.Id -DirectoryObjectId $user.Id
}

Write-Host "Pilot group ready: $($pilot.DisplayName) / $($pilot.Id)" -ForegroundColor Green
```

```powershell
# 3. Create a synthetic "sensitive" file to trigger file-policy content inspection.
#    4111 1111 1111 1111 is the publicly documented Visa TEST number - it is not a real card.
$sample = @"
CONTOSO LAB - SYNTHETIC TEST DATA ONLY - NOT REAL CUSTOMER DATA
Account holder : Jane Sample
Card (test no.): 4111 1111 1111 1111
Expires        : 01/2030
Reference      : LAB-MDA-0001
"@

New-Item -Path .\mda-lab -ItemType Directory -Force | Out-Null
Set-Content -Path .\mda-lab\mda-sample-payment-data.txt -Value $sample -Encoding utf8

Write-Host "Sample file written to .\mda-lab\ - upload it to the pilot SharePoint library." -ForegroundColor Green
```

Then produce the three data sets the lab needs:

=== "Discovery data"

    Pick **one** of these — the second needs no network changes:

    1. **Snapshot report.** In the Defender portal, go to **Cloud apps → Cloud discovery → Actions → Create Cloud Discovery snapshot report**, choose your firewall or proxy as the **Source**, download the **sample log file** shown in the wizard to confirm your format, then upload one or more logs captured during peak traffic. Parsing finishes asynchronously and you're emailed when it completes.
    2. **Defender for Endpoint integration.** Turn on log forwarding from Defender for Endpoint so Windows devices report cloud app traffic on and off the corporate network with no log plumbing at all.

=== "File data"

    Upload `mda-sample-payment-data.txt` to a SharePoint document library owned by a pilot user, and **share it with "Anyone with the link"** so it registers as publicly shared.

    !!! note "Use an Office file for label actions"
        Defender for Cloud Apps applies sensitivity labels only to **docx / xlsx / pptx / pdf**. Paste the same sample text into a Word document and save a `.docx` copy alongside the `.txt` if you want to test the **Apply sensitivity label** governance action in Use case 4.

=== "Session data"

    Have one pilot user sign in to a Microsoft Entra app from an **unmanaged** device or a private browser window — that unmanaged sign-in is what the access and session policies in Use case 5 key off.

!!! warning "Synthetic data only"
    Never upload production customer records, real payment card numbers, or real identity documents into a lab tenant. Every value in this lab is fabricated, and the card number above is the vendor-published test number used precisely because it is not issuable.

## Recommended policy setup

!!! tip "Discover before you block"
    The fastest way to lose trust with the business is to unsanction an app someone's payroll run depends on. Spend the first cycle in **monitor only** — discover, score, and tag — and only start blocking once you can name the sanctioned alternative for each app you're removing.

| Setting | Recommended start |
|---|---|
| Discovery source | **Defender for Endpoint integration** first (zero network work), log collector second |
| Anonymization | On for the first discovery cycle if works councils or privacy review require it |
| IP address ranges | Tag all corporate egress and VPN ranges **before** enabling anomaly policies |
| Anomaly detection policies | Leave the built-ins **on**; set Impossible travel sensitivity to **Low** initially |
| App connectors | Microsoft 365 first, then your highest-value third-party SaaS app |
| Security recommendations (SSPM) | **On** for every connector you create |
| Access policy | **Monitor** before **Block**; always exclude break-glass accounts |
| Session policy | Session control type **Monitor only** first, then **Control file download (with inspection)** |
| File policy | Narrow filters, `Public` + `External` sharing level, alert-only before governance actions |
| App governance | Turn it on and run the built-in templates in alert-only mode |
| GenAI apps | Discover and score first; unsanction only apps with a named approved alternative |

---

## Use case 1 — Cloud Discovery (shadow IT)

*Find out that 42 people in Finance are moving spreadsheets through a file-sharing app nobody in IT has ever heard of — upload a week of proxy logs, then switch to continuous reporting so the picture stays current after the workshop ends.*

### Preconfig

**Security Administrator** rights, plus either a sample firewall/proxy log in a [supported format](https://learn.microsoft.com/defender-cloud-apps/create-snapshot-cloud-discovery-reports) or devices onboarded to Defender for Endpoint. Decide up front whether usernames should be **anonymized** — that decision is easier to make now than to reverse later.

### Configure

=== "Snapshot report"

    1. Collect log files from the firewall and proxy that your users browse through, covering a **peak traffic** period representative of normal activity.
    2. In the [Microsoft Defender portal](https://security.microsoft.com), go to **Cloud apps → Cloud discovery**.
    3. Top right, select **Actions → Create Cloud Discovery snapshot report** → **Next**.
    4. Enter a **Report name** and **Description**, then choose the **Source** (your firewall or proxy vendor). If your device isn't listed, build a [custom log parser](https://learn.microsoft.com/defender-cloud-apps/custom-log-parser).
    5. Download the **sample log** offered in the wizard and compare it with yours to verify the format.
    6. Optionally select **Anonymize private information**.
    7. Select **Upload logs**. Parsing is asynchronous — a banner tracks progress and you receive an email when it completes.

=== "Continuous — Defender for Endpoint"

    1. In the Defender portal, go to **Settings → Endpoints → Advanced features**.
    2. Turn on **Microsoft Defender for Cloud Apps** so Defender for Endpoint forwards cloud app network signals.
    3. No traffic mirroring or proxy change is needed — signals come from the device, so coverage follows the device on and off the corporate network.
    4. Discovered data appears under the **Defender-managed endpoints** continuous report, pairing **device context with the username**.

=== "Continuous — log collector"

    1. Go to **Settings → Cloud Apps → Cloud Discovery → Automatic log upload**.
    2. On the **Data sources** tab, add each firewall/proxy as a data source with its vendor and receiver type.
    3. On the **Log collectors** tab, create a collector and note the generated Docker `run` command.
    4. Deploy the collector container on a host meeting the requirements: **250 GB disk, 2 CPU cores, 4 GB RAM**, with the Defender for Cloud Apps IP ranges allowed outbound. Azure Kubernetes Service is also supported for `Syslog-tls` receivers.
    5. Point the firewall/proxy at the collector over **Syslog** or **FTP**. Syslog files upload once they exceed 40 KB; FTP files upload on transfer completion.
    6. Split traffic across multiple collectors if you exceed **50 GB per hour**.

### Validate

1. Open **Cloud apps → Cloud discovery → Discovered apps** and confirm apps, users, IP addresses, and traffic volumes are populated for the report you created.
2. Switch the report selector to your **continuous report** and confirm new data keeps arriving day over day — a collector that stops sending alerts you after **48 hours**.
3. Drill into one app: check **Users**, **IP addresses**, **Subdomains**, and the **risk score**, and confirm usernames are anonymized (or not) as you decided.
4. Cross-check the top discovered app against something you know to be true — a sanctioned CRM or storage app — to prove the parser mapped your log fields correctly.

!!! success "What 'good' looks like"
    The discovered apps dashboard lists apps you did not know existed, attributed to real users and devices, and a continuous report keeps refreshing without manual uploads.

---

## Use case 2 — App governance and sanctioning

*Three separate file-sync apps show up in discovery. Score them against the catalog, keep the one that already meets your compliance bar, tag the other two unsanctioned, and let Defender for Endpoint block them on managed devices automatically.*

### Preconfig

Discovery data from Use case 1. For automatic blocking you also need Defender for Endpoint with **cloud-delivered protection** and **network protection in block mode** turned on, and the **Microsoft Defender Browser Protection** add-on installed in any non-Microsoft browsers.

### Configure

=== "Assess with the catalog"

    1. Go to **Cloud apps → Cloud app catalog**.
    2. Filter by **Browse by category** (for example, *Cloud storage*, *CRM*, or *Generative AI*).
    3. Turn on **Advanced filters** and screen for the attributes your policy actually requires, for example:
        - **Compliance risk factor → SOC 2 → equals → Yes**
        - **Compliance risk factor → ISO 27001 → equals → Yes**
        - **Security risk factor → Data-at-rest-encryption method → does not equal → Not supported, NA**
        - **Security risk factor → User audit trail → equals → Yes**
    4. Expand an app to see how each of the 90+ risk factors contributed to its **0–10** score; hover the **i** icon on a factor for its definition.
    5. If your organization weights risk differently, go to **Settings → Cloud Apps → Cloud Discovery → Score metrics** and change the **Importance** of individual fields or whole categories.
    6. To adjust a single app without changing the model, use **Override app score** and record the business justification in an **App note**.

=== "Sanction and unsanction"

    1. In **Cloud discovery → Discovered apps** (or the catalog), select the three dots at the end of an app's row.
    2. Choose **Sanctioned** for approved apps and **Unsanctioned** for apps you want to remove.
    3. If the tenant uses **Defender for Endpoint**, unsanctioned apps are **blocked automatically** on onboarded devices. You can scope blocking to specific device groups, or switch to **warn and educate** instead of hard block.
    4. If you use a supported secure web gateway (Zscaler, iboss, Corrata, Menlo, Open Systems), blocking flows through that integration instead.
    5. For any other appliance: **Actions → Generate block script**, choose the appliance type, and import the generated file.
    6. Apps that are onboarded to the inline proxy or connected via an app connector are automatically shown as sanctioned in Cloud Discovery.

=== "Automate with a discovery policy"

    1. Go to **Cloud apps → Policies → Policy management** and create an **App discovery policy**.
    2. Apply the **New risky app** template.
    3. Under **App matching all of the following**, set the **Risk score** slider and compliance risk factors to your threshold, and optionally add a **Daily traffic** condition so trivial usage doesn't alert.
    4. Under **Governance**, select **Tag app as unsanctioned** so matching apps are blocked automatically.
    5. For the "approved alternative" pattern, tag your business-ready apps with a **custom app tag** first, then add an **App tag** filter to the policy so only replacements for sanctioned apps alert.

### Validate

1. Filter **Discovered apps** by the **Unsanctioned** tag and confirm your three apps are listed.
2. From a device onboarded to Defender for Endpoint, browse to an unsanctioned app — expect a block page (or the warn-and-educate prompt if you chose that mode).
3. Confirm business-critical Microsoft services are still reachable — Defender for Cloud Apps refuses to block a defined set of services including Microsoft Intune, Microsoft Purview, and Microsoft Entra Permissions Management.
4. Trigger the discovery policy by letting a new high-risk app appear, and confirm the alert fires **and** the unsanctioned tag is applied automatically.

!!! warning "Last write wins"
    If a manual sanction/unsanction conflicts with a governance action from a discovery policy, **the last operation applied takes precedence**. Decide whether humans or policies own the tag, and be consistent.

---

## Use case 3 — Connect apps with API connectors

*You own the tenant, so stop guessing from logs: connect Microsoft 365 and your primary third-party SaaS app by API to see who shared what with whom — and gain the ability to suspend a user or unshare a file without leaving the Defender portal.*

### Preconfig

For **Microsoft 365**: at least one assigned Microsoft 365 licence, an admin account with an appropriate role (for example **Application Administrator** or **Cloud Application Administrator**) to enable file monitoring, **auditing enabled in Microsoft Purview**, and **Exchange mailbox audit logging** turned on. For the third-party app: an admin or account-owner login in that app, and its API allow-listed to the Defender for Cloud Apps IP ranges.

### Configure

=== "Microsoft 365"

    1. In the Defender portal, go to **Cloud apps → Connected apps** (or **Settings → Cloud Apps → Connected apps → App Connectors**).
    2. Select **Connect an app → Microsoft 365**.
    3. Select the components to monitor and grant consent with an account holding the required Entra role.
    4. Wait for the initial scan. Defender for Cloud Apps scans permissions, then users, then activities and files — activities begin appearing early, but the **first full scan can take hours** on a large tenant.
    5. Leave **Security recommendations** turned on for the instance so SSPM data flows to Secure Score (Use case 7).

=== "Third-party SaaS"

    1. Select **Connect an app** and choose the app — Defender for Cloud Apps ships API connectors for **Salesforce, Box, Dropbox, Google Workspace, AWS, GCP, Azure, ServiceNow, Okta, OneLogin, Workday, GitHub, Atlassian, Slack, Webex, Zendesk, Zoom, Smartsheet, Miro, Mural, Egnyte, DocuSign, NetDocuments, Citrix ShareFile, Asana, and Workplace by Meta**.
    2. Follow the app-specific wizard — each provider has its own consent flow and required scopes (for example, Salesforce user and file visibility depends on **Salesforce Shield**; Zoom SSPM requires `account:read:admin`, `chat_channel:read:admin`, and `user:read:admin`).
    3. Name the instance clearly. **Multi-instance is supported for API-connected apps** (for example, one Salesforce instance for Sales and one for Marketing) — but **not** for Microsoft 365 or Azure.
    4. Check what the connector actually gives you before you design policies around it: account and activity visibility, user governance, app-permission visibility and revocation, DLP scanning, sharing control, file governance, and label application vary by app.

=== "What connectors unlock"

    | Capability | What it gives you |
    |---|---|
    | Account information | Users, groups, status, privileges |
    | Audit trail | User, admin, and sign-in activities feeding activity and anomaly policies |
    | Account governance | Suspend user, require sign-in again, revoke passwords |
    | App permissions | Visibility into issued OAuth tokens — and the ability to revoke them |
    | Data scan | Periodic scan every **12 hours** plus near-real-time scan on change |
    | Data governance | Quarantine files, remove sharing, overwrite files |
    | SSPM | Security configuration recommendations in Secure Score |

### Validate

1. On the **Connected apps** page, confirm the connector status is **Connected** with a recent successful sync, and no permission errors.
2. Open **Cloud apps → Activity log**, filter by the new app, and confirm sign-in and file activities are arriving with real user names.
3. Open **Assets → Identities** and confirm a pilot user's page now aggregates activity from **both** connected apps.
4. Open the instance drawer on the **App Connectors** page and confirm **Security recommendations** is **On**.

---

## Use case 4 — Information protection with file policies and sensitivity labels

*A pilot user shares a spreadsheet full of card numbers with "Anyone with the link". Detect it by content, not by filename, then remove the public link and stamp the file with a Purview sensitivity label so protection travels with it.*

!!! warning "File policies retire on 6 January 2027"
    Build this use case to learn how content inspection and governance actions behave — but plan the migration. Microsoft's guidance is to move detection and response to **Microsoft Purview DLP policies** and labelling to **Purview auto-labeling policies**. The **Files** page was already deprecated on 1 September 2024. See [Migrate file policies to Microsoft Purview](https://learn.microsoft.com/defender-cloud-apps/migrate-file-policies-to-purview).

### Preconfig

The **Microsoft 365 app connector** from Use case 3, sensitivity labels **created and published** in Microsoft Purview with a scope including **Files & emails**, and the sample file from [lab data](#generate-lab-data) uploaded and shared publicly. First-time file policy creation needs Microsoft Entra **Service Principal** permissions.

### Configure

=== "Enable Purview integration"

    1. Go to **Settings → Cloud Apps → Information Protection → Microsoft Information Protection**.
    2. Select **Automatically scan new files for sensitivity labels from Microsoft Information Protection and content inspection warnings**.
    3. If you don't want to act on labels applied by other tenants, also select **Only scan files for Microsoft Information Protection sensitivity labels and content inspection warnings from this tenant**.
    4. Defender for Cloud Apps refreshes the tenant label list **hourly** and queues new or modified files for scanning.

=== "Create the file policy"

    1. Go to **Cloud apps → Policies → Policy management → Information protection** tab.
    2. Select **Create policy → File policy**, name it (for example *Public sharing of payment data — pilot*), set a **Policy severity**, and leave **Category** as **DLP**.
    3. Build the filter — be restrictive, because narrow filters run faster and produce fewer false positives:
        - **App** equals *Microsoft SharePoint Online* / *OneDrive for Business*
        - **Access level** equals **Public** (and **Public with a link**)
        - **Apply to** → *selected folders* if you want to pilot on one library only
        - **Select user groups** → *file owners from selected user groups* → **MDA Pilot - Cloud Apps**
    4. Under **Content inspection method**, choose **Data Classification Services**, select the **Credit Card Number** information type, and set a **minimum number of violations** (for example 1 for the lab, 10 in production).
    5. Under **Alerts**, turn on **Create an alert for each matching event** and set a **daily alert limit**.
    6. Under **Governance**, start with **Remove public access** (and **Notify file owner**). Add **Apply sensitivity label** only after you've reviewed matches.
    7. Use **Edit and preview results** to see exactly which files match *before* you save.

=== "Apply labels"

    - **Automatically**, as a file policy governance action: **Apply sensitivity label** → choose a published label. Supported in **Box, Google Workspace, SharePoint Online, and OneDrive** for **docx/xlsx/pptx/pdf** files up to **30 MB**, with a limit of **100 apply-label actions per app, per tenant, per day**.
    - Only the governance action of the **first triggered policy** is guaranteed to apply — a second file policy can't overwrite a label another policy applied.
    - Defender for Cloud Apps can override an unprotected label applied elsewhere, but **can't remove** a label that carries protection, can't read password-protected files, and can't label files in libraries that **require checkout**.

### Validate

1. Open the policy and select **View policy matches** — your sample file should appear, with the violation masked (only the last four characters can be unmasked, and only if you chose that option).
2. Open the match, review **Collaborators** to see who had access, and confirm the governance action ran.
3. Back in SharePoint, confirm the **Anyone with the link** sharing has been removed and the file owner received the notification.
4. If you enabled labelling, open the `.docx` copy and confirm the sensitivity label is applied — note that Defender for Cloud Apps does **not** add visual markings such as headers, footers, or watermarks.
5. Check the **History** tab of the file policy report for a rolling view of matches over the last six months.

!!! tip "Consolidate, don't proliferate"
    You're limited to 50 file policies. Combine rules for the same service into a single policy, and avoid the **Reset results and apply actions again** checkbox in production — it forces a full rescan of everything in scope.

---

## Use case 5 — Conditional Access app control

*Contractors need SharePoint from their own laptops. Let them in and let them read — but block the download of anything labelled Confidential, and block native desktop clients entirely so nobody can slip around the proxy.*

### Preconfig

**Microsoft Entra ID P1** in addition to Defender for Cloud Apps, plus a Microsoft Entra **Conditional Access** policy that routes the target apps to Defender for Cloud Apps. Microsoft Entra ID apps are **onboarded automatically**; apps behind a non-Microsoft IdP must be onboarded manually. Confirm the app presents a **full certificate chain** and that the Defender for Cloud Apps IP ranges are allowed through your firewall.

!!! warning "Don't accidentally block the proxy"
    Conditional Access app control signs users in through the Entra enterprise application **Microsoft Defender for Cloud Apps – Session Controls**. If any Conditional Access policy blocks that application, protected apps become unreachable. Exclude it from blocking policies, and include it in location-based policies so they evaluate correctly.

### Configure

=== "1. Route traffic (Entra)"

    1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least **Conditional Access Administrator**.
    2. Go to **Entra ID → Conditional Access → Policies → New policy** and give it a standards-compliant name.
    3. **Assignments → Users or workload identities**: include **All users**, and **exclude your break-glass accounts**.
    4. **Target resources → Resources (formerly cloud apps)**: **Select resources** and choose the apps to protect.
    5. **Conditions**: add the conditions you want (for example, **Device state** = unmanaged, or a named location).
    6. **Access controls → Session**: select **Use Conditional Access App Control**.
    7. Create the policy in **Report-only**, review the impact, then flip **Enable policy** to **On**.

=== "2. Access policy"

    *Access policies allow or block sign-in outright, and work on any device — including native mobile and desktop clients.*

    1. In the Defender portal, go to **Cloud apps → Policies → Policy management → Conditional Access** tab.
    2. Select **Create policy → Access policy**, name it (for example *Block native clients for contractors*), and keep **Category** = **Access control**.
    3. Under **Activities matching all of the following**, filter on **App**, **Client app** (browser vs mobile/desktop), **Device**, **IP address**, **Location**, **Registered ISP**, **User**, or **User agent tag** (for example, outdated browsers).
    4. Set the action to **Monitor** first. Switch to **Block** — with a custom block message — once you've confirmed who it would have caught.
    5. Configure alerting, then create the policy.

    !!! tip "Block native clients on purpose"
        Session controls only apply to browser sessions. Blocking native client access with an access policy is what stops users from bypassing your session policy by opening the desktop app.

=== "3. Session policy"

    *Session policies allow the session, then monitor and limit what happens inside it.*

    1. **Create policy → Session policy** and pick a template, or configure manually.
    2. Choose a **Session control type**:
        - **Monitor only** — log activity, change nothing (always start here)
        - **Block activities** — block specific activities such as print, cut/copy, paste, send, or share
        - **Control file download (with inspection)**
        - **Control file upload (with inspection)**
    3. Under **Activities matching all of the following**, filter on **App**, **Device**, **IP address**, **Location**, **User**, or **User agent tag**. Use **Edit and preview results** to see what would match.
    4. For download/upload control, add a **Files matching all of the following** filter — **Sensitivity label**, **File name**, **Extension**, or **File size** — and choose an inspection method such as **Data Classification Services** or **malware**.
    5. Choose the **Action**:
        - **Audit** — explicitly allow and monitor
        - **Block** — block the transfer, optionally notifying the user by email with a custom message
        - **Protect** — apply a sensitivity label or custom permissions on download, or require step-up authentication
    6. Optionally select **Always apply the selected action even if the data cannot be scanned**.
    7. Configure alerts and create the policy. There is **no limit** on the number of session policies.

### Validate

1. Sign **out** of all existing sessions, then sign back in as a pilot user from an **unmanaged** device — re-authentication is what puts the session under proxy control.
2. In **Microsoft Edge**, confirm the **lock icon** in the address bar indicating in-browser protection. In other browsers, confirm the URL is suffixed with `.mcas.ms` (for example `myapp.com.mcas.ms`).
3. Attempt to download a file matching your filter and confirm the block, protect, or audit outcome you configured — including the custom user message.
4. Attempt to sign in with the **native desktop or mobile client** and confirm your access policy blocks it.
5. In **Cloud apps → Activity log**, filter by **access control** and **session control** and confirm the session activities were logged.
6. Test from both **managed and unmanaged** devices, and from mobile and desktop, so you know exactly which paths are covered.

!!! note "App level, not file level"
    Conditional Access app control policies apply at the **application** level. You can't exempt an individual file from a session policy — use file filters and sensitivity labels to express the exception instead.

---

## Use case 6 — Threat detection and alert triage

*A user signs in from Jakarta and, eleven minutes later, from Amsterdam — then an OAuth app nobody recognizes starts reading mailboxes. Turn on the detections that catch both, and give the SOC a triage routine that fits into a daily rhythm.*

### Preconfig

At least one **app connector** (Use case 3), **IP address ranges** tagged for your corporate egress and VPN, and **app governance** turned on. Connect the **Microsoft 365 connector** before relying on app governance detections — it's what gives you activity and resource detail for OAuth apps in advanced hunting.

### Configure

=== "Anomaly detection"

    1. Go to **Cloud apps → Policies → Policy management → Threat detection**.
    2. The built-in anomaly detection policies are **on by default** and need no tuning to start. They provide out-of-the-box UEBA and machine learning, including impossible travel, activity from a **TOR IP address**, **anonymous proxy activity**, **successful logon from a suspicious IP address**, **activity from an infrequent country/region**, **multiple failed login attempts**, **activity performed by a terminated user**, ransomware-related uploads, suspicious inbox forwarding and manipulation rules, and *unusual activities by user* (multiple file download, file share, file deletion, impersonated activity, administrative activity).
    3. Open **Impossible travel** and set the **sensitivity** slider:
        - **Low** — system, tenant, **and** user suppressions (quietest; start here)
        - **Medium** — system and user suppressions
        - **High** — system suppressions only (noisiest)
    4. Scope noisy policies to a group — for example, exclude frequent business travellers from impossible travel.
    5. Under **Governance actions**, attach automated remediation per connected app (for example, **Suspend user** or **Require user to sign in again**).

    !!! note "Migrated detections"
        Several classic policies were disabled and migrated to a newer dynamic model with new names (for example, *Activity from anonymous IP addresses* became **Activity from a TOR IP address** and **Anonymous proxy activity**). If you had governance actions or email notifications on the old policy, re-enable them on the new one under **Policy management**.

=== "Activity policies"

    1. **Policy management → Create policy → Activity policy**.
    2. Set **Activity type** to the actions you care about — **View**, **Download**, **Access**, **Modify**, **Share**.
    3. Add context filters, for example **Location** *does not equal* the countries/regions you operate in, or an IP address tag.
    4. Under **Governance**, add the response — for example **Suspend user** (availability varies by connected app).
    5. Create the policy and let it run in alert-only mode before enabling automated governance.

=== "OAuth apps and app governance"

    1. Turn app governance on at **Settings → Cloud apps → App governance → Service status**. It's included in the Defender for Cloud Apps licence — no add-on required.
    2. Review **Cloud apps → App governance** for all non-Microsoft OAuth apps registered on **Microsoft Entra ID, Google, and Salesforce**, including who consented and what permissions were granted. Use the **Permissions** tab to see both Graph and non-Graph API permissions.
    3. On the **Policies** tab, select **Create policy** and apply the built-in templates:
        - **Usage** — *Unused app*, *New app with high data usage*, *Increase in users*
        - **Permissions** — *Overprivileged app*, *New highly privileged app*, *New app with non-Graph API permissions*
        - **Certification** — publisher and certification-based checks
    4. Build a **Custom policy** where the templates don't fit, using conditions such as **Publisher verified**, **Highly privileged**, **Overprivileged**, **Non-Graph API permissions**, **Data usage**, **API access**, or their trend variants.
    5. For classic **OAuth app policies** (Google Workspace, Microsoft 365, Salesforce), create one with **Permission level = High** and **Community use = Rare**, and set the action to **Revoke app**.

=== "Triage routine"

    1. **Daily**, in the Defender portal: review **Incidents & alerts**, then **Cloud apps → Policies → Policy management → Threat Detection**, then **Cloud apps → OAuth apps**.
    2. **Daily**, review Conditional Access app control alerts and filter the **Activity log** by source, access control, and session control.
    3. **Weekly**, review **Secure Score** for SSPM recommendations (Use case 7).
    4. When dismissing or resolving an alert, always **send feedback with the reason** — it tunes the detection engine and reduces future false positives.

### Validate

1. Confirm your corporate egress ranges appear under **Settings → Cloud Apps → IP address ranges** and are tagged.
2. Trigger a benign detection — for example, have a pilot user sign in through a VPN exit in a country you don't operate in — and confirm the alert lands in **Incidents & alerts** in the Defender portal, correlated with the identity.
3. Confirm an app governance policy fires on a test app registration with high permissions, and that the alert names the consenting user and the granted permissions.
4. Run an advanced hunting query over `CloudAppEvents` to confirm cloud app telemetry is queryable alongside endpoint and identity data:

    ```kusto
    // Cloud app activity for a pilot user, including access/session control source.
    CloudAppEvents
    | where Timestamp > ago(7d)
    | where AccountDisplayName has "pilot"
    | project Timestamp, Application, ActionType, AccountDisplayName, IPAddress, AuditSource
    | order by Timestamp desc
    ```

5. Resolve one alert with feedback and confirm it disappears from the open queue.

---

## Use case 7 — SaaS Security Posture Management and GenAI governance

*Your Salesforce tenant allows sign-in without MFA and your users are pasting product roadmaps into a consumer AI chatbot. Fix the first from Secure Score, and bring the second under a discovery policy that names the approved alternative.*

### Preconfig

At least one **app connector** (Use case 3) with **Security recommendations** turned on. SSPM recommendations surface in **Microsoft Security Exposure Management**; in US government clouds (GCC, GCC High, DoD) consume them via **Microsoft Secure Score** instead. For GenAI blocking, Defender for Endpoint must be configured as in Use case 2.

### Configure

=== "Turn on SSPM"

    1. Go to **Settings → Cloud Apps → Connected apps → App Connectors**.
    2. Filter to the app instance, open the instance drawer, and check whether **Security recommendations** is **On**.
    3. If it's **Off**, select the ellipsis (**...**) → **Turn on Security recommendations**.
    4. Repeat per instance — with multiple instances of the same app (for example several AWS or Okta tenants), each is configured and filtered separately.
    5. Recommendations are based on Microsoft benchmarks, industry standards such as **CIS**, and each vendor's own best practice, and can take time to populate.

=== "Remediate recommendations"

    1. Go to **Secure Score → Recommended actions** in the Defender portal and group or filter by **Product** (and by app instance where relevant).
    2. Select a recommendation and open the **Implementation** tab for the step-by-step remediation guide — for example, *Enable multifactor authentication*, *Enable session timeout for web users*, or *Enforce end-to-end encryption*.
    3. Work the **SaaS Security Initiative** first — it consolidates the highest-impact SaaS metrics. SSPM recommendations also appear under the **CIS Microsoft 365 Foundations Benchmark**, **Ransomware Protection**, **Identity Security**, **Business Email Compromise**, and **Zero Trust (foundational)** initiatives.
    4. Use **attack paths** to see how an attacker could pivot through an OAuth application to high privilege in your Microsoft 365 environment, and remediate the chain rather than the single finding.

=== "Govern GenAI apps"

    1. Go to **Cloud apps → Cloud app catalog** and filter **Category** = **Generative AI**. Over a thousand generative-AI-related apps are catalogued with the same 90+ risk factors.
    2. Go to **Cloud apps → Cloud discovery → Discovered apps**, apply the same **Generative AI** category filter, and review who is using what.
    3. Tag apps **Sanctioned** or **Unsanctioned**. Unsanctioned apps are blocked automatically on Defender for Endpoint devices — or use **warn and educate** so users get a coaching prompt with the approved alternative instead of a dead end.
    4. Create an **App discovery policy** that alerts (and optionally auto-unsanctions) when a **new** Generative AI app appears, using risk score and users-per-day as conditions.
    5. Pair this with an **app governance policy** for AI apps that authenticate via OAuth, so an agent with mailbox permissions is treated as the data-access risk it is.
    6. Complete the picture with **Microsoft Purview DSPM for AI** for prompt-and-response data risk, and **Defender for Cloud CSPM** for AI workloads you build yourself.

### Validate

1. In **Secure Score → Recommended actions**, filter by the connected app and confirm recommendations appear for that product and instance.
2. Remediate one recommendation in the SaaS app itself, then confirm the recommendation moves to completed after the next refresh.
3. Filter **Cloud discovery** by **Generative AI** and confirm the apps you unsanctioned are tagged and blocked on a managed device.
4. Confirm your new-GenAI-app discovery policy fires by letting a new AI app appear in discovery data.
5. Open the **SaaS Security Initiative** page and confirm your metric score moved after remediation.

## Extensibility

- **Microsoft Defender XDR** — Defender for Cloud Apps alerts flow into the Defender portal's incident and alert queues and correlate with endpoint, identity, and email signals. See the [Defender for Endpoint lab](endpoint.md) and the [Defender for Identity lab](identity.md).
- **Microsoft Defender for Endpoint** — supplies Cloud Discovery data with device context and enforces app blocking through network protection, on and off the corporate network.
- **Microsoft Purview Information Protection** — sensitivity labels are read, filtered on, and applied by Defender for Cloud Apps file and session policies. See the [Information Protection lab](../purview/data-security/information-protection/index.md).
- **Microsoft Purview DLP** — the strategic home for file-based data protection as file policies retire, and the enforcement point for non-Microsoft cloud app instances. See the [Data Loss Prevention lab](../purview/data-security/dlp/index.md).
- **Microsoft Security Exposure Management and Secure Score** — SSPM recommendations, initiatives, and OAuth attack paths.
- **Microsoft Sentinel / SIEM** — stream cloud app alerts and activities via the Defender XDR connector, or use a SIEM agent, for long-term retention and correlation.
- **Advanced hunting** — the `CloudAppEvents` table exposes cloud app activity, including `AuditSource` and `SessionData` columns for access and session control queries.
- **Secure web gateways** — Zscaler, iboss, Corrata, Menlo Security, and Open Systems integrate for discovery and automatic blocking of unsanctioned apps.
- **Non-Microsoft identity providers** — any IdP using interactive SAML 2.0 SSO can be onboarded to Conditional Access app control.

### Integration requirements

| Integration | Requirement |
|---|---|
| Conditional Access app control | Defender for Cloud Apps + **Microsoft Entra ID P1** + an Entra Conditional Access policy using **Use Conditional Access App Control** |
| Sensitivity label application | Microsoft Purview labels published (scope ≥ Files & emails) + **Information Protection for Office 365 – Premium** (`MIP_S_CLP2`) + Microsoft 365 app connector |
| SSPM recommendations | App connected via **app connector** with **Security recommendations** turned on |
| App governance | Defender for Cloud Apps licence; billing address outside a small set of excluded regions; Microsoft 365 connector recommended for hunting detail |
| Cloud Discovery via endpoints | **Defender for Cloud Apps + Defender for Endpoint** (or Microsoft 365 E5), with cloud-delivered and network protection enabled |
| Blocking unsanctioned apps | Defender for Endpoint in block mode, a supported SWG integration, or an exported block script |
| Microsoft 365 connector | Microsoft Purview **auditing enabled** + Exchange **mailbox audit logging** + an appropriate Entra admin role |
| Log collector | 250 GB disk, 2 CPU cores, 4 GB RAM, Defender for Cloud Apps IP ranges allowed; ≤ 50 GB/hour per collector |
| Advanced hunting over cloud apps | Microsoft Defender XDR with the `CloudAppEvents` table |

## Industry use cases

=== "Financial services"

    Prove to the regulator that customer data can't leave sanctioned channels: session policies that **block download of anything labelled Confidential to unmanaged devices**, file policies that strip public links from documents containing card or account numbers, and SSPM evidence that every connected SaaS app enforces MFA and session timeouts.

=== "Telecommunication"

    Subscriber data lives in a sprawl of CRM, ticketing, and field-service SaaS. Use API connectors to see cross-app sharing of MSISDN and identity documents, anomaly detections to catch **unusual multiple file download** by call-centre and outsourced agents, and access policies to keep partner staff in browser-only sessions.

=== "Public sector & SOE"

    Deliver an auditable Shadow IT register: continuous Cloud Discovery, a sanctioned/unsanctioned decision recorded per app with an **App note** carrying the justification, and Secure Score evidence against the **CIS Microsoft 365 Foundations Benchmark**. Anonymize discovery data where employee-privacy rules require it.

=== "Energy & resources"

    Contractors, joint-venture partners, and remote sites all touch the same document stores. Use access policies to require managed devices for engineering repositories, session policies to allow read-only access to drawings without download, and *activity from an infrequent country/region* detections across globally distributed operations.

=== "Manufacturing & conglomerates"

    Multiple business units bring their own SaaS. Connect each division's instance separately with **multi-instance connectors**, keep per-instance SSPM recommendations so one lagging BU is visible, and use app governance to control the OAuth integrations that plant systems bolt onto the corporate tenant.

## Change management & rollout

Defender for Cloud Apps touches every SaaS app your business runs on, so a careless rollout doesn't just create noise — it stops work. Sequence it so **visibility always precedes enforcement**: discover and score first, connect and monitor second, and only then block, quarantine, or restrict sessions. Every enforcement step below should have a named business owner who agreed to it.

| Phase | What you do | Who's affected | Move on when… |
|---|---|---|---|
| **1. Pilot** | Run Cloud Discovery in monitor mode, connect Microsoft 365 by API, and create access, session, and file policies scoped to the pilot group in **Monitor only** / alert-only. | Pilot group (10–50 mixed-role users) | 1–2 weeks with a clean discovered-apps picture and no unexplained policy matches |
| **2. Expand** | Add the highest-value third-party connectors, switch session policies from *Monitor only* to *Control file download*, unsanction the first apps that have a named approved alternative, and turn on app governance templates. | Departments, in waves | Blocked-app and blocked-download escalations are rare and resolved by process, not exceptions |
| **3. Tenant-wide** | Extend Conditional Access app control to all users for the protected apps, apply file policy governance actions tenant-wide, turn on SSPM for every connector, and enforce GenAI app decisions. | Everyone | SSPM recommendations trend upward and the unsanctioned list is stable |
| **4. Operate** | Daily alert and OAuth app triage, weekly Secure Score and SSPM review, quarterly re-scoring of the app catalog and re-validation of session policies against new app versions. | Ongoing | — |

!!! tip "Least-disruption levers"
    - **Start in a safe mode:** use **Monitor** before **Block** on access policies, **Monitor only** before **Control file download** on session policies, and alert-only before governance actions on file policies.
    - **Communicate first:** tell users what the `.mcas.ms` URL suffix and the Edge lock icon mean, and publish the approved alternative *before* you unsanction an app they rely on.
    - **Keep a rollback path:** Conditional Access policies can be set to **Report-only**, session and access policies can be disabled without deletion, and connectors can be disabled and re-enabled — keep the connection details, you'll need them.
    - **Log the change:** record the app, the policy, the scope, and the business owner who approved each unsanction or block in your change-management system.

## Summary & golden rules

- **Discover before you enforce.** Cloud Discovery and the risk score are cheap and non-disruptive; blocking without a named alternative is what breaks trust with the business.
- **Match the deployment mode to the question.** Logs tell you *what apps exist*, API connectors tell you *what happened inside apps you own*, and the reverse proxy is the only way to control a *live session*.
- **Plan for the file-policy retirement.** File policies end on **6 January 2027** — build new file-based data protection in **Microsoft Purview DLP and auto-labeling** and treat Defender for Cloud Apps file policies as a bridge.
- **Tune before you automate.** Tag your IP ranges, set anomaly sensitivity low, send feedback on every dismissed alert, and only then attach governance actions such as **Suspend user** or **Revoke app**.

## Sources

- [Microsoft Defender for Cloud Apps overview](https://learn.microsoft.com/defender-cloud-apps/what-is-defender-for-cloud-apps)
- [Get started with Microsoft Defender for Cloud Apps](https://learn.microsoft.com/defender-cloud-apps/get-started)
- [Microsoft Defender for Cloud Apps in the Microsoft Defender portal](https://learn.microsoft.com/defender-xdr/microsoft-365-security-center-defender-cloud-apps)
- [Cloud app discovery overview](https://learn.microsoft.com/defender-cloud-apps/set-up-cloud-discovery)
- [Create snapshot cloud discovery reports](https://learn.microsoft.com/defender-cloud-apps/create-snapshot-cloud-discovery-reports)
- [Configure automatic log upload for continuous reports (log collector)](https://learn.microsoft.com/defender-cloud-apps/discovery-docker)
- [Integrate Microsoft Defender for Endpoint with Defender for Cloud Apps](https://learn.microsoft.com/defender-cloud-apps/mde-integration)
- [Govern discovered apps using Microsoft Defender for Endpoint](https://learn.microsoft.com/defender-cloud-apps/mde-govern)
- [Cloud discovery data anonymization](https://learn.microsoft.com/defender-cloud-apps/cloud-discovery-anonymizer)
- [Find your cloud app and calculate risk scores](https://learn.microsoft.com/defender-cloud-apps/risk-score)
- [Govern discovered apps in Microsoft Defender for Cloud Apps](https://learn.microsoft.com/defender-cloud-apps/governance-discovery)
- [Create cloud discovery policies](https://learn.microsoft.com/defender-cloud-apps/policies-cloud-discovery)
- [Connect apps to get visibility and control (app connectors)](https://learn.microsoft.com/defender-cloud-apps/enable-instant-visibility-protection-and-governance-actions-for-your-apps)
- [How Defender for Cloud Apps helps protect your Microsoft 365 environment](https://learn.microsoft.com/defender-cloud-apps/protect-office-365)
- [File policies in Microsoft Defender for Cloud Apps](https://learn.microsoft.com/defender-cloud-apps/data-protection-policies)
- [Migrate file policies to Microsoft Purview](https://learn.microsoft.com/defender-cloud-apps/migrate-file-policies-to-purview)
- [Integrate with Microsoft Purview for information protection](https://learn.microsoft.com/defender-cloud-apps/azip-integration)
- [Tutorial: Automatically apply sensitivity labels from Microsoft Purview Information Protection](https://learn.microsoft.com/defender-cloud-apps/use-case-information-protection)
- [Commonly used information protection policies](https://learn.microsoft.com/defender-cloud-apps/policies-information-protection)
- [Conditional Access app control in Microsoft Defender for Cloud Apps](https://learn.microsoft.com/defender-cloud-apps/proxy-intro-aad)
- [Use Defender for Cloud Apps Conditional Access app control](https://learn.microsoft.com/defender-cloud-apps/conditional-access-app-control-how-to-overview)
- [Create Defender for Cloud Apps access policies](https://learn.microsoft.com/defender-cloud-apps/access-policy-aad)
- [Create Defender for Cloud Apps session policies](https://learn.microsoft.com/defender-cloud-apps/session-policy-aad)
- [Create Defender for Cloud Apps anomaly detection policies](https://learn.microsoft.com/defender-cloud-apps/anomaly-detection-policy)
- [Activity policies](https://learn.microsoft.com/defender-cloud-apps/user-activity-policies)
- [OAuth app policies](https://learn.microsoft.com/defender-cloud-apps/app-permission-policy)
- [App governance in Microsoft Defender for Cloud Apps](https://learn.microsoft.com/defender-cloud-apps/app-governance-manage-app-governance)
- [Turn on app governance](https://learn.microsoft.com/defender-cloud-apps/app-governance-get-started)
- [Create and manage OAuth app policies](https://learn.microsoft.com/defender-cloud-apps/app-governance-app-policies-create)
- [SaaS security posture management (SSPM) overview](https://learn.microsoft.com/defender-cloud-apps/posture-overview)
- [SaaS Security Initiative](https://learn.microsoft.com/defender-cloud-apps/saas-security-initiative)
- [Governing connected apps (governance actions)](https://learn.microsoft.com/defender-cloud-apps/governance-actions)
- [Best practices for protecting your organization with Defender for Cloud Apps](https://learn.microsoft.com/defender-cloud-apps/best-practices)
- [Daily operational guide](https://learn.microsoft.com/defender-cloud-apps/ops-guide/ops-guide-daily)
- [Weekly operational guide](https://learn.microsoft.com/defender-cloud-apps/ops-guide/ops-guide-weekly)
- [Configure admin access in Defender for Cloud Apps](https://learn.microsoft.com/defender-cloud-apps/manage-admins)
- [Scoped deployment](https://learn.microsoft.com/defender-cloud-apps/scoped-deployment)
- [Network requirements](https://learn.microsoft.com/defender-cloud-apps/network-requirements)
- [Differences between Defender for Cloud Apps and Microsoft 365 Cloud App Security](https://learn.microsoft.com/defender-cloud-apps/editions-cloud-app-security-o365)
- [Microsoft Defender service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description)
- [Pilot and deploy Microsoft Defender for Cloud Apps](https://learn.microsoft.com/defender-xdr/pilot-deploy-defender-cloud-apps)
- [Manage generative AI apps for your organization](https://learn.microsoft.com/microsoft-365/copilot/manage-generative-ai-apps)
- [Discover AI apps and data](https://learn.microsoft.com/security/security-for-ai/discover)
