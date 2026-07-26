---
title: Defender for Endpoint
description: >-
  Microsoft Defender for Endpoint — onboarding, next-generation protection,
  attack surface reduction, EDR with automated investigation, vulnerability
  management, response actions, and advanced hunting.
---

# Defender for Endpoint

*Onboard devices, harden them, detect and investigate what gets through, and respond — configured, validated, and rolled out, all on this page.*

## Lab details

| Level | Audience | Estimated time | What you'll build |
|---|---|---|---|
| 300 · Advanced | Security administrator / endpoint administrator | ~4.5–5.5 hrs (all 8 surfaces) | A complete endpoint defense baseline: onboarded devices and groups, antivirus and ASR policy, network protection, EDR with automated response, vulnerability management, response playbooks, and custom detections |

!!! info "Complexity: High · Est. time: ~4.5–5.5 hrs total (all 8 surfaces) · ~30 min for the first onboarded device"
    Onboarding a single device takes minutes. The time goes into scoping device groups, running ASR rules in **audit** before **block**, and agreeing the automation level your SOC is comfortable with.

!!! warning "Plan 1 vs Plan 2"
    **Defender for Endpoint Plan 1** provides next-generation protection, attack surface reduction, device control, endpoint firewall, network protection, web protection, application control, APIs, and centralized management. **Plan 2** adds **endpoint detection and response (EDR)**, **automated investigation and response (AIR)**, **Defender Vulnerability Management core capabilities**, **threat analytics**, **advanced hunting**, and **Microsoft Defender Experts**. Use cases 5–8 assume **Plan 2** (included in Microsoft 365 E5 / E5 Security). **Defender for Business** is the small-business equivalent; **servers** require a server licence such as Defender for Servers via Microsoft Defender for Cloud.

## Why this matters

Endpoints are where credentials are typed, files are opened, and payloads execute. Signature-based antivirus alone can't see hands-on-keyboard activity, living-off-the-land binaries, or an attacker abusing a legitimate admin tool. Defender for Endpoint gives you prevention **and** the recorded telemetry to answer "what actually happened on this machine" — and it is the sensor that Defender for Cloud's server protection is built on.

## Overview video

<div class="video-embed">
<iframe src="https://www.youtube-nocookie.com/embed/JcPleCK5AJE" title="Microsoft Mechanics: Find and Remove hidden Attackers in your Network" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p class="video-caption"><strong>▶ Watch — Find and remove hidden attackers in your network</strong><br>Microsoft Mechanics · 14:53 — An end-to-end hunt using Microsoft Defender and Microsoft Sentinel: spotting hands-on-keyboard activity in endpoint telemetry, pivoting through the incident graph, and taking the containment actions you practise in Use case 7.</p>

## Introduction

**Microsoft Defender for Endpoint** is an enterprise endpoint security platform that helps prevent, detect, investigate, and respond to advanced threats. It combines **endpoint behavioral sensors** built into Windows (and agents for macOS, Linux, iOS, and Android), **cloud security analytics**, and **threat intelligence** — all managed from the Microsoft Defender portal.

```mermaid
flowchart LR
    D["Devices<br/>Windows · macOS · Linux · mobile"] --> S["Behavioral sensor<br/>+ Microsoft Defender Antivirus"]
    S --> C["Cloud security analytics<br/>+ threat intelligence"]
    C --> P["Defender portal<br/>alerts · incidents · hunting"]
    S -.prevent.-> ASR["ASR rules · network protection<br/>device control · firewall"]
    P --> AIR["Automated investigation<br/>& response"]
    P --> R["Manual response<br/>isolate · restrict · live response"]
    C --> VM["Vulnerability management<br/>exposure score · recommendations"]
```

!!! tip "Prevention and detection are one product"
    Every block you configure (ASR, network protection, device control) also produces **telemetry**. Turning prevention on makes hunting better, not noisier — as long as you go through **audit mode** first.

## Core concepts

