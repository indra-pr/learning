---
title: Defender for Office 365
description: >-
  Microsoft Defender for Office 365 — protect email and collaboration against
  phishing, malware, and business email compromise with preset policies,
  Safe Links, Safe Attachments, submissions, attack simulation, and AIR.
---

# Defender for Office 365

*Protect email, Teams, SharePoint, and OneDrive against phishing, malware, and business email compromise — configured, validated, and rolled out, all on this page.*

## Lab details

| Level | Audience | Estimated time | What you'll build |
|---|---|---|---|
| 200 · Intermediate | Security administrator / Exchange administrator | ~3.5–4.5 hrs (all 8 surfaces) | A complete Defender for Office 365 baseline: preset policies, anti-phishing, Safe Attachments, Safe Links, anti-spam, user reporting, attack simulation, and automated response |

!!! info "Complexity: Medium · Est. time: ~3.5–4.5 hrs total (all 8 surfaces) · ~30 min for the first protected pilot group"
    Turning on **preset security policies** takes minutes. The time goes into scoping pilot groups, tuning impersonation and allow/block lists, and validating that legitimate mail still flows.

!!! warning "Plan 1 vs Plan 2"
    Use cases 1–6 are available with **Defender for Office 365 Plan 1**. Use cases 7–8 (**Attack simulation training**, **Threat Explorer / AIR / advanced hunting**) require **Plan 2** (included in Microsoft 365 E5).

## Why this matters

Email remains the most common entry point for attacks. Exchange Online Protection blocks known-bad mail, but **credential phishing, impersonation, and weaponized links that are clean at delivery time** need behavioral analysis, detonation, and time-of-click protection. Defender for Office 365 adds that layer — and feeds every detection into the same incident queue as your endpoint and identity alerts.

## Overview video

<div class="video-embed">
<iframe src="https://www.youtube-nocookie.com/embed/idqTS6-_2t8" title="Microsoft Mechanics: Advanced Threat Protection in Office 365" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p class="video-caption"><strong>▶ Watch — Advanced Threat Protection in Office 365</strong><br>Microsoft Mechanics · 11:11 — A walkthrough of the protection layers this lab configures: Safe Attachments detonation, Safe Links time-of-click rewriting, anti-phishing and impersonation analysis, and the reporting that shows you what was blocked and why.</p>

## Introduction

**Microsoft Defender for Office 365** safeguards your organization against malicious threats posed by **email messages, links (URLs), and collaboration tools** including Microsoft Teams, SharePoint Online, and OneDrive for Business. It layers on top of **Exchange Online Protection (EOP)**, which every Microsoft 365 mailbox already has.

```mermaid
flowchart LR
    M[Inbound message] --> EOP["EOP<br/>edge · anti-malware · anti-spam · anti-phishing"]
    EOP --> MDO["Defender for Office 365<br/>Safe Attachments detonation · Safe Links rewrite<br/>impersonation & mailbox intelligence"]
    MDO --> D[Delivery decision]
    D --> INB[Inbox]
    D --> JUNK[Junk / Quarantine]
    INB -.click time.-> SL[Safe Links re-check]
    INB -.post-delivery.-> ZAP["ZAP<br/>zero-hour auto purge"]
    ZAP --> AIR[Automated investigation & response]
```

!!! tip "Layered, not either/or"
    EOP handles **known** bad. Defender for Office 365 handles **unknown and targeted** bad — detonation, impersonation analysis, and time-of-click protection — plus post-delivery remediation.

## Core concepts

| Term | What it means |
|---|---|
| **EOP** | Exchange Online Protection — the always-on filtering stack (anti-malware, anti-spam, anti-phishing, connection filtering) |
| **Preset security policies** | Microsoft-managed **Standard** and **Strict** profiles that apply recommended settings for all EOP + Defender policies |
| **Safe Attachments** | Detonates attachments in a sandbox before delivery; also protects SharePoint, OneDrive, and Teams files |
| **Safe Links** | Rewrites and re-checks URLs **at time of click** in mail, Teams, and Office apps |
| **Impersonation protection** | Detects lookalike users and domains (user impersonation, domain impersonation, mailbox intelligence) |
| **Spoof intelligence** | Distinguishes legitimate from malicious spoofed senders using SPF/DKIM/DMARC and sending history |
| **ZAP** | Zero-hour auto purge — retroactively moves delivered mail that is later found malicious |
| **AIR** | Automated investigation and response — auto-investigates alerts and proposes/executes remediation |
| **Tenant Allow/Block List** | Tenant-scoped overrides for senders, domains, URLs, files, and IPs |
| **Threat Explorer** | Near-real-time hunting and remediation view over email and collaboration data (Plan 2) |