| Term | What it means |
|---|---|
| **Onboarding** | Connecting a device to the service so its sensor reports to your tenant (script, Intune, Configuration Manager, Group Policy, or Defender for Cloud) |
| **Next-generation protection** | Microsoft Defender Antivirus with cloud-delivered protection, real-time protection, and behavior monitoring |
| **EDR** | Endpoint detection and response — behavioral detections, alert timelines, and the device timeline of raw events |
| **Attack surface reduction (ASR) rules** | Rules that block common attack techniques (for example Office spawning child processes, credential theft from LSASS) in **audit**, **block**, or **warn** mode |
| **Network protection** | Blocks outbound connections to malicious or low-reputation domains and IPs; enables **web content filtering** |
| **Defender Vulnerability Management** | Continuous discovery of software inventory, vulnerabilities, and misconfigurations with an **exposure score** and prioritized recommendations |
| **AIR** | Automated investigation and response — investigates alerts and remediates according to the configured **automation level** |
| **Device groups** | Rule-based collections of devices used for RBAC scoping and for different automation levels |
| **Device tags** | Labels applied to devices (portal, API, or registry) used in group rules and filters |
| **Live response** | A remote shell to an onboarded device for investigation and remediation |
| **Custom indicators** | Tenant-scoped allow/block entries for file hashes, IPs, URLs/domains, and certificates |
| **Tamper protection** | Prevents local changes to security settings, including by malware and unauthorized admins |
| **Device isolation** | Cuts a device off from the network while leaving the Defender connection open |
| **Advanced hunting** | KQL queries over 30 days of raw endpoint (and cross-workload) telemetry |
| **Security settings management** | Managing Defender for Endpoint security settings on devices that aren't enrolled in Intune |

## Prerequisites