## Prerequisites

=== "Licensing"

    - **Defender for Office 365 Plan 1** — Safe Attachments, Safe Links, anti-phishing (impersonation), real-time detections. Included in Microsoft 365 Business Premium.
    - **Defender for Office 365 Plan 2** — everything in Plan 1 plus **Threat Explorer**, **Attack simulation training**, **automated investigation and response (AIR)**, and advanced hunting. Included in **Microsoft 365 E5** / E5 Security.
    - EOP is included with every Exchange Online mailbox.
    - Confirm entitlements in the [Microsoft Defender service description](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description).

=== "Roles"

    - **Security Administrator** (Microsoft Entra) or membership in the **Organization Management** or **Security Administrator** role groups in Email & collaboration RBAC — to create and modify policies.
    - **Security Reader** — read-only review of policies, Explorer, and reports.
    - **Global Reader** — read-only across the tenant.
    - Attack simulation training requires the **Attack Simulator Administrator** or **Attack Simulator Payload Author** role.

=== "Scope & limits"

    - Policies apply to **recipients** (users, groups, domains); a user is matched by **one** policy of each type — priority decides which.
    - Preset security policies always take precedence over custom policies of the same type.
    - Safe Attachments for SharePoint, OneDrive, and Teams is a **tenant-wide** setting (not per-recipient).
    - Give configuration changes up to **30 minutes** to propagate through the service.

=== "Before you start"

    - Publish correct **SPF**, **DKIM**, and **DMARC** records for every sending domain — impersonation and spoof intelligence depend on them.
    - Identify a **pilot group** (10–50 users, mixed roles) and an **executive/VIP list** for impersonation protection.
    - Inventory legitimate **third-party senders** (marketing, ticketing, HR platforms) that may need allow entries.

## What you'll accomplish

By the end of this lab you will:

- [x] Apply **preset security policies** (Standard and Strict) to a pilot group
- [x] Configure **anti-phishing** with user and domain impersonation protection
- [x] Turn on **Safe Attachments** for mail and for SharePoint / OneDrive / Teams
- [x] Turn on **Safe Links** for mail, Teams, and Office apps
- [x] Tune **anti-spam** and **outbound spam** policies
- [x] Enable **user reporting**, **submissions**, and the **Tenant Allow/Block List**
- [x] Run an **attack simulation** campaign with training assignment (Plan 2)
- [x] Hunt and remediate with **Threat Explorer**, **AIR**, and **advanced hunting** (Plan 2)

## Use cases covered

Each use case is one way to implement Defender for Office 365, walked through as **preconfig → configure → validate**:

| # | Surface | What you configure | Time |
|---|---|---|---|
| 1 | **Preset security policies** | Standard/Strict profiles for a pilot group | ~30 min |
| 2 | **Anti-phishing policy** | Impersonation, mailbox intelligence, spoof intelligence | ~40 min |
| 3 | **Safe Attachments** | Detonation for mail + SharePoint/OneDrive/Teams | ~30 min |
| 4 | **Safe Links** | Time-of-click protection for mail, Teams, Office | ~30 min |
| 5 | **Anti-spam & outbound spam** | Inbound thresholds, bulk mail, outbound limits | ~30 min |
| 6 | **User reporting & Tenant Allow/Block List** | Report button, submissions, overrides | ~30 min |
| 7 | **Attack simulation training** (P2) | Phishing simulation + training assignment | ~45 min |
| 8 | **Threat Explorer, AIR & hunting** (P2) | Investigate, remediate, automate | ~45 min |

## Generate lab data

"Lab data" for Defender for Office 365 is a **pilot group**, a **VIP list**, and **safe test payloads**. The script below creates the groups; the test files use industry-standard, harmless test strings.

```powershell
# Create the pilot and VIP groups used throughout this lab (Exchange Online PowerShell).
Connect-ExchangeOnline -UserPrincipalName admin@contoso.onmicrosoft.com

# 1. Pilot group — receives Standard preset + custom policies first.
New-DistributionGroup -Name "MDO Pilot - Standard" -Alias "mdo-pilot-standard" -Type Security `
    -PrimarySmtpAddress "mdo-pilot-standard@contoso.onmicrosoft.com"

# 2. High-risk group — receives the Strict preset (executives, finance, HR).
New-DistributionGroup -Name "MDO Pilot - Strict" -Alias "mdo-pilot-strict" -Type Security `
    -PrimarySmtpAddress "mdo-pilot-strict@contoso.onmicrosoft.com"

Add-DistributionGroupMember -Identity "MDO Pilot - Standard" -Member "pilot1@contoso.onmicrosoft.com"
Add-DistributionGroupMember -Identity "MDO Pilot - Strict"   -Member "cfo@contoso.onmicrosoft.com"

# 3. Export the VIP list you will protect from user impersonation.
Get-Mailbox -Filter "Title -like '*Chief*' -or Title -like '*Director*'" |
    Select-Object DisplayName, PrimarySmtpAddress |
    Export-Csv .\mdo-vip-list.csv -NoTypeInformation

Write-Host "Pilot groups created and VIP list exported." -ForegroundColor Green
```

Safe, standard test payloads:

```powershell
# EICAR anti-malware test file (harmless industry-standard test string — NOT real malware).
# Your local antivirus will quarantine it; that is the expected behaviour.
$eicar = 'X5O!P%@AP[4\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*'
Set-Content -Path .\eicar-test.txt -Value $eicar -NoNewline

# GTUBE anti-spam test string — place it in the body of a test message.
$gtube = 'XJS*C4JDBQADN1.NSBN3*2IDNEN*GTUBE-STANDARD-ANTI-UBE-TEST-EMAIL*C.34X'
Set-Content -Path .\gtube-test.txt -Value $gtube -NoNewline
```

!!! warning "Test from outside the tenant"
    Internal mail between mailboxes in the same tenant skips most inbound filtering. Send test messages from an **external** mailbox (a personal account or a second test tenant) to exercise EOP and Defender policies.

## Recommended policy setup

!!! tip "Start with the presets, not with custom policies"
    Microsoft maintains **preset security policies** so you don't have to track every recommended setting. Use **Standard** for most users, **Strict** for high-risk users, and only build custom policies for exceptions you can justify.

| Setting | Recommended start |
|---|---|
| Baseline | **Standard preset** for all users |
| High-risk users | **Strict preset** for executives, finance, HR, IT admins |
| Custom policies | Only where a preset can't express the requirement |
| Impersonation protection | Protect **VIP users** + your own **accepted domains** + top partner domains |
| Safe Attachments action | **Block** (Standard/Strict presets do this) |
| Safe Links | On for **email, Teams, and Office apps**; do **not** let users click through |
| Quarantine policy | Standard preset default; allow end-user release for **spam**, admin-only for **malware/phish** |
| User reporting | On, routed to Microsoft **and** a reporting mailbox |

## Use case 1 — Preset security policies

*Give the pilot group Microsoft's **Standard** protection profile and the executive group the **Strict** profile, so every EOP and Defender policy is set to the current recommended values without hand-tuning a dozen policies.*

### Preconfig