=== "Licensing"

    - **Defender for Endpoint Plan 1** — prevention and attack surface reduction (also included in Microsoft 365 E3/A3).
    - **Defender for Endpoint Plan 2** — adds EDR, AIR, vulnerability management, threat analytics, advanced hunting (included in Microsoft 365 E5 / E5 Security, Windows E5, EMS E5).
    - **Microsoft Defender Vulnerability Management add-on** — premium capabilities (baseline assessment, blocked applications, digital certificate assessment, and more).
    - **Servers** — licensed separately, typically through **Defender for Servers** in Microsoft Defender for Cloud.
    - Confirm scope against the [Defender for Endpoint Plan 1 overview](https://learn.microsoft.com/defender-endpoint/defender-endpoint-plan-1) and the [Defender for Endpoint licensing requirements](https://learn.microsoft.com/defender-endpoint/microsoft-defender-endpoint#licensing).

=== "Roles"

    - **Security Administrator** (Microsoft Entra) — configure settings and policies.
    - **Security Operator / Security Reader** — investigate and read.
    - **Global Administrator** — required once to initialize the service.
    - After you enable **role-based access control** in **Settings → Endpoints → Permissions → Roles**, global roles lose implicit access — assign Defender for Endpoint roles and **device groups** deliberately.
    - **Live response** and **unsigned script execution** are separate permissions granted per role.

=== "Scope & limits"

    - Supported platforms: Windows 10/11, Windows Server, macOS, Linux, iOS, Android — see [minimum requirements](https://learn.microsoft.com/defender-endpoint/minimum-requirements).
    - Advanced hunting retains **30 days** of raw data; alerts and incidents retain longer.
    - A device belongs to the **first** device group whose rule it matches, ordered by **rank**; everything else lands in **Ungrouped devices (default)**.
    - Onboarded devices need connectivity to the Defender for Endpoint service URLs (or a proxy/private-link configuration).

=== "Before you start"

    - Decide the **management plane**: Microsoft Intune (recommended), Configuration Manager, Group Policy, or local script for the lab.
    - Turn on **tamper protection** before you deploy anything else — it protects the rest of your configuration.
    - Identify a **pilot ring** (10–50 devices covering each hardware/software profile, including one developer machine and one line-of-business app machine).
    - Inventory security tooling that may conflict: another active antivirus puts Microsoft Defender Antivirus into passive mode and changes what you can enforce.

## What you'll accomplish

By the end of this lab you will:

- [x] **Onboard devices** and build rule-based **device groups** with scoped RBAC
- [x] Configure **next-generation protection** (antivirus policy, cloud protection, tamper protection)
- [x] Roll out **attack surface reduction rules** from audit to block
- [x] Turn on **network protection** and **web content filtering**, plus custom indicators
- [x] Configure **EDR** and set the **automated investigation and response** level
- [x] Work **Defender Vulnerability Management** recommendations into remediation requests
- [x] Practice **response actions** and a **live response** session
- [x] Write an **advanced hunting** query, promote it to a **custom detection rule**, and enforce **device control**

## Use cases covered

Each use case is one way to implement Defender for Endpoint, walked through as **preconfig → configure → validate**:

| # | Surface | What you configure | Time |
|---|---|---|---|
| 1 | **Onboarding, device groups & RBAC** | Connect devices; group and scope them | ~45 min |
| 2 | **Next-generation protection** | Antivirus policy, cloud protection, tamper protection | ~35 min |
| 3 | **Attack surface reduction rules** | Audit → block, with exclusions | ~45 min |
| 4 | **Network protection & web content filtering** | Outbound blocking, web categories, indicators | ~35 min |
| 5 | **EDR & automated investigation (AIR)** | Detection settings, automation level, Action center | ~40 min |
| 6 | **Vulnerability management** | Exposure score, recommendations, remediation requests | ~40 min |
| 7 | **Response actions & live response** | Isolate, restrict, scan, collect package, live shell | ~35 min |
| 8 | **Hunting, custom detections & device control** | KQL, custom detection rule, removable storage | ~45 min |

## Generate lab data

"Lab data" for Defender for Endpoint is a **tagged pilot ring** plus **safe, documented test payloads**. Nothing below is real malware.

```powershell
# Run on each pilot device (elevated) to tag it, so a dynamic device group can pick it up.
$tag = "MDE-Pilot"
$key = "HKLM:\SOFTWARE\Policies\Microsoft\Windows Advanced Threat Protection\DeviceTagging"
New-Item -Path $key -Force | Out-Null
New-ItemProperty -Path $key -Name "Group" -Value $tag -PropertyType String -Force | Out-Null

# Confirm the sensor is running and the device is onboarded.
Get-Service -Name Sense | Select-Object Name, Status, StartType
Get-MpComputerStatus | Select-Object AMRunningMode, RealTimeProtectionEnabled, AntivirusSignatureLastUpdated
```

```powershell
# EICAR anti-malware test file — a harmless industry-standard test string, NOT malware.
# Microsoft Defender Antivirus will quarantine it immediately; that is the expected result.
$eicar = 'X5O!P%@AP[4\PZX54(P^)7CC)7}$EICAR-STANDARD-ANTIVIRUS-TEST-FILE!$H+H*'
Set-Content -Path "$env:TEMP\eicar-test.txt" -Value $eicar -NoNewline
```

Additional safe validation sources, all Microsoft-documented:

- The **onboarding detection test** in [Run a detection test](https://learn.microsoft.com/defender-endpoint/run-detection-test) — confirms a newly onboarded device reports an alert.
- The **evaluation lab** (**Endpoints → Evaluation & tutorials → Evaluation lab**) — Microsoft-hosted lab devices with built-in, safe **simulations**.
- **Simulations & tutorials** — scripted scenarios (document drops, PowerShell attack, automated investigation) that produce real alerts without real harm.

!!! warning "Use documented test artifacts only"
    Do not run real attack tooling on production devices. EICAR, the documented detection test, and the evaluation-lab simulations are enough to validate every control in this lab.

## Recommended policy setup

!!! tip "Audit first, block second — for every preventive control"
    ASR rules, network protection, and device control all have an **audit** mode. Run one to two weeks in audit, review the events, add narrow exclusions, then switch to block.

| Setting | Recommended start |
|---|---|
| Management plane | **Microsoft Intune** endpoint security policies |
| Tamper protection | **On**, tenant-wide, before anything else |
| Cloud-delivered protection | **On**, cloud block level **High**, sample submission on |
| Device groups | Pilot / Servers / VIP / Standard, ordered by rank |
| ASR rules | Start with the **standard protection rules**, in **audit** |
| Network protection | **Audit** → **Block**; enable web content filtering |
| Automation level | **Full – remediate threats automatically** for standard devices; **Semi** for servers/VIP |
| EDR in block mode | **On** (valuable where Microsoft Defender Antivirus runs in passive mode) |
| Live response | Enabled, with **unsigned script execution** off |

## Use case 1 — Onboarding, device groups & RBAC scoping

*Bring the pilot ring under management and split the estate into **Pilot**, **Servers**, and **VIP** device groups so a Tier-1 analyst can act on laptops without touching domain controllers.*

### Preconfig

Tenant initialized (**Settings → Endpoints**), a chosen deployment method, and the tag from [lab data](#generate-lab-data) applied to pilot devices.

### Configure

=== "Defender portal"

    1. **Settings → Endpoints → Device management → Onboarding**, choose the operating system and deployment method, then **Download onboarding package**.
    2. Run the package on the pilot devices (elevated) — for the lab, **Local script** is fastest; for production use **Intune** or **Configuration Manager**.
    3. **Settings → Endpoints → Permissions → Device groups → Add device group**: name it *MDE Pilot*, set **automation level**, and build a rule matching **Tag = MDE-Pilot**. Assign the Entra groups that may access it.
    4. Repeat for *Servers* (rule: OS contains Windows Server) and *VIP*. Set the **rank** so the most specific group is evaluated first.
    5. **Settings → Endpoints → Permissions → Roles** — turn on RBAC and create roles (for example *Tier-1 Analyst*: view data + alerts investigation, no live response) mapped to the right device groups.

=== "Intune"

    1. In the Microsoft Intune admin center → **Endpoint security → Microsoft Defender for Endpoint** → set **Connection status** to *Enabled* (this is the Intune connector).
    2. Turn on **Allow Microsoft Defender for Endpoint to enforce Endpoint Security Configurations**.
    3. Create an **Endpoint detection and response** policy and assign it to your pilot device group — Intune onboards the devices automatically.

=== "PowerShell"

    ```powershell
    # Verify onboarding state on a device.
    Get-Service Sense | Format-List Name, Status
    (Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows Advanced Threat Protection\Status').OnboardingState

    # Expected: Status = Running, OnboardingState = 1
    ```

### Validate

1. **Assets → Devices** — confirm the pilot devices appear with **Sensor health = Active** and the expected **tag** and **group**.
2. Run the documented [detection test](https://learn.microsoft.com/defender-endpoint/run-detection-test) on one device and confirm an alert appears within minutes.
3. Sign in as a Tier-1 analyst and confirm they can see **only** the device groups their role is scoped to.

!!! success "What 'good' looks like"
    Every pilot device is Active, lands in the intended device group, and RBAC scoping demonstrably hides out-of-scope devices.

---

## Use case 2 — Next-generation protection

*Make sure the antivirus stack is actually doing its job — cloud-delivered protection on, block level raised, PUA blocked, and tamper protection stopping anyone (including a local admin with malware) from turning it back off.*

### Preconfig

Devices onboarded (Use case 1). Confirm whether Microsoft Defender Antivirus is in **active** or **passive** mode (`Get-MpComputerStatus | Select AMRunningMode`).

### Configure

=== "Intune"

    1. **Endpoint security → Antivirus → Create policy** → platform *Windows*, profile *Microsoft Defender Antivirus*.
    2. Set: **Real-time protection = Yes**, **Cloud-delivered protection = Yes**, **Cloud block level = High**, **Cloud extended timeout = 50**, **Submit samples consent = Send safe samples automatically**, **PUA protection = Block**, **Scan removable drives = Yes**.
    3. Configure **signature update interval** and a weekly **quick scan** schedule.
    4. Create an **Antivirus exclusions** policy separately, so exclusions are reviewable and auditable on their own.
    5. **Endpoint security → Antivirus → Windows Security experience** → set **Tamper protection = Enabled** (or enable it tenant-wide in **Defender portal → Settings → Endpoints → Advanced features → Tamper protection**).

=== "PowerShell"

    ```powershell
    # Lab-only local configuration; use Intune for production.
    Set-MpPreference -MAPSReporting Advanced `
                     -SubmitSamplesConsent SendSafeSamples `
                     -CloudBlockLevel High `
                     -CloudExtendedTimeout 50 `
                     -PUAProtection Enabled `
                     -DisableRealtimeMonitoring $false

    Get-MpPreference | Select-Object MAPSReporting, CloudBlockLevel, PUAProtection, ExclusionPath
    ```

### Validate

1. Create the **EICAR** file from [lab data](#generate-lab-data) — it must be quarantined immediately and appear under **Incidents & alerts**.
2. `Get-MpComputerStatus` shows **AntivirusEnabled**, **RealTimeProtectionEnabled**, **IsTamperProtected = True**, and recent signature dates.
3. Try to disable real-time protection locally — with tamper protection on, the change must be rejected.

---

## Use case 3 — Attack surface reduction rules

*Stop the classic macro-to-payload chain and LSASS credential theft — deploy ASR rules in audit against the pilot ring, review what would have been blocked, then flip the standard protection rules to block.*

### Preconfig

Devices onboarded with Microsoft Defender Antivirus in **active** mode (ASR rules require it). A pilot group that includes at least one machine running your most awkward line-of-business application.

### Configure

=== "Intune"

    1. **Endpoint security → Attack surface reduction → Create policy** → *Attack surface reduction rules*.
    2. Set the **standard protection rules** first: *Block credential stealing from LSASS*, *Block abuse of exploited vulnerable signed drivers*, *Block persistence through WMI event subscription*.
    3. Add the high-impact Office and script rules in **Audit**: *Block all Office applications from creating child processes*, *Block Office applications from creating executable content*, *Block JavaScript or VBScript from launching downloaded executable content*, *Block executable content from email client and webmail*.
    4. Assign to the pilot device group. After one to two weeks of review, change each rule from **Audit** to **Block**.
    5. Add **per-rule exclusions** (file/folder) only where a review proves a false positive — never a blanket exclusion.

=== "PowerShell"

    ```powershell
    # Example: put one rule into audit, another into block (GUIDs from the ASR rules reference).
    # Block credential stealing from LSASS  -> Enabled
    Add-MpPreference -AttackSurfaceReductionRules_Ids '9e6c4e1f-7d60-472f-ba1a-a39ef669e4b2' `
                     -AttackSurfaceReductionRules_Actions Enabled

    # Block all Office applications from creating child processes -> AuditMode
    Add-MpPreference -AttackSurfaceReductionRules_Ids 'd4f940ab-401b-4efc-aadc-ad5f3c50688a' `
                     -AttackSurfaceReductionRules_Actions AuditMode

    Get-MpPreference | Select-Object -ExpandProperty AttackSurfaceReductionRules_Ids
    ```

### Validate

1. Open **Reports → Attack surface reduction rules → Detections** and review audit events per rule and per device.
2. Use the **Configuration** tab to confirm each rule's mode on each pilot device.
3. Hunt the raw events to find the noisy applications before you switch to block:

    ```kusto
    DeviceEvents
    | where ActionType startswith "Asr"
    | summarize Devices = dcount(DeviceName), Events = count() by ActionType, InitiatingProcessFileName
    | order by Events desc
    ```

---

## Use case 4 — Network protection & web content filtering

*Cut off the callback — block outbound connections to malicious and newly registered domains at the OS level, block risky web categories, and add your own indicator for a domain your SOC found in an investigation.*

### Preconfig

Microsoft Defender Antivirus in active mode with **real-time protection** and **cloud-delivered protection** on. Network protection starts in **audit**.

### Configure

=== "Intune"

    1. **Endpoint security → Attack surface reduction → Create policy** → *Web protection* (or the ASR profile) → set **Enable network protection = Audit**, then later **Enabled (block mode)**.
    2. In the Defender portal, **Settings → Endpoints → Advanced features** → turn on **Custom network indicators**.
    3. **Settings → Endpoints → Web content filtering → Add policy** — select categories to block (for example *Anonymizers*, *Illegal software*, *Newly registered domains*) and scope to device groups.

=== "Defender portal (indicators)"

    1. **Settings → Endpoints → Indicators → URLs/Domains → Add item**.
    2. Enter the domain, set **Action = Block and remediate**, add a title, description, and expiry; scope to device groups → **Save**.
    3. Repeat under **File hashes**, **IP addresses**, or **Certificates** as needed.

=== "PowerShell"

    ```powershell
    # Audit first, then switch to Enabled.
    Set-MpPreference -EnableNetworkProtection AuditMode
    # Set-MpPreference -EnableNetworkProtection Enabled

    Get-MpPreference | Select-Object EnableNetworkProtection
    ```

### Validate

1. Browse to a blocked category from a pilot device — expect the block page, and an entry in **Reports → Web protection**.
2. Confirm the custom indicator blocks its domain and shows **Blocked** in the device timeline.
3. Hunt the raw events:

    ```kusto
    DeviceNetworkEvents
    | where ActionType in ("ConnectionSuccess", "ConnectionFailed")
    | where RemoteUrl has_any ("anonymizer", "newly-registered.example")
    | project Timestamp, DeviceName, InitiatingProcessFileName, RemoteUrl, RemoteIP, ActionType
    | order by Timestamp desc
    ```

---

## Use case 5 — EDR and automated investigation & response

*An analyst arrives to find a malicious file already quarantined, the persistence entry removed, and a full investigation report waiting — because AIR is set to remediate automatically on standard laptops and to ask first on servers.*

### Preconfig

**Plan 2**. Device groups from Use case 1 — automation level is set **per device group**, which is why the grouping matters.

### Configure

1. **Settings → Endpoints → Advanced features** — turn on **Automated investigation**, **EDR in block mode**, **Live response**, and the **Microsoft Defender for Cloud Apps**, **Microsoft Defender for Identity**, and **Intune** connections.
2. **Settings → Endpoints → Permissions → Device groups** — edit each group's **Remediation level**:
    - Standard laptops → **Full – remediate threats automatically**
    - Servers / VIP → **Semi – require approval for any remediation**
3. **Settings → Endpoints → Alert suppression** — create narrowly scoped suppression rules only for confirmed, documented false positives.
4. Configure **email notifications** for alerts and vulnerabilities (**Settings → Endpoints → Email notifications**), scoped by device group and severity.

### Validate

1. Trigger a detection (EICAR or an evaluation-lab simulation) on a *Full* automation device and confirm an **Automated investigation** runs and remediates without analyst input.
2. Trigger the same on a *Semi* device and confirm the action lands as **Pending approval** in **Action center → Pending**.
3. Open the incident and review the **Investigation graph**, evidence list, and verdicts.

---

## Use case 6 — Microsoft Defender Vulnerability Management

*Turn "we have 4,300 CVEs" into "these 12 machines run an internet-facing, actively exploited version of a browser" — and hand that to the endpoint team as a tracked remediation request in Intune.*

### Preconfig

**Plan 2** (core vulnerability management) or the **Defender Vulnerability Management add-on** for premium features. The **Intune connection** enabled in **Advanced features** so remediation requests can create Intune tasks.

### Configure

1. **Vulnerability management → Dashboard** — record the baseline **exposure score** and **Microsoft Secure Score for Devices**.
2. **Vulnerability management → Recommendations** — sort by **exposure impact**; filter for **has exploit / actively exploited** and **internet-facing devices**.
3. Open a recommendation → **Request remediation** → choose *Attention required* or *Software update*, assign to the IT owner, set a **due date**, and add the affected device group.
4. **Vulnerability management → Remediation** — track the ticket; if the Intune connection is on, it appears as a **security task** in Intune.
5. Create **exceptions** (with justification and expiry) only where the risk is formally accepted.
6. Review **Inventories** (software, browser extensions, certificates, hardware and firmware) and **Weaknesses** for asset-level detail.

### Validate

1. Confirm the remediation request appears in **Vulnerability management → Remediation** and (if connected) in Intune under **Endpoint security → Security tasks**.
2. After patching, confirm the recommendation's **exposed device count** drops and the exposure score improves.
3. Query the underlying data:

    ```kusto
    DeviceTvmSoftwareVulnerabilities
    | where VulnerabilitySeverityLevel == "Critical"
    | summarize Devices = dcount(DeviceId) by SoftwareName, CveId
    | order by Devices desc
    ```

---

## Use case 7 — Response actions & live response

*A device is beaconing out at 03:00. Isolate it in one click so the attacker loses their session, collect the evidence package, then open a live response shell to pull the suspicious file and kill its persistence — without touching the keyboard in the office.*

### Preconfig

**Live response** enabled in **Advanced features**; your role must include **live response** (and, only if genuinely required, **unsigned script execution**). Agree in advance who may isolate a device.

### Configure

=== "Response actions on a device"

    From **Assets → Devices → \<device\> → Response actions**:

    1. **Isolate device** — *Full* (blocks all network traffic except the Defender connection) or *Selective* (allows Outlook, Teams, Skype for Business).
    2. **Restrict app execution** — only Microsoft-signed binaries may run.
    3. **Run antivirus scan** — quick or full, on demand.
    4. **Collect investigation package** — a forensic bundle (autoruns, installed programs, network connections, prefetch, scheduled tasks, security event log).
    5. **Initiate automated investigation** — hand the device to AIR.
    6. **Consult a threat expert** — where Defender Experts is available.

=== "Live response session"

    ```text
    # In the device page choose Initiate live response session, then:
    connect
    processes                        # list running processes
    fileinfo C:\Users\Public\sus.exe # metadata + hash
    getfile C:\Users\Public\sus.exe  # download evidence to the portal
    remediate file C:\Users\Public\sus.exe
    library                          # scripts uploaded by your team
    run Invoke-Triage.ps1            # run an approved library script
    ```

=== "File-level actions"

    From an alert or the file page: **Stop and quarantine file**, **Add indicator** (block the hash tenant-wide), or **Download file** / **Deep analysis** for detonation.

### Validate

1. Isolate a pilot device, confirm it loses network access but still reports to the portal, then **Release from isolation**.
2. Confirm the **investigation package** downloads and contains the expected artifacts.
3. Confirm every action is recorded with actor and timestamp in **Action center → History**.

---

## Use case 8 — Advanced hunting, custom detections & device control

*Your SOC finds an attacker running `whoami` and `net group "domain admins"` seconds after a first-time process launch. Turn that hunt into a scheduled custom detection — and stop the data walking out on a USB stick while you're there.*

### Preconfig

**Plan 2** for advanced hunting and custom detection rules. For device control, confirm the platform prerequisites and start in **audit**.

### Configure

=== "Hunt"

    ```kusto
    // Discovery commands run shortly after a suspicious parent process.
    let discovery = dynamic(["whoami.exe","net.exe","nltest.exe","systeminfo.exe","ipconfig.exe"]);
    DeviceProcessEvents
    | where Timestamp > ago(7d)
    | where FileName in~ (discovery)
    | where InitiatingProcessFileName in~ ("winword.exe","excel.exe","powershell.exe","wscript.exe")
    | project Timestamp, DeviceId, DeviceName, AccountName,
              InitiatingProcessFileName, FileName, ProcessCommandLine
    | order by Timestamp desc
    ```

=== "Promote to a custom detection"

    1. From **Hunting → Advanced hunting**, run the query — it must return `Timestamp` and a device/account identifier column.
    2. Select **Create detection rule**: set the **frequency** (for example every hour), **alert title**, **severity**, **MITRE technique**, and the **impacted entities**.
    3. Choose **actions** — isolate device, run antivirus scan, collect investigation package, or block the file.
    4. Scope the rule to device groups and save. Manage it under **Hunting → Custom detection rules**.

=== "Device control"

    1. In Intune: **Endpoint security → Attack surface reduction → Create policy** → *Device control*.
    2. Start with **Removable storage access control** in **audit**: define reusable settings (allowed device IDs), a policy rule (deny write to unapproved removable storage), and assign it.
    3. Review audit events, add approved device IDs, then switch the rule to **deny**.
    4. Consider **printer protection** for the same user groups.

### Validate

1. Confirm the custom detection rule produces alerts on the next scheduled run and that the configured action executes.
2. Plug in an unapproved USB device on a pilot machine and confirm the audit (then block) event appears:

    ```kusto
    DeviceEvents
    | where ActionType startswith "RemovableStoragePolicyTriggered"
    | project Timestamp, DeviceName, AccountName, AdditionalFields
    | order by Timestamp desc
    ```

3. Cross-check that the same data appears in **Reports → Device control**.

## Extensibility

- **Microsoft Sentinel** — stream Defender for Endpoint alerts and raw `Device*` tables through the Defender XDR connector for long-term retention and cross-source correlation.
- **Microsoft Intune** — endpoint security policies, compliance policies driven by **device risk level**, and remediation tasks from vulnerability management. Devices that aren't Intune-enrolled can still be configured through **security settings management**.
- **Microsoft Entra Conditional Access** — device risk and compliance gate access to applications.
- **Microsoft Defender for Cloud** — [Defender for Servers](defender-for-cloud/cwpp/servers.md) uses the **Defender for Endpoint sensor** to protect Azure, AWS, GCP, and on-premises servers.
- **Microsoft Defender XDR** — endpoint signals correlate with [email](office-365.md), [identity](identity.md), and [SaaS app](cloud-apps.md) signals into single incidents, and enable **automatic attack disruption**.
- **Microsoft Purview** — [Endpoint DLP](../purview/data-security/dlp/index.md) relies on the same onboarded devices, so onboarding once serves both security and data protection.
- **APIs** — the Defender for Endpoint APIs, streaming API (Event Hubs / Azure Storage), and Microsoft Graph Security API for automation and export.

### Integration requirements

| Integration | Requirement |
|---|---|
| EDR, AIR, advanced hunting | Defender for Endpoint **Plan 2** |
| Intune remediation tasks & compliance | Intune connection enabled in **Advanced features** |
| Conditional Access on device risk | Intune compliance policy referencing device risk level |
| Defender for Servers | Defender for Cloud plan enabled on the subscription; MDE sensor provisioned |
| Endpoint DLP | Devices onboarded to Defender for Endpoint / Purview endpoint onboarding |
| Sentinel streaming | Defender XDR connector + Log Analytics workspace |
| Live response | Live response enabled; role permission granted |

## Industry use cases

=== "Financial services"

    Isolate trading and treasury workstations in their own **device group** with **Semi** automation and Strict ASR rules, and use **device control** to block removable storage entirely on machines that touch payment systems.

=== "Telecommunication"

    Protect a large, distributed fleet of field and retail devices with **web content filtering** and **network protection**, and use device groups per region so local SOC teams see only their estate.

=== "Public sector & SOE"

    Demonstrate control coverage to auditors using **Microsoft Secure Score for Devices**, ASR **configuration** reports, and the **Action center** history of every response action taken.

=== "Energy & resources"

    Keep **OT-adjacent and remote-site machines** on **Semi** automation so no automated action interrupts operations, and use vulnerability management to plan patching around maintenance windows.

=== "Manufacturing & conglomerates"

    Standardize a baseline across business units with Intune policy, then use **device tags** and **device groups** so each BU's IT team can act only on its own plants and offices.

## Change management & rollout

Never switch a new policy on for the whole estate at once. Roll it out in controlled waves so you protect devices **without breaking the applications people work in**. The biggest risk with Defender for Endpoint is a **preventive rule blocking a legitimate line-of-business app** — which is exactly what audit mode exists to prevent.

| Phase | What you do | Who's affected | Move on when… |
|---|---|---|---|
| **1. Pilot** | Onboard 10–50 mixed devices; enable tamper protection and cloud protection; put ASR rules, network protection, and device control in **audit**. | Pilot ring | One to two weeks of audit data with all false positives explained |
| **2. Expand** | Switch standard protection ASR rules and network protection to **block** for the pilot; onboard department-by-department; set automation levels per device group. | Departments | Block events are rare and understood; no support-ticket spike |
| **3. Tenant-wide** | Onboard the remaining estate; enforce the full ASR set and device control; enable custom detections and email notifications. | Everyone | Sensor health is green across the estate; exposure score trending down |
| **4. Operate** | Weekly: review ASR/network/device-control reports, vulnerability recommendations, and Action center history. Quarterly: review exclusions and suppression rules. | Ongoing | — |

!!! tip "Least-disruption levers"
    - **Start in a safe mode:** every preventive control (ASR, network protection, device control) has an **audit** mode — use it.
    - **Communicate first:** tell users what a block page looks like, what isolation means, and how to request an exception.
    - **Keep a rollback path:** Intune policies can be un-assigned instantly, ASR rules set back to audit, and isolated devices released in one click.
    - **Log the change:** record the policy, device group, and date in your change-management system (e.g., a change ticket).

## Summary & golden rules

- **Onboard first, group second** — device groups drive RBAC, automation level, and policy scope, so design them before you scale.
- **Audit before block** for ASR rules, network protection, and device control; add narrow exclusions, never blanket ones.
- **Tamper protection on, everywhere** — it protects every other setting in this lab.
- Measure with **exposure score**, **Secure Score for Devices**, and sensor health — not just alert counts.

## Sources

- [Microsoft Defender for Endpoint overview](https://learn.microsoft.com/defender-endpoint/microsoft-defender-endpoint)
- [Overview of Microsoft Defender for Endpoint Plan 1](https://learn.microsoft.com/defender-endpoint/defender-endpoint-plan-1)
- [Minimum requirements for Defender for Endpoint](https://learn.microsoft.com/defender-endpoint/minimum-requirements)
- [Onboard devices to Defender for Endpoint](https://learn.microsoft.com/defender-endpoint/onboard-configure)
- [Create and manage device groups](https://learn.microsoft.com/defender-endpoint/machine-groups)
- [Next-generation protection](https://learn.microsoft.com/defender-endpoint/next-generation-protection)
- [Protect security settings with tamper protection](https://learn.microsoft.com/defender-endpoint/prevent-changes-to-security-settings-with-tamper-protection)
- [Attack surface reduction rules overview](https://learn.microsoft.com/defender-endpoint/attack-surface-reduction)
- [Attack surface reduction rules reference](https://learn.microsoft.com/defender-endpoint/attack-surface-reduction-rules-reference)
- [Network protection](https://learn.microsoft.com/defender-endpoint/network-protection)
- [Web content filtering](https://learn.microsoft.com/defender-endpoint/web-content-filtering)
- [Create indicators](https://learn.microsoft.com/defender-endpoint/manage-indicators)
- [Overview of automated investigations](https://learn.microsoft.com/defender-endpoint/automated-investigations)
- [Microsoft Defender Vulnerability Management](https://learn.microsoft.com/defender-vulnerability-management/defender-vulnerability-management)
- [Take response actions on a device](https://learn.microsoft.com/defender-endpoint/respond-machine-alerts)
- [Investigate entities on devices using live response](https://learn.microsoft.com/defender-endpoint/live-response)
- [Device control overview](https://learn.microsoft.com/defender-endpoint/device-control-overview)
- [Advanced hunting overview](https://learn.microsoft.com/defender-xdr/advanced-hunting-overview)
- [Create custom detection rules](https://learn.microsoft.com/defender-xdr/custom-detection-rules)
- [Run a detection test](https://learn.microsoft.com/defender-endpoint/run-detection-test)
- [Microsoft Defender for Endpoint evaluation lab](https://learn.microsoft.com/defender-endpoint/evaluation-lab)
- [Manage endpoint security policies in Microsoft Defender for Endpoint](https://learn.microsoft.com/defender-endpoint/endpoint-security-policies-configure)
- [Defender for Endpoint security settings management](https://learn.microsoft.com/intune/device-security/microsoft-defender/security-settings-management)