The two groups from [lab data](#generate-lab-data), and **Security Administrator**. Note which custom policies already exist — presets take precedence over them.

### Configure

=== "Defender portal"

    1. Go to **[security.microsoft.com](https://security.microsoft.com)** → **Email & collaboration → Policies & rules → Threat policies → Preset security policies**.
    2. Under **Standard protection**, select **Manage protection settings**.
    3. **EOP protections apply to** → **Specific recipients** → add the group **MDO Pilot - Standard**.
    4. **Defender for Office 365 protections apply to** → the same group.
    5. Leave **impersonation protection** entries empty for now (Use case 2 covers them) → **Confirm**.
    6. Repeat for **Strict protection**, scoping it to **MDO Pilot - Strict**.

=== "PowerShell"

    ```powershell
    Connect-ExchangeOnline -UserPrincipalName admin@contoso.onmicrosoft.com

    # Scope the Standard preset (EOP + Defender rules) to the pilot group.
    New-EOPProtectionPolicyRule -Name "Standard Preset Security Policy" `
        -EOPProtectionPolicy "Standard Preset Security Policy" `
        -SentTo "mdo-pilot-standard@contoso.onmicrosoft.com"

    New-ATPProtectionPolicyRule -Name "Standard Preset Security Policy" `
        -SafeAttachmentPolicy "Standard Preset Security Policy" `
        -SafeLinksPolicy "Standard Preset Security Policy" `
        -SentTo "mdo-pilot-standard@contoso.onmicrosoft.com"

    # Check what is applied.
    Get-EOPProtectionPolicyRule | Format-Table Name, State, SentTo
    Get-ATPProtectionPolicyRule | Format-Table Name, State, SentTo
    ```

### Validate

1. Run the **[Configuration analyzer](https://learn.microsoft.com/defender-office-365/configuration-analyzer-for-security-policies)** (**Threat policies → Configuration analyzer**) and confirm pilot users show **no drift** from Standard/Strict.
2. From an external mailbox, send the **GTUBE** test message to a pilot user — it should be filtered as spam.
3. Send the **EICAR** test file to a pilot user — it should be blocked as malware and quarantined.

!!! success "What 'good' looks like"
    Configuration analyzer reports the pilot users as compliant with Standard (or Strict), test payloads are blocked, and no legitimate mail from your known senders is quarantined.

---

## Use case 2 — Anti-phishing policy (impersonation)

*Stop a "CFO" lookalike from asking Finance to change bank details — protect named executives and your own domains from user and domain impersonation, and let mailbox intelligence learn each user's normal correspondents.*

### Preconfig

The **VIP list** exported in [lab data](#generate-lab-data), your list of **accepted domains**, and the top partner domains you transact with.

### Configure

=== "Defender portal"

    1. **Threat policies → Anti-phishing → Create** (or edit the preset's impersonation entries).
    2. **Users to protect** → add up to **350** VIP entries (display name + email address).
    3. **Domains to protect** → turn on **Include domains I own**, and add **partner domains**.
    4. **Actions** → for impersonated **users/domains**: *Quarantine the message*; for **mailbox intelligence** impersonation: *Move to Junk* (Standard) or *Quarantine* (Strict).
    5. Turn on **Show first contact safety tip**, **user impersonation safety tip**, and **unauthenticated sender** indicators.
    6. **Spoof intelligence** → keep **Enable spoof intelligence** on; set the action for **unauthenticated senders**.
    7. Scope to recipients → **Submit**.

=== "PowerShell"

    ```powershell
    New-AntiPhishPolicy -Name "MDO Impersonation - Pilot" `
        -EnableTargetedUserProtection $true `
        -TargetedUsersToProtect "Ada Lovelace;cfo@contoso.com" `
        -EnableTargetedDomainsProtection $true `
        -TargetedDomainsToProtect "fabrikam.com" `
        -EnableOrganizationDomainsProtection $true `
        -EnableMailboxIntelligence $true `
        -EnableMailboxIntelligenceProtection $true `
        -TargetedUserProtectionAction Quarantine `
        -TargetedDomainProtectionAction Quarantine `
        -MailboxIntelligenceProtectionAction MoveToJmf `
        -EnableFirstContactSafetyTips $true `
        -EnableSpoofIntelligence $true

    New-AntiPhishRule -Name "MDO Impersonation - Pilot" `
        -AntiPhishPolicy "MDO Impersonation - Pilot" `
        -SentTo "mdo-pilot-standard@contoso.onmicrosoft.com"
    ```

### Validate

1. Open **Threat policies → Tenant Allow/Block List → Spoofed senders** and review the **spoof intelligence insight** — confirm legitimate spoofers (marketing platforms) are allowed.
2. From an external mailbox with a display name matching a protected VIP, send a benign message to a pilot user — confirm it is **quarantined** (or tipped) and appears in **Threat Explorer**.
3. Check **Impersonation insight** (**Threat policies → Anti-phishing → Impersonation insight**) for false positives, and add legitimate senders as exceptions.

---

## Use case 3 — Safe Attachments

*Detonate an unknown macro-laden invoice in a sandbox before it reaches the recipient — and extend the same protection to files uploaded to SharePoint, OneDrive, and Teams.*

### Preconfig

Preset policies applied (Use case 1). Decide whether to use **Dynamic Delivery** (body delivered immediately, attachment follows) for latency-sensitive groups.

### Configure

=== "Defender portal"

    1. **Threat policies → Safe Attachments → Create**.
    2. **Safe Attachments unknown malware response** → **Block** (recommended) or **Dynamic Delivery** for executives who can't wait.
    3. **Redirect** attachments to a security mailbox if you want analyst review.
    4. Scope to recipients → **Submit**.
    5. **Global settings** → turn on **Safe Attachments for SharePoint, OneDrive, and Microsoft Teams**, and **Safe Documents for Office clients** (E5).

=== "PowerShell"

    ```powershell
    New-SafeAttachmentPolicy -Name "MDO Safe Attachments - Pilot" `
        -Enable $true -Action Block `
        -QuarantineTag "AdminOnlyAccessPolicy"

    New-SafeAttachmentRule -Name "MDO Safe Attachments - Pilot" `
        -SafeAttachmentPolicy "MDO Safe Attachments - Pilot" `
        -SentTo "mdo-pilot-standard@contoso.onmicrosoft.com"

    # Tenant-wide protection for files in SharePoint, OneDrive and Teams.
    Set-AtpPolicyForO365 -EnableATPForSPOTeamsODB $true -EnableSafeDocs $true -AllowSafeDocsOpen $false
    ```

### Validate

1. Send the **EICAR** test file from an external mailbox — confirm it is blocked and quarantined (admin-only release).
2. Upload the EICAR file to a SharePoint library — confirm it is flagged and blocked from download.
3. In **Threat Explorer → Malware**, confirm the detection technology shows **file detonation** or **anti-malware engine**.

---

## Use case 4 — Safe Links

*Neutralize the "clean at delivery, weaponized at 2 a.m." link — rewrite URLs so every click is re-checked, in email, Teams messages, and Office desktop apps.*

### Preconfig

Preset policies applied. Collect any **internal URLs** that must not be rewritten (for example, single-use portal links).

### Configure

=== "Defender portal"

    1. **Threat policies → Safe Links → Create**.
    2. Turn on: **Email** (on, with *apply to messages sent within the organization*), **Teams**, **Office 365 apps**.
    3. Turn on **Wait for URL scanning to complete before delivering the message**.
    4. Turn **off** *Let users click through to the original URL* (Standard and Strict do this).
    5. Turn on **Track user clicks**.
    6. Add **Do not rewrite** entries only where genuinely required → **Submit**.

=== "PowerShell"

    ```powershell
    New-SafeLinksPolicy -Name "MDO Safe Links - Pilot" `
        -EnableSafeLinksForEmail $true `
        -EnableSafeLinksForTeams $true `
        -EnableSafeLinksForOffice $true `
        -ScanUrls $true -DeliverMessageAfterScan $true `
        -EnableForInternalSenders $true `
        -AllowClickThrough $false -TrackClicks $true

    New-SafeLinksRule -Name "MDO Safe Links - Pilot" `
        -SafeLinksPolicy "MDO Safe Links - Pilot" `
        -SentTo "mdo-pilot-standard@contoso.onmicrosoft.com"
    ```

### Validate

1. Send a message containing any URL to a pilot user and confirm the link is **wrapped** when hovered.
2. Post a link in a Teams chat with a pilot user and confirm the warning experience when the URL is known-bad.
3. In **Threat Explorer → URL clicks** (or the **URL protection report**), confirm click events are recorded with a verdict.

---

## Use case 5 — Anti-spam and outbound spam

*Keep bulk marketing out of the inbox without losing the invoices — tune the bulk complaint threshold, quarantine high-confidence spam, and cap outbound volume so a compromised mailbox can't blast the internet.*

### Preconfig

Baseline mail flow understood; list of legitimate bulk senders (newsletters, SaaS notifications).

### Configure

=== "Defender portal"

    1. **Threat policies → Anti-spam policies → Create → Inbound**.
    2. Set **Spam** = *Quarantine*, **High confidence spam** = *Quarantine*, **Phishing** = *Quarantine*, **High confidence phishing** = *Quarantine*.
    3. **Bulk email threshold (BCL)** → **6** (Standard) or **5** (Strict); enable **bulk email spam** action.
    4. Enable **spam safety tips**, **zero-hour auto purge (ZAP)** for spam and phishing.
    5. Add **allowed/blocked senders and domains** sparingly — prefer the Tenant Allow/Block List.
    6. Create an **Outbound** policy: external/internal recipient limits, and **Restrict the user from sending mail** on exceeding limits.

=== "PowerShell"

    ```powershell
    New-HostedContentFilterPolicy -Name "MDO Anti-spam - Pilot" `
        -SpamAction Quarantine -HighConfidenceSpamAction Quarantine `
        -PhishSpamAction Quarantine -HighConfidencePhishAction Quarantine `
        -BulkThreshold 6 -BulkSpamAction MoveToJmf `
        -SpamZapEnabled $true -PhishZapEnabled $true

    New-HostedContentFilterRule -Name "MDO Anti-spam - Pilot" `
        -HostedContentFilterPolicy "MDO Anti-spam - Pilot" `
        -SentTo "mdo-pilot-standard@contoso.onmicrosoft.com"

    New-HostedOutboundSpamFilterPolicy -Name "MDO Outbound - Pilot" `
        -RecipientLimitExternalPerHour 400 -RecipientLimitInternalPerHour 800 `
        -RecipientLimitPerDay 800 -ActionWhenThresholdReached BlockUser `
        -AutoForwardingMode Off
    ```

### Validate

1. Send the **GTUBE** test string from an external mailbox — it must land in quarantine or Junk.
2. Review **Reports → Email & collaboration → Mailflow status** and the **Spam detections** report for false positives after 24–48 hours.
3. Confirm the **auto-forwarding** report shows no unexpected external forwarding rules.

---

## Use case 6 — User reporting, submissions, and Tenant Allow/Block List

*Turn every employee into a sensor: give them a Report button, route reports to Microsoft and to your SOC mailbox, and use the Tenant Allow/Block List instead of scattering exceptions across policies.*

### Preconfig

A shared **reporting mailbox** (for example `soc-phish@contoso.com`) that is **excluded** from filtering-based delivery changes.

### Configure

=== "Defender portal"

    1. **Settings → Email & collaboration → User reported settings**.
    2. Turn on **Monitor reported messages in Outlook** and select the **Microsoft Defender for Office 365 (built-in) Report button**.
    3. Choose **Send reported messages to → Microsoft and my reporting mailbox**, and specify the mailbox.
    4. Configure the **before/after reporting pop-ups** and the **result email** users receive.
    5. **Actions & submissions → Submissions** — review the **User reported** tab daily; submit false negatives/positives to Microsoft for analysis.
    6. **Tenant Allow/Block List** — add **block** entries for confirmed-bad senders/domains/URLs/files; add **allow** entries only via **submissions** (allows created this way expire automatically).

=== "PowerShell"

    ```powershell
    # Block a confirmed-malicious sender domain for 30 days.
    New-TenantAllowBlockListItems -ListType Sender -Block `
        -Entries "malicious-domain.example" -ExpirationDate (Get-Date).AddDays(30)

    # Block a URL.
    New-TenantAllowBlockListItems -ListType Url -Block -Entries "badsite.example/login" -NoExpiration

    Get-TenantAllowBlockListItems -ListType Sender | Format-Table Value, Action, ExpirationDate
    ```

### Validate

1. Have a pilot user click **Report → Phishing** on a test message; confirm it appears under **Actions & submissions → Submissions → User reported**.
2. Confirm a copy lands in the **SOC reporting mailbox** and the user receives the configured result message.
3. Send a message from a blocked sender and confirm it is **blocked at the edge** or quarantined.

---

## Use case 7 — Attack simulation training (Plan 2)

*Measure real susceptibility before an attacker does — run a credential-harvest simulation against the pilot group and auto-assign training to everyone who submits credentials.*

### Preconfig

**Plan 2** licensing, the **Attack Simulator Administrator** role, and agreement with HR/works council on employee simulation (this is monitored user behaviour).

### Configure

1. **Email & collaboration → Attack simulation training → Simulations → Launch a simulation**.
2. Choose a **social engineering technique** — start with **Credential Harvest**.
3. Select a **payload** from the payload library (filter by language and predicted compromise rate).
4. **Target users** → the pilot group; exclude users on leave.
5. **Assign training** → **Microsoft training experience**, *assign based on user's simulation results*, due in **14 days**.
6. Configure the **landing page** and **notifications** (positive reinforcement, training assignment, reminders).
7. Schedule the launch — prefer **randomized send times** over a fixed minute.

### Validate

1. After the campaign window, open **Attack simulation training → Reports** and review the **compromise rate**, click rate, and **training completion**.
2. Check the **Attack simulation report** for repeat offenders and target them with follow-up training.
3. Confirm simulation mail is **not** blocked by your own policies (simulations are automatically allowed for targeted users).

!!! tip "Simulate, don't shame"
    Report at **group** level, not individual level, and pair every simulation with training. The metric that matters over time is **reporting rate**, not click rate.

---

## Use case 8 — Threat Explorer, AIR, and advanced hunting (Plan 2)

*A user reports a phish that was already delivered to 40 mailboxes — find every copy, purge it, and let automated investigation handle the next one for you.*

### Preconfig

**Plan 2** licensing. Confirm **AIR** is available (**Settings → Email & collaboration → Automated investigation**) and that the SOC has permission to run **remediation** actions.

### Configure

=== "Hunt and remediate"

    1. **Email & collaboration → Explorer** → view **All email** or **Phish**.
    2. Filter on the reported message (subject, sender, URL, or file hash) and select **Total email** to open the message list.
    3. Select the messages → **Take action** → **Move to → Deleted items / Junk**, or **Soft delete**, and submit the action for approval.
    4. Track the action under **Actions & submissions → Action center**.

=== "Automate"

    1. Confirm **AIR** playbooks are running: **Incidents & alerts → Incidents** → open an email-related incident → **Investigations** tab.
    2. Approve pending remediation actions in the **Action center**, or configure **Defender XDR settings → Automated response** for automatic approval on trusted device/user groups.
    3. Build a **hunting query** across email and endpoint tables:

    ```kusto
    // Recipients who clicked a URL that was later judged malicious.
    EmailUrlInfo
    | join kind=inner (UrlClickEvents | where ActionType == "ClickAllowed") on Url
    | project Timestamp, Url, AccountUpn, NetworkMessageId, ThreatTypes
    | order by Timestamp desc
    ```

### Validate

1. Confirm the remediation action completed in the **Action center** and the messages are gone from the affected mailboxes.
2. Confirm the incident in **Incidents & alerts** now includes the email, the identity, and any device that clicked — one correlated story.
3. Save the hunting query as a **custom detection rule** so the next occurrence alerts automatically.

## Extensibility

- **Microsoft Sentinel / SIEM** — stream Defender for Office 365 alerts and raw email tables via the Defender XDR connector for long-term retention and correlation.
- **Microsoft Purview** — [Communication Compliance](../purview/data-compliance/communication-compliance.md) reviews *content* policy violations, while Defender for Office 365 addresses *threats*; both read the same mail flow.
- **Microsoft Defender for Endpoint** — device signals correlate with URL clicks to show whether a click led to execution. See the [Defender for Endpoint lab](endpoint.md).
- **Microsoft Graph Security API** — pull alerts and submissions programmatically.
- **Exchange Online PowerShell** — script every policy in this lab for repeatable, source-controlled deployment.
- **Third-party gateways** — if mail routes through another gateway first, configure **Enhanced Filtering for Connectors** so EOP still sees the true source IP.

### Integration requirements

| Integration | Requirement |
|---|---|
| Defender XDR incident correlation | Defender for Office 365 **Plan 2** |
| Advanced hunting over email tables | Plan 2; 30-day raw data retention |
| Sentinel streaming | Defender XDR connector + Log Analytics workspace |
| Enhanced Filtering for Connectors | Inbound connector configured with the third-party gateway IPs |
| Attack simulation training | Plan 2 + Attack Simulator roles |

## Industry use cases

=== "Financial services"

    Protect **payment instruction** flows: Strict preset for Finance, impersonation protection for the CFO and treasury team, and quarantine (not Junk) for domain impersonation so nothing is one click away from the inbox.

=== "Telecommunication"

    Defend high-volume **customer-facing shared mailboxes** (support, billing) with Safe Links and Safe Attachments, and use outbound spam limits so a compromised agent account can't be used for mass mailing.

=== "Public sector & SOE"

    Meet audit expectations with **Configuration analyzer** evidence that all users are on Standard/Strict, plus retained **submission** and **Action center** records of every reported and remediated message.

=== "Energy & resources"

    Shield **OT/plant notification mailboxes** with Dynamic Delivery so operational alerts aren't delayed, while still detonating attachments; protect supplier domains from impersonation.

=== "Manufacturing & conglomerates"

    Standardize policy across **multiple business units and domains** using preset policies scoped by group, then use Threat Explorer to see which BU is being targeted.

## Change management & rollout

Never switch a new policy on for the whole tenant at once. Roll it out in controlled waves so you protect users **without breaking legitimate mail flow**. The biggest risk with Defender for Office 365 is **over-blocking** — a quarantined invoice is a business incident too.

| Phase | What you do | Who's affected | Move on when… |
|---|---|---|---|
| **1. Pilot** | Apply **Standard preset** to 10–50 mixed-role users; add impersonation entries for a few VIPs. | Pilot group | 1–2 weeks with no unexplained false positives |
| **2. Expand** | Add departments in waves; apply **Strict** to executives/finance; publish the Report button and the quarantine release process. | Departments | Quarantine release requests are routine and low-volume |
| **3. Tenant-wide** | Scope Standard to **all recipients**; keep Strict on high-risk groups; retire redundant custom policies. | Everyone | Configuration analyzer shows no drift |
| **4. Operate** | Review submissions and impersonation insight weekly; run quarterly attack simulations; prune Tenant Allow/Block entries. | Ongoing | — |

!!! tip "Least-disruption levers"
    - **Start in a safe mode:** use **Standard** before **Strict**, and **Move to Junk** before **Quarantine** for mailbox-intelligence impersonation.
    - **Communicate first:** tell users what the Report button does, where quarantine notifications come from, and how to request a release.
    - **Keep a rollback path:** preset scoping can be reduced instantly; custom policies can be disabled without deletion.
    - **Log the change:** record the policy, scope, and date in your change-management system (e.g., a change ticket).

## Summary & golden rules

- Use **preset security policies** (Standard, then Strict for high-risk users) instead of hand-built policies.
- **Impersonation protection is not automatic** — you must add VIP users and partner domains.
- Prefer the **Tenant Allow/Block List** and **submissions** over per-policy exceptions; allows should expire.
- Measure with **Configuration analyzer**, **Threat Explorer**, and **user reporting rate**, not just block counts.

## Sources

- [Microsoft Defender for Office 365 overview](https://learn.microsoft.com/defender-office-365/mdo-about)
- [Preset security policies in EOP and Defender for Office 365](https://learn.microsoft.com/defender-office-365/preset-security-policies)
- [Recommended settings for EOP and Defender for Office 365 security](https://learn.microsoft.com/defender-office-365/recommended-settings-for-eop-and-office365)
- [Anti-phishing policies in Microsoft 365](https://learn.microsoft.com/defender-office-365/anti-phishing-policies-about)
- [Safe Attachments in Defender for Office 365](https://learn.microsoft.com/defender-office-365/safe-attachments-about)
- [Safe Links in Defender for Office 365](https://learn.microsoft.com/defender-office-365/safe-links-about)
- [Anti-spam protection](https://learn.microsoft.com/defender-office-365/anti-spam-protection-about)
- [User reported settings](https://learn.microsoft.com/defender-office-365/submissions-user-reported-messages-custom-mailbox)
- [Tenant Allow/Block List](https://learn.microsoft.com/defender-office-365/tenant-allow-block-list-about)
- [Attack simulation training](https://learn.microsoft.com/defender-office-365/attack-simulation-training-get-started)
- [Threat Explorer and real-time detections](https://learn.microsoft.com/defender-office-365/threat-explorer-real-time-detections-about)
- [Configuration analyzer for security policies](https://learn.microsoft.com/defender-office-365/configuration-analyzer-for-security-policies)
