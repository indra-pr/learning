---
title: Defender for Identity
description: >-
  Microsoft Defender for Identity — detect identity attacks against on-premises
  Active Directory with sensors on domain controllers, AD FS, AD CS, and Entra
  Connect servers, identity security posture management, and automated response.
---

# Defender for Identity

*Detect reconnaissance, credential theft, lateral movement, and domain dominance against your on-premises Active Directory — deployed, tuned, investigated, and rolled out, all on this page.*

## Lab details

| Level | Audience | Estimated time | What you'll build |
|---|---|---|---|
| 300 · Advanced | Identity / security administrator working with the Active Directory team | ~4.5–5.5 hrs (all 6 surfaces) | A complete Defender for Identity deployment: sensors on every domain controller plus AD FS / AD CS / Entra Connect, a gMSA Directory Service Account, tuned detections and honeytokens, remediated ISPM recommendations, and automated response |

!!! info "Complexity: High · Est. time: ~4.5–5.5 hrs total (all 6 surfaces) · ~45 min for the first sensor"
    Installing or activating one sensor is quick. The time goes into capacity planning, Windows event auditing, the Directory Service Account, and waiting for the service to build behavioural profiles before alerts are meaningful.

!!! warning "Licensing and coverage"
    Defender for Identity requires **Enterprise Mobility + Security E5 (EMS E5/A5)**, **Microsoft 365 E5/A5/G5**, **Microsoft 365 E5/A5/G5/F5 Security**, **Microsoft 365 F5 Security + Compliance**, or a **standalone Defender for Identity licence**. Both F5 options additionally require Microsoft 365 F1/F3 or Office 365 F3 plus Enterprise Mobility + Security E3.

    Coverage is only as good as sensor placement. Install a sensor on **every domain controller, including read-only domain controllers (RODCs)** — a single unmonitored domain controller is a blind spot an attacker can authenticate against without detection. Extend to **AD FS**, **AD CS**, and **Microsoft Entra Connect** servers for federation, certificate, and hybrid-sync detections and posture assessments.

## Why this matters

Almost every serious intrusion passes through Active Directory. Attackers rarely need malware to move from a compromised laptop to Domain Admin — they enumerate the directory over LDAP and SAM-R, replay Kerberos tickets, abuse certificate templates, and eventually replicate the directory itself. None of that looks like malware to an endpoint agent, and most of it is indistinguishable from normal administration in a raw event log. Defender for Identity watches the domain controllers themselves, builds behavioural profiles, and turns those signals into incidents alongside your endpoint, email, and cloud app alerts.

## Overview video

<div class="video-embed">
<iframe src="https://www.youtube-nocookie.com/embed/sn3q-SSqqu0" title="Microsoft Mechanics: Identity Threat Detection and Response — on-prem to cloud ITDR" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p class="video-caption"><strong>▶ Watch — Identity Threat Detection &amp; Response: on-prem to cloud ITDR</strong><br>Microsoft Mechanics · 8:29 — How Defender for Identity sensors on domain controllers combine with cloud identity signals to expose lateral movement, and how identity security posture recommendations close the gaps before an attacker uses them.</p>

## Introduction

**Microsoft Defender for Identity** helps you detect, investigate, and respond to identity-based attacks across on-premises, cloud, and hybrid environments. Lightweight **sensors** run on your identity infrastructure and parse network traffic, Windows events, and ETW activity **locally**, sending only the required signals to the Defender for Identity cloud service. The cloud service applies behavioural analytics and threat intelligence, then contributes identity context to correlated incidents in the **Microsoft Defender portal**.

```mermaid
flowchart LR
    DC["Domain controllers<br/>including RODCs"] --> S
    ADFS["AD FS federation servers"] --> S
    ADCS["AD CS servers<br/>Certification Authority role"] --> S
    AADC["Microsoft Entra Connect<br/>active + staging"] --> S
    S["Defender for Identity sensor<br/>network traffic · Windows events · ETW"] --> C
    C["Defender for Identity cloud service<br/>behavioural analytics · posture assessments"] --> P
    P["Microsoft Defender portal"] --> INC["Incidents and alerts"]
    P --> POS["Secure Score / Exposure Management<br/>ISPM recommendations"]
    P --> AH["Advanced hunting<br/>Identity* tables"]
    INC -.response.-> R["Disable · force password change · mark as compromised"]
    R -.executed on the DC by the sensor.-> DC
```

!!! tip "Two sensor generations, one service"
    **Sensor v3.x** is activated from the Defender portal on domain controllers running **Windows Server 2019 or later** (including domain controllers that also run AD FS, AD CS, or Entra Connect roles) and requires Defender for Endpoint onboarded on the same server. **Sensor v2.x** is the downloadable classic package, used for domain controllers on **Windows Server 2016 or earlier** and for AD FS / AD CS / Entra Connect servers that are **not** domain controllers. Mixed deployments are supported.

## Core concepts

| Term | What it means |
|---|---|
| **Sensor** | A lightweight agent on a domain controller, AD FS, AD CS, or Entra Connect server that parses network traffic, Windows events, and ETW locally and forwards only the required signals |
| **Directory Service Account (DSA)** | The read-only Active Directory account a **v2.x** sensor uses to query objects, track changes, and resolve entities. Required for sensors on non-domain-controller servers and for SAM-R queries |
| **gMSA** | Group managed service account — the recommended DSA type; Active Directory creates and rotates the password. **Sensor v3.x does not use a DSA or gMSA — it uses LocalSystem exclusively** |
| **Identity Security Posture Management (ISPM)** | Continuous assessment of Active Directory configuration weaknesses, grouped into categories such as hybrid security, identity infrastructure, certificates, and accounts. Recommendations surface in **Microsoft Secure Score** and **Microsoft Security Exposure Management** |
| **Health issues** | Deployment and sensor problems raised by the service — split into **Global health issues** (domain or aggregated) and **Sensor health issues**, under **Settings → Identities → Deployment → Health issues** |
| **Identity inventory** | The **Assets → Identities** page: a consolidated view of human and non-human identities across Active Directory, Microsoft Entra ID, and connected providers, with insight cards for highly privileged identities and critical AD service accounts |
| **Alert categories** | Detections map to the identity attack kill chain — **reconnaissance and discovery**, **compromised credentials / credential access**, **lateral movement**, **persistence and privilege escalation (AD domain dominance)**, and **exfiltration** (for example, data exfiltration over SMB) |
| **Lateral movement paths (LMP)** | Graphs showing how an attacker with a non-sensitive account could reach a sensitive account through local administrator relationships |
| **Honeytoken** | An entity tag applied to a dormant, attractive-looking account or device. Any authentication, LDAP query, SAM-R query, attribute change, or group-membership change involving it raises an alert |
| **Action account** | The account Defender for Identity uses to perform **write** operations in Active Directory (disable user, force password change). Default and recommended is the domain controller's **LocalSystem**; a scoped gMSA is optional for v2.x only |
| **Remote calls to SAM-R** | The protocol the sensor uses to enumerate local administrators on other machines, which powers lateral movement path detection. Requires a Group Policy change on all computers **except** domain controllers |
| **Network Name Resolution (NNR)** | How the sensor correlates IP addresses in raw activity with computer names. **v2.x** uses NTLM over RPC, NetBIOS, RDP, and reverse DNS; **v3.x** resolves automatically from Defender device inventory with no extra ports |
| **Advanced hunting `Identity*` tables** | `IdentityLogonEvents`, `IdentityQueryEvents`, `IdentityDirectoryEvents`, `IdentityInfo`, and `IdentityAccountInfo` — the raw sensor data, queryable with KQL for hunting and custom detections |

## Prerequisites

=== "Licensing"

    - One of: **Enterprise Mobility + Security E5 (EMS E5/A5)**, **Microsoft 365 E5/A5/G5**, **Microsoft 365 E5/A5/G5/F5 Security**, **Microsoft 365 F5 Security + Compliance**, or a **standalone Defender for Identity licence**.
    - F5 options additionally require Microsoft 365 F1/F3 or Office 365 F3 plus Enterprise Mobility + Security E3.
    - A Defender for Identity licence is required to see Defender for Identity **security posture assessments** in Microsoft Secure Score.
    - **Sensor v3.x** additionally requires **Defender for Endpoint onboarded on the server** where the sensor runs.
    - The **Identity Explorer** tab on the identity page requires a **Microsoft Sentinel data lake** licence.
    - Confirm entitlements in the [sensor v2.x prerequisites](https://learn.microsoft.com/defender-for-identity/deploy/prerequisites-sensor-version-2).

=== "Roles"

    - A Microsoft Entra ID tenant, and a user with the **Security Administrator** role to create the workspace and manage sensors.
    - **Settings → Identities** configuration (entity tags, exclusions, notifications) is governed by the Defender for Identity [role groups](https://learn.microsoft.com/defender-for-identity/role-groups); sensor management and data sources are administrator-only.
    - **Remediation actions** require a Microsoft Defender unified RBAC custom role with **Response (manage)** permissions.
    - Microsoft Entra ID actions (revoke session, mark as compromised) additionally require Entra roles such as **User Administrator**, **Authentication Administrator**, or **Security Operator** — see [Remediation actions](https://learn.microsoft.com/defender-for-identity/remediation-actions).
    - Domain Admin rights in Active Directory are needed for the gMSA, auditing, and SAM-R Group Policy work.

=== "Infrastructure"

    **Servers**

    - Domain controllers on Windows Server 2016, 2019, 2022, or 2025. Server core and desktop experience are both supported; **Nano Server is not**. Windows Server 2019 needs KB4487044 or later.
    - Minimum for a v2.x sensor: **2 cores**, **6 GB RAM**, **6 GB disk (10 GB recommended)**, .NET Framework 4.7 or later.
    - Set the machine **Power Option** to **High Performance**. On virtual machines, allocate memory statically — disable Hyper-V **Dynamic Memory**, or reserve all guest memory on VMware.
    - Keep server clocks synchronised to within **five minutes** of each other.
    - Run the [Defender for Identity sizing tool / capacity planning](https://learn.microsoft.com/defender-for-identity/deploy/capacity-planning) before production deployment.

    **Connectivity**

    - Outbound **TCP 443** to the Defender for Identity cloud service (`*.atp.azure.com`, specifically `https://<workspace>sensorapi.atp.azure.com`) — direct, via a forward [proxy](https://learn.microsoft.com/defender-for-identity/deploy/configure-proxy), or over ExpressRoute. **SSL inspection is not supported.**
    - Firewall-only environments can allowlist the **AzureAdvancedThreatProtection** service tag IP ranges.
    - For **NNR** with v2.x sensors, open inbound **TCP 135 (NTLM over RPC)**, **UDP 137 (NetBIOS)**, and/or **TCP 3389 (RDP)** from sensors to endpoints, with **UDP 53** reverse DNS as the secondary method. At least one primary method is required.

    **Windows event auditing**

    - Defender for Identity parses specific Windows events. Required on all domain controller sensors: **4662, 4726, 4728, 4729, 4730, 4732, 4733, 4741, 4743, 4753, 4756, 4757, 4758, 4763, 4776, 5136, 7045, 8004**.
    - AD FS servers additionally need **1202, 1203, 4624, 4625**; AD CS servers need **4870, 4882, 4885, 4887, 4888, 4890, 4896**; Entra Connect servers need **4624**.
    - This requires **advanced audit policy** (Directory Services advanced auditing on the domain root SACL), **NTLM auditing**, **domain object auditing** on the Configuration partition, and AD FS configuration container object auditing.
    - For **v3.x sensors on domain controllers**, turn on **Automatic Windows auditing configuration** (**Settings → Identities → Advanced features**) and the sensor applies all of it for you, re-checking every 24 hours.

=== "Before you start"

    - Run **[Test-MdiReadiness.ps1](https://learn.microsoft.com/defender-for-identity/deploy/prerequisites-sensor-version-2)** (also available in the Defender portal under **Identities → Tools**) to confirm the environment meets prerequisites.
    - Inventory every domain controller in every domain and forest, plus AD FS federation servers (not WAP), online AD CS servers with the Certification Authority Role Service, and **both active and staging** Entra Connect servers.
    - Decide your sensor version per server using the [deployment decision table](https://learn.microsoft.com/defender-for-identity/deploy/deploy-defender-identity).
    - In untrusted multi-forest environments you need **one DSA per forest**. Default limit is 30 credentials.
    - Schedule a maintenance window — installing .NET Framework or a pending restart can require a reboot.
    - Agree with the AD team who owns remediation of ISPM findings before you surface them.

## What you'll accomplish

By the end of this lab you will:

- [x] Deploy and validate **sensors on every domain controller**, with a gMSA Directory Service Account
- [x] Extend coverage to **AD FS, AD CS, and Microsoft Entra Connect** servers
- [x] Tune signal quality with **detection exclusions, honeytoken accounts, and alert tuning rules**
- [x] Remediate **Identity Security Posture Management** recommendations in Secure Score and Exposure Management
- [x] Investigate an identity incident using the **incident graph, identity page, and lateral movement paths**
- [x] Configure **action accounts**, response actions, attack disruption, and **advanced hunting** over the `Identity*` tables

## Use cases covered

Each use case is one way to implement Defender for Identity, walked through as **preconfig → configure → validate**:

| # | Surface | What you configure | Time |
|---|---|---|---|
| 1 | **Sensors on domain controllers** | Sensor package or activation, Directory Service Account, health | ~60 min |
| 2 | **AD FS, AD CS & Entra Connect servers** | Non-DC sensors, resolver DC, ADSync permissions | ~45 min |
| 3 | **Exclusions, honeytokens & alert tuning** | Entity tags, detection exclusions, tuning rules | ~30 min |
| 4 | **Identity Security Posture Management** | ISPM recommendations in Secure Score / Exposure Management | ~45 min |
| 5 | **Investigation** | Incident graph, identity page, lateral movement paths | ~45 min |
| 6 | **Response & integration** | Action accounts, attack disruption, Conditional Access, hunting | ~45 min |

## Generate lab data

"Lab data" for Defender for Identity is the **service account**, the **auditing configuration**, and a **honeytoken** — the three things that must exist before detections are meaningful. Run the following on a domain controller (or a management server with RSAT) as a Domain Admin.

```powershell
# --- 1. Create the gMSA used as the Directory Service Account (sensor v2.x) ---
Import-Module ActiveDirectory

# One-time per forest: create the KDS root key that generates gMSA passwords.
Add-KdsRootKey -EffectiveImmediately

# Name the gMSA and the group of sensor hosts allowed to retrieve its password.
$gMSA_AccountName    = 'mdiSvc01'
$gMSA_HostsGroupName = 'mdiSvc01Group'
$gMSA_HostNames      = 'DC1', 'DC2', 'ADFS1', 'ADCS1', 'AADC1'

if ($gMSA_HostsGroupName -eq 'Domain Controllers') {
    $gMSA_HostsGroup = Get-ADGroup -Identity 'Domain Controllers'
} else {
    $gMSA_HostsGroup = New-ADGroup -Name $gMSA_HostsGroupName -GroupScope DomainLocal -PassThru
    $gMSA_HostNames | ForEach-Object { Get-ADComputer -Identity $_ } |
        ForEach-Object { Add-ADGroupMember -Identity $gMSA_HostsGroupName -Members $_ }
}

New-ADServiceAccount -Name $gMSA_AccountName `
    -DNSHostName "$gMSA_AccountName.$env:USERDNSDOMAIN" `
    -PrincipalsAllowedToRetrieveManagedPassword $gMSA_HostsGroup
```

```powershell
# --- 2. Grant the DSA read access to the Deleted Objects container ---
# Needed so Defender for Identity can see user and computer deletions.
$Identity = 'mdiSvc01'

# A gMSA can't be granted the permission directly - put it in a group first.
$groupName = 'mdiUsr01Group'
if (Get-ADServiceAccount -Identity $Identity -ErrorAction SilentlyContinue) {
    $groupParams = @{
        Name           = $groupName
        SamAccountName = $groupName
        DisplayName    = $groupName
        GroupCategory  = 'Security'
        GroupScope     = 'Universal'
        Description    = 'Allowed to read the Deleted Objects container in AD'
    }
    $group = New-ADGroup @groupParams -PassThru
    Add-ADGroupMember -Identity $group -Members ('{0}$' -f $Identity)
    $Identity = $group.Name
}

$distinguishedName = ([adsi]'').distinguishedName.Value
$deletedObjectsDN  = 'CN=Deleted Objects,{0}' -f $distinguishedName

# Take ownership, then grant 'List Contents' and 'Read Property' (LCRP).
C:\Windows\System32\dsacls.exe @("$deletedObjectsDN", '/takeOwnership')
C:\Windows\System32\dsacls.exe @("$deletedObjectsDN", '/G',
    ('{0}\{1}:LCRP' -f ([adsi]'').name.Value, $Identity))
```

```powershell
# --- 3. Check and apply the required Windows event auditing ---
Install-Module DefenderForIdentity -Scope CurrentUser
Import-Module DefenderForIdentity

# Report on what is currently configured, from the domain GPOs.
New-MDIConfigurationReport -Path 'C:\Reports' -Mode Domain `
    -Identity 'CONTOSO\mdiSvc01$' -OpenHtmlReport

Get-MDIConfiguration -Mode Domain -Configuration All

# Create/update the GPOs for advanced audit policy, NTLM auditing,
# object auditing and the other post-deployment settings.
Set-MDIConfiguration -Mode Domain -Configuration All -GpoNamePrefix 'CONTOSO'

# Confirm the DSA has read-only rights and no excessive admin permissions.
Test-MDIDSA -Identity 'mdiSvc01' -Detailed
```

```powershell
# --- 4. Create a dormant honeytoken account ---
# Attractive name, never used by anything. Any authentication, LDAP or SAM-R
# query, attribute change, or group change involving it is suspicious by
# definition and raises a Defender for Identity alert.
$htPassword = Read-Host -AsSecureString -Prompt 'Password for the honeytoken account'

New-ADUser -Name 'SQL-Admin' -SamAccountName 'SQL-Admin' `
    -UserPrincipalName 'SQL-Admin@contoso.com' `
    -DisplayName 'SQL Service Administrator' `
    -Description 'Monitored honeytoken account - do not use' `
    -Path 'OU=Service Accounts,DC=contoso,DC=com' `
    -AccountPassword $htPassword -Enabled $true

# Then tag it in the portal: Settings > Identities > Honeytoken > Tag users.
```

!!! warning "Validate with what Microsoft documents — nothing else"
    This lab never publishes attack tooling. Microsoft documents safe ways to prove the deployment works, and those are the only ones used here:

    - **Posture:** flip `ms-DS-MachineAccountQuota` to a non-compliant value and back, and watch the **Resolve unsecure domain configurations** recommendation appear and clear.
    - **Alerts:** sign in to a **tagged honeytoken account**, create a suspicious service on a domain controller, or run a remote command on a domain controller as an administrator from your workstation.
    - **Response:** run a remediation action against a disposable test user and confirm the change in Active Directory.
    - **Telemetry:** confirm rows land in `IdentityDirectoryEvents`, `IdentityInfo`, and `IdentityQueryEvents`.

    Do all of this in a **test environment**, and read [Best practices before offensive security testing](https://learn.microsoft.com/defender-for-identity/security-testing-best-practices) before any wider security testing.

## Recommended policy setup

!!! tip "Coverage first, tuning second"
    Do not tune anything until every domain controller reports **Running** with no health issues. Most "false positives" in the first week are actually missing sensors, missing audit events, or failed name resolution — and exclusions applied at that point hide real detections later.

| Setting | Recommended start |
|---|---|
| Sensor coverage | **Every** domain controller in every domain and forest, including RODCs |
| Sensor version | **v3.x** on Windows Server 2019+ domain controllers; **v2.x** for Server 2016 and earlier, and for non-DC AD FS / AD CS / Entra Connect servers |
| Directory Service Account | **gMSA**, read-only, one per forest — required for v2.x and for all non-DC sensors; v3.x uses LocalSystem |
| Windows event auditing | **Automatic Windows auditing configuration** for v3.x domain controllers; `Set-MDIConfiguration` GPOs everywhere else |
| Action account | **Automatically use the sensor's local system account** (required if any sensor is v3.x) |
| Entity tags | Tag **sensitive** users, groups, and devices; create at least one **honeytoken** account per domain |
| Noise reduction | Prefer **alert tuning rules** over detection exclusions; reserve exclusions for known scanners |
| Health issues | Review weekly; enable **email notifications** for health issues and new alerts |
| Posture | Filter Secure Score **Recommended actions** by the Defender for Identity product; fix identity-infrastructure and certificate findings first |
| Lateral movement paths | Configure the **SAM-R** Group Policy on all computers **except** domain controllers |
| Retention | Stream alerts to Microsoft Sentinel if you need retention beyond the Defender portal defaults |

## Use case 1 — Deploy sensors on domain controllers

*Install or activate a sensor on every domain controller in the contoso.com forest so that Kerberos, NTLM, LDAP, and DNS activity on each DC is parsed locally — and give the classic sensors a gMSA Directory Service Account so they can resolve entities across all domains.*

### Preconfig

Licensing confirmed, [capacity planning](https://learn.microsoft.com/defender-for-identity/deploy/capacity-planning) done, outbound 443 to `*.atp.azure.com` verified, the **gMSA and auditing** from [lab data](#generate-lab-data) in place, and the **Security Administrator** role. Run `Test-MdiReadiness.ps1` and resolve anything it flags before you start.

### Configure

=== "Sensor v3.x (Server 2019+)"

    1. Confirm the domain controller has **Defender for Endpoint onboarded** (Defender Antivirus may be in active or passive mode), runs **Windows Server 2019 or later** with the required cumulative update, and has **no v2.x sensor** installed.
    2. In **[security.microsoft.com](https://security.microsoft.com)** go to **Settings → Identities → Sensors**.
    3. Locate the server and **activate** the sensor — no package download is required.
    4. Go to **Settings → Identities → Advanced features** and turn on **Automatic Windows auditing configuration**.
    5. Configure **RPC auditing** as described in the [v3.x deployment guide](https://learn.microsoft.com/defender-for-identity/deploy/deploy-sensor-v3).
    6. Note the v3.x limitations: no VPN integration, no syslog notifications, and constraints with Azure ExpressRoute.

    !!! note "Already running v2.x?"
        Eligible servers show as **Ready for migration** on the **Sensors** page. The v2.x sensor keeps running until the v3.x sensor is ready, so there is no downtime. See [Migrate to sensor v3.x](https://learn.microsoft.com/defender-for-identity/deploy/migrate-to-sensor-v3).

=== "Sensor v2.x (Server 2016 or earlier)"

    1. In **[security.microsoft.com](https://security.microsoft.com)** go to **System → Settings → Identities → Sensors → Add sensor**.
    2. Choose **Continue with classic sensor**, save the installation package, and copy the **Access key** to a secure location. The key is a one-time password used only for initial registration; regenerate it periodically with **Regenerate key**.
    3. Copy the .zip to the domain controller and **extract it** — installing directly from the .zip fails.
    4. Run **Azure ATP sensor setup.exe** as administrator. The wizard detects the server role and selects the sensor type automatically.
    5. On **Configure the sensor**, keep the default install path (`%programfiles%\Azure Advanced Threat Protection sensor`) and paste the **Access key** → **Install**.
    6. For Server Core or software-distribution deployment, use the silent installation; if you use a proxy, combine installation and proxy configuration in one silent install.

=== "Directory Service Account"

    1. In **[security.microsoft.com](https://security.microsoft.com)** go to **Settings → Identities → Directory service accounts → Add credentials**.
    2. Enter the **Account name** (for a gMSA, ending in `$`, for example `mdiSvc01$`) — not in UPN format — and the full **FQDN of the domain** the account lives in.
    3. Select **Group managed service account**. gMSA accounts do not need a password.
    4. Grant the gMSA the **Log on as a service** right on every sensor server. If you set it through Group Policy, add **both** `NT Service\All Services` **and** the gMSA account.
    5. If you added computers to the gMSA group after they received a Kerberos ticket, reboot them or run `klist purge -li 0x3e7` so they can retrieve the password.
    6. Add one DSA entry **per forest** in untrusted multi-forest environments.

### Validate

1. **Settings → Identities → Sensors** — every domain controller shows **Running**. First activation can take up to an hour; later ones appear within five minutes.
2. **Settings → Identities → Deployment → Health issues** — no open issues on either the **Global** or **Sensor** tab. A sensor that can't authenticate over LDAP at startup will not enter a running state and raises a health issue.
3. **Identities → Dashboard** — review the Identity Security dashboard for expected counts from your environment.
4. **Assets → Devices** and **Assets → Identities** — open a domain controller and a user from a newly onboarded domain and confirm **Overview**, **Observed in organization**, and **Timeline** data is populated.
5. Run the documented verification queries in **Hunting → Advanced hunting**:

    ```kusto
    IdentityDirectoryEvents
    | where TargetDeviceName contains "DC_FQDN" // insert domain controller FQDN

    IdentityInfo
    | where AccountDomain contains "domain"     // insert domain

    IdentityQueryEvents
    | where DeviceName contains "DC_FQDN"       // insert domain controller FQDN
    ```

!!! success "What 'good' looks like"
    Every domain controller is **Running**, the health issues list is empty, identity and device pages show timelines, and all three `Identity*` tables return rows for the new domain.

---

## Use case 2 — Extend coverage to AD FS, AD CS and Entra Connect servers

*Your federation servers issue the tokens, your certificate authority issues the certificates that authenticate as anyone, and Entra Connect holds the bridge to the cloud. Put sensors on all three so AD FS token abuse, AD CS template abuse (ESC1–ESC15), and hybrid-sync attacks are detected — and so certificate-authority and hybrid posture assessments appear at all.*

### Preconfig

Use case 1 complete. A **Directory Service Account is mandatory** here — a sensor on a non-domain-controller server cannot use the local service account to connect to the domain. Know which servers qualify:

- **AD FS** — federation servers only. Sensors are **not** required on Web Application Proxy (WAP) servers.
- **AD CS** — servers with the **Certification Authority Role Service** only. Offline CAs do not need a sensor.
- **Microsoft Entra Connect** — install on **both active and staging** servers.
- If the role runs **on a domain controller** with Windows Server 2019 or later, deploy **sensor v3.x** on the domain controller instead of a separate v2.x sensor.

### Configure

=== "AD FS"

    1. Install the **v2.x sensor** on each federation server using the package and access key from Use case 1.
    2. Configure Windows event auditing for AD FS so events **1202**, **1203**, **4624**, and **4625** are logged.
    3. Add object-level auditing on the **AD FS configuration container** so configuration changes are captured.
    4. Confirm the DSA is configured — the sensor cannot authenticate to the domain without it.

=== "AD CS"

    1. Install the **v2.x sensor** on each online CA with the Certification Authority Role Service.
    2. Configure the AD CS audit filter so events **4870, 4882, 4885, 4887, 4888, 4890, 4896** are logged.
    3. Certificate **template** assessments are available to any customer with AD CS in the environment, but certificate **authority** assessments require a sensor on the AD CS server — this step is what unlocks ESC6, ESC7, ESC8, and ESC11 findings.

=== "Microsoft Entra Connect"

    1. Install the **v2.x sensor** on both the active and the staging Entra Connect server.
    2. Configure auditing so event **4624** is logged.
    3. If the **ADSync** database is hosted on an **external SQL server instance**, run the documented PowerShell on **each** Entra Connect server to grant the sensor access to the ADSync database and execute permissions on the relevant stored procedures.
    4. Hybrid-security posture recommendations only appear when a sensor runs on an Entra Connect server.

=== "Resolver domain controller"

    1. During installation on a non-DC server the closest domain controller is selected automatically.
    2. To check or change it, go to **Settings → Identities → Sensors**, select the sensor, and in **Domain controller (FQDN)** enter the FQDN of the resolver domain controller.
    3. Select **+ Add**, then **Save**.

### Validate

1. **Settings → Identities → Sensors** — the AD FS, AD CS, and Entra Connect sensors show **Running**, with the expected resolver domain controller.
2. **Settings → Identities → Deployment → Health issues** — no auditing or DSA health issues for the new servers.
3. Run `New-MDIConfigurationReport -Mode LocalMachine` on each new server and confirm the required event IDs are being audited.
4. In **Microsoft Secure Score → Recommended actions**, filter by **Defender for Identity** and confirm **certificate authority** and **hybrid security** recommendations now appear — they are only produced when these sensors exist.
5. In advanced hunting, confirm `IdentityLogonEvents` contains authentication activity attributed to the AD FS servers.

---

## Use case 3 — Configure detection exclusions, honeytoken accounts and alert tuning

*A weekly vulnerability scan sweeps DNS and LDAP across the estate and lights up reconnaissance alerts every Sunday night. Suppress that one scanner precisely, tag your executive and Tier-0 accounts as sensitive so sensitivity-dependent detections fire, and plant a dormant `SQL-Admin` honeytoken that no legitimate process will ever touch.*

### Preconfig

Sensors healthy for at least a few days so you can tell noise from signal. Have ready: the IP addresses and hostnames of vulnerability scanners and identity-management tooling, your Tier-0 group list, and the honeytoken account created in [lab data](#generate-lab-data).

### Configure

=== "Entity tags"

    1. Go to **Settings → Identities** and choose the tag type: **Sensitive**, **Honeytoken**, or **Exchange server**.
    2. **Sensitive** supports users, devices, and groups. Tag Tier-0 groups, break-glass accounts, and executives — several detections (for example sensitive group modification) depend on this status.
    3. **Honeytoken** supports users and devices. Tag the `SQL-Admin` account you created. Leave it dormant forever.
    4. **Exchange server** supports devices only. Defender for Identity already tags Exchange servers automatically as high-value; add any it missed.
    5. Select **Tag users** / **Tag devices** / **Tag groups**, pick the entities, and save.

=== "Detection exclusions"

    1. Go to **Settings → Identities → Excluded entities**.
    2. Add the scanner's **IP address**, **computer**, **domain**, or **user** to the specific detection it triggers — for example excluding a DNS-based scanner from **DNS Reconnaissance**.
    3. Review the domains Microsoft pre-populates for **Suspicious communication over DNS**; you can remove them if you want the alerts.
    4. Keep the list short and dated. Every exclusion is a permanent blind spot for that detection.

=== "Alert tuning"

    1. Prefer **alert tuning** over exclusions: tuning rules allow more granular conditions and you can still **review** the alerts that were tuned.
    2. In the Defender portal open an alert and choose **Tune alert**, or manage rules from the alert settings.
    3. Scope the rule by service source, detector, and entity conditions.
    4. When you replace an existing exclusion with a tuning rule, map the excluded entity to the corresponding **detector**, then confirm the detector appears under **Alert tuning** so the intended scope is preserved.

### Validate

1. Sign in to the tagged **honeytoken** account against a monitored domain controller — a **honeytoken authentication activity** alert should appear in the Defender portal.
2. Query the honeytoken over LDAP or SAM-R and confirm the corresponding honeytoken alerts fire (attribute and group-membership changes require event **5136** auditing).
3. Re-run the scanner window and confirm the previously noisy detection no longer creates alerts — while other detections from the same source still do.
4. Open a tuned alert and confirm it is visible as **tuned** rather than silently missing.
5. Confirm your sensitive tags are reflected on the **Assets → Identities** page and on the identity page **Account tags**.

---

## Use case 4 — Identity Security Posture Management

*Turn the sensors you just deployed into a to-do list for the Active Directory team: unsecure domain configurations, dormant accounts in sensitive groups, Entra ID accounts that are also privileged on-premises, and certificate templates that let any user request a certificate valid for a domain admin.*

### Preconfig

Sensors running for at least **24 hours** — assessments update in near real time but scores and statuses refresh daily. Certificate-authority assessments require a sensor on an **AD CS** server, and hybrid-security assessments require a sensor on an **Entra Connect** server (Use case 2). A Defender for Identity licence is required to see the assessments in Secure Score.

### Configure

=== "Microsoft Secure Score"

    1. Open the **[Secure Score dashboard](https://security.microsoft.com/securescore)** in the Defender portal.
    2. Select the **Recommended actions** tab and filter by category **Identity**, or by the **Defender for Identity** product.
    3. Work through the five assessment categories:
        - **Hybrid security** — synchronisation, authentication, and authorisation weaknesses between AD and Entra ID / other IdPs.
        - **Identity infrastructure** — domain controller and core directory misconfigurations, for example **Resolve unsecure domain configurations** (LDAP signing, machine account quota).
        - **Certificates** — AD CS templates and CA settings (ESC1, ESC2, ESC3, ESC4, ESC6, ESC7, ESC8, ESC11, ESC15).
        - **Accounts** — for example **Dormant entities in sensitive groups**, **Remove stale Active Directory accounts**, and **Entra ID privileged accounts that are also privileged in Active Directory**.
        - **Group policy** — policy-driven weaknesses.
    4. Open an assessment to see the impacted entities and the remediation guidance, then hand the list to the AD owners.

=== "Exposure Management"

    1. Go to **Exposure management → Recommendations** and open the **Identities** tab for the unified recommendations catalogue.
    2. Use **Add filter** to narrow to misconfigurations you own; recommendations here come from ISPM as well as Secure Score.
    3. Track progress against the **Identity security initiative**, where related metrics roll up into an initiative score.
    4. Use **Exposure management → Attack surfaces** to see how an identity weakness connects to critical assets.

=== "From an identity"

    1. Open any identity from **Assets → Identities**.
    2. Select the **Security recommendations** tab to see ISPM findings scoped to that identity's accounts.
    3. Selecting a recommendation opens the details in Secure Score for remediation guidance.

### Validate

1. Prove the pipeline end to end with the Microsoft-documented posture test, in a **test** environment:

    ```powershell
    # Set a non-compliant state
    Set-ADObject -Identity ((Get-ADDomain).distinguishedname) -Replace @{"ms-DS-MachineAccountQuota"="10"}

    # Check the local configuration
    Get-ADObject -Identity ((Get-ADDomain).distinguishedname) -Properties ms-DS-MachineAccountQuota

    # Return it to a compliant state
    Set-ADObject -Identity ((Get-ADDomain).distinguishedname) -Replace @{"ms-DS-MachineAccountQuota"="0"}
    ```

2. In **Secure Score → Recommended actions**, filter by **Defender for Identity** and confirm the **Resolve unsecure domain configurations** recommendation appears, then clears after remediation.
3. Confirm the impacted-entity list updates within a few minutes of the change, and that the score itself moves within 24 hours.
4. Confirm certificate and hybrid recommendations are present — if they are missing, you are missing the AD CS or Entra Connect sensor.
5. Record a baseline identity score so you can show the trend at the end of the rollout.

---

## Use case 5 — Investigate identity alerts and lateral movement paths

*A helpdesk account triggers a suspected pass-the-ticket alert. Work it end to end: read the incident graph to see which device and which identity, open the identity page for the timeline and observed devices, then check whether a lateral movement path connects that ordinary account to a domain admin.*

### Preconfig

Sensitive entities tagged (Use case 3). For lateral movement path detection the sensor must be able to enumerate local administrators via **SAM-R**, which requires a Group Policy change — add the Defender for Identity service account to the **Network access: Restrict clients allowed to make remote calls to SAM** policy, and apply that policy to **all computers except domain controllers**. Note that SAM-R queries for lateral movement paths are **not supported** when the sensor runs with only the local service account.

### Configure

=== "Incident and alert queue"

    1. Go to **Incidents & alerts → Incidents** and open an incident containing a Defender for Identity alert.
    2. Use the **Attack story** / graph view to see the correlated identities, devices, and alerts from other Defender workloads in one narrative.
    3. Open the alert page for evidence, MITRE mapping, and the **learning period** for that detector.
    4. For alerts that depend on **NNR**, check the degree of certainty in the evidence — a low active-name-resolution success rate lowers confidence and shows up as a health issue.

=== "Identity page"

    1. Go to **Assets → Identities**, or pivot from the alert, incident, advanced hunting result, activity log, or action center.
    2. Review the top section for org information and **Account tags**, then work the tabs:
        - **Overview** — summary and the **Actions** menu.
        - **Observed in organization** — linked **Accounts** (with the primary account marked), **Devices**, **Locations**, and **Groups**. This is your blast radius.
        - **Alerts** — everything correlated to this identity.
        - **Timeline** — unified activity across Defender for Identity, Defender for Cloud Apps, and Defender for Endpoint.
        - **Security recommendations** — ISPM findings for this identity.
        - **Attack paths** — potential paths leading to or through this identity.
    3. Use **Manage related identities and accounts** to link or unlink accounts that automatic correlation missed.

=== "Lateral movement paths"

    1. Open the identity page for a **sensitive** account and review its lateral movement path graph.
    2. Read the path in reverse: which non-sensitive accounts have local administrator rights on machines where the sensitive account has logged on.
    3. Break the path — remove the unnecessary local admin rights, or stop the sensitive account signing in to workstations.
    4. Cross-check the **Attack paths** tab in Exposure Management for the same relationship expressed as an attack path to a critical asset.

### Validate

1. Generate a documented test signal in a lab — sign in to the honeytoken account, create a suspicious service on a domain controller, or run a remote command against a domain controller as an administrator — and confirm the alert lands in the queue with full evidence.
2. Confirm the incident graph shows the device **and** the identity, and that the identity page timeline contains the matching activity.
3. Confirm a lateral movement path renders for at least one tagged sensitive account; if none render, verify the SAM-R Group Policy and the DSA.
4. Confirm **Reports → Identities → Report management** produces the summary of alerts and health issues, sensitive group modifications, and clear-text password detections.
5. Close the loop: document the true/false positive verdict on the alert so the tuning decision in Use case 3 is evidence-based.

---

## Use case 6 — Automated response and integration

*When the SOC confirms the compromise at 2 a.m., an analyst should be able to disable the on-premises account, force a password change, and mark the identity as compromised in Entra ID from the same page — and a risk-based Conditional Access policy should do the rest without waiting for a human.*

### Preconfig

An analyst account holding a Microsoft Defender unified RBAC custom role with **Response (manage)** permissions, plus the relevant Microsoft Entra roles for cloud actions. **Action accounts** must be configured — remediation actions are executed by the sensor on a **domain controller**; sensors on AD FS, AD CS, or Entra Connect servers that are not domain controllers never perform them. A disposable test user in Active Directory.

### Configure

=== "Action accounts"

    1. Go to **Settings → Identities → Microsoft Defender for Identity → Manage action accounts**.
    2. Select **Automatically use the sensor's local system account**. This is **required** if any sensor is v3.x and is recommended for every environment, including mixed v2.x/v3.x deployments.
    3. Only if you must scope permissions more tightly on a **v2.x** deployment, create a dedicated gMSA action account instead:
        - Grant it **Log on as a service** on every domain controller running a sensor.
        - In **Active Directory Users and Computers**, on the domain or OU → **Security → Advanced → Add**, select the gMSA (enable **Service accounts** in **Object types**), set **Applies to** = **Descendant User objects**, and grant:

            | Action | Permissions | Properties |
            |---|---|---|
            | Force password reset | Reset password | Read `pwdLastSet`, Write `pwdLastSet` |
            | Disable user | — | Read `userAccountControl`, Write `userAccountControl` |

        - Optionally add **Descendant Group objects** with `Read members` and `Write members`.
        - Add it in the portal with **Manage action accounts → + Create new account**.
    4. Never reuse the **Directory Service Account** as the action account — the DSA needs read-only rights, the action account needs write rights on user objects. Avoid using the action account gMSA on servers other than domain controllers.

=== "Response actions"

    1. Open an identity from **Assets → Identities**, an advanced hunting result, or the **Action center**.
    2. Select **Actions** (or right-click the identity) and choose the remediation action:

        | Action | What it does | Identity systems |
        |---|---|---|
        | **Disable** | Blocks sign-in and access to network resources for all accounts linked to the identity, without deleting data | Active Directory, Microsoft Entra ID, Okta |
        | **Enable** | Re-enables previously disabled accounts | Active Directory, Microsoft Entra ID, Okta |
        | **Force password change** | Requires a password change at next sign-in, invalidating stolen credentials | Active Directory |
        | **Revoke session** | Revokes active sessions | Microsoft Entra ID, Okta |
        | **Mark as compromised** | Marks linked accounts as compromised in Microsoft Entra ID | Microsoft Entra ID |

    3. Confirm the action. Authorisation happens **before** execution — an unauthorised initiator is blocked.
    4. Track everything in **Actions & submissions → Action center**.

=== "Attack disruption & Conditional Access"

    1. Attack disruption applies these same capabilities automatically when a high-confidence attack is detected. For an account hosted in **Active Directory**, the disable action runs on onboarded domain controllers; if the account is **synced**, it is also disabled in Microsoft Entra ID; a **cloud-only** account is disabled through the Microsoft-managed *Microsoft Defender for Identity* enterprise application.
    2. Use **Mark as compromised** to raise the user's risk in Microsoft Entra ID, then let a **risk-based Conditional Access policy** handle the rest.
    3. In the Microsoft Entra admin center create a **user risk** Conditional Access policy: **All users** (excluding break-glass accounts) → **All resources** → **Conditions → User risk = High** → **Grant → Require risk remediation** or **Require password change**.
    4. Combine with a **sign-in risk** policy requiring multifactor authentication so users can self-remediate without an analyst.

=== "Advanced hunting"

    1. Go to **Hunting → Advanced hunting** and chain the three sensor-fed tables to find accounts that enumerated the directory, failed to authenticate, and then had directory changes made against them:

        ```kusto
        // Recon -> failed sign-ins -> directory change, correlated per account.
        let lookback = 7d;
        let noisyRecon =
            IdentityQueryEvents
            | where Timestamp > ago(lookback)
            | where Protocol has_any ("Samr", "Ldap")
            | summarize QueryCount = count(),
                        DistinctTargets = dcount(QueryTarget),
                        SampleTargets = make_set(QueryTarget, 10)
                by AccountUpn, DeviceName
            | where DistinctTargets > 50;
        let failedSignIns =
            IdentityLogonEvents
            | where Timestamp > ago(lookback)
            | where ActionType == "LogonFailed"
            | summarize FailedLogons = count(), TargetedDevices = dcount(DeviceName)
                by AccountUpn;
        let directoryChanges =
            IdentityDirectoryEvents
            | where Timestamp > ago(lookback)
            | where ActionType has_any ("Group Membership changed", "Password", "Account Enabled")
            | summarize Changes = count(), LastChange = max(Timestamp)
                by AccountUpn;
        noisyRecon
        | join kind=leftouter failedSignIns on AccountUpn
        | join kind=leftouter directoryChanges on AccountUpn
        | project AccountUpn, DeviceName, QueryCount, DistinctTargets, SampleTargets,
                  FailedLogons, TargetedDevices, Changes, LastChange
        | order by DistinctTargets desc
        ```

    2. Use the in-portal **schema reference** to see the exact `ActionType` values your tenant produces before you commit to a filter.
    3. Save the query as a **custom detection rule** so the pattern alerts automatically, and take response actions directly from the hunting results.

### Validate

1. Run a remediation action against the disposable test user from the identity page, then check Active Directory for the expected `userAccountControl` or `pwdLastSet` change.
2. Confirm the action is recorded in the **Action center** with the initiating analyst and outcome.
3. Confirm an unauthorised account (no **Response (manage)** permission) is blocked from taking the action.
4. Mark the test user as compromised and confirm the user risk level and Conditional Access enforcement in Microsoft Entra ID, then reset it.
5. Confirm the hunting query returns rows and that the saved custom detection rule creates an alert on the next match.

## Extensibility

- **Microsoft Defender XDR** — identity alerts correlate with endpoint, email, and cloud app alerts into a single incident; identity signals also power **automatic attack disruption**.
- **Microsoft Defender for Endpoint** — required on the server for **sensor v3.x**, and device timelines give you the process context behind an identity alert. See the [Defender for Endpoint lab](endpoint.md).
- **Microsoft Defender for Cloud Apps** — `IdentityLogonEvents` also carries Microsoft online service sign-ins from Defender for Cloud Apps, so on-premises and SaaS authentication sit in one table. See the [Defender for Cloud Apps lab](cloud-apps.md).
- **Microsoft Defender for Office 365** — a phishing email that harvests credentials becomes an identity alert minutes later; the incident links both. See the [Defender for Office 365 lab](office-365.md).
- **Microsoft Entra ID Protection & Conditional Access** — *mark as compromised* raises user risk so risk-based policies can require remediation without analyst involvement.
- **Microsoft Security Exposure Management** — ISPM recommendations feed the identity security initiative, attack paths, and the exposure graph.
- **Microsoft Sentinel / SIEM** — stream alerts and the `Identity*` tables through the Defender XDR connector for long-term retention and cross-source correlation.
- **DefenderForIdentity PowerShell module** — `New-MDIConfigurationReport`, `Get-MDIConfiguration`, `Set-MDIConfiguration`, and `Test-MDIDSA` make deployment auditable and repeatable.

### Integration requirements

| Integration | Requirement |
|---|---|
| Defender for Identity (any capability) | EMS E5, Microsoft 365 E5/A5/G5, E5/F5 Security, F5 Security + Compliance, or standalone |
| Sensor v3.x | Windows Server 2019+ domain controller, required cumulative update, **Defender for Endpoint onboarded**, no v2.x sensor present |
| Sensors on AD FS / AD CS / Entra Connect | **Directory Service Account** configured; v2.x sensor for non-domain-controller servers |
| Certificate authority posture assessments | Sensor installed on an **AD CS** server |
| Hybrid security posture assessments | Sensor installed on a **Microsoft Entra Connect** server |
| Lateral movement paths | DSA plus the **SAM-R** Group Policy on all computers except domain controllers |
| Remediation actions | Action account set to the sensor's local system account, plus **Response (manage)** in Defender unified RBAC |
| Identity Explorer (Preview) | Microsoft Sentinel data lake licence |
| Sentinel streaming | Defender XDR connector + Log Analytics workspace |

## Industry use cases

=== "Financial services"

    Protect **Tier-0 and trading-desk accounts**: tag them as sensitive, break every lateral movement path from workstations to domain admins, and treat AD CS certificate-template findings (ESC1/ESC4) as production incidents — a certificate valid for an arbitrary user is a silent path to core banking systems.

=== "Telecommunication"

    Cover **large multi-domain, multi-forest estates** where OSS/BSS platforms live in their own forests. Deploy one DSA per forest, watch for reconnaissance against subscriber-management service accounts, and use honeytokens named after legacy provisioning accounts that attackers expect to find.

=== "Public sector & SOE"

    Produce **audit evidence**: scheduled reports of sensitive group modifications and clear-text password detections, a documented ISPM remediation trail in Secure Score, and Action center records of every response action taken on a citizen-data-adjacent account.

=== "Energy & resources"

    Guard the **IT/OT boundary**. The corporate domain controllers that authenticate engineering workstations are the pivot point into plant networks — full sensor coverage plus lateral movement path remediation matters more than any single detection, and dormant vendor accounts should be found by the accounts assessments.

=== "Manufacturing & conglomerates"

    Standardise across **acquired business units with inherited forests and trusts**. Deploy sensors per forest, use the identity inventory and service account discovery to find unmanaged legacy service accounts, and use ISPM to give each business unit its own remediation backlog.

## Change management & rollout

Sensor deployment touches domain controllers, so treat it like any other change to Tier-0 infrastructure. The risk is not the sensor itself — it is lightweight and only parses locally — but the **auditing changes**, the **service account**, and the **response actions**, which can disable a production account if scoped carelessly. Roll out in waves, and keep detection and response separated in time.

| Phase | What you do | Who's affected | Move on when… |
|---|---|---|---|
| **1. Pilot** | Deploy to 2–3 domain controllers in one domain during a maintenance window; configure the gMSA DSA and auditing; leave response actions unused. | The AD team | Sensors run for 1–2 weeks with no health issues and no domain controller performance impact |
| **2. Expand** | Cover every domain controller in that domain, then add the AD FS, AD CS, and Entra Connect servers; tag sensitive entities and add honeytokens; start triaging alerts read-only. | AD team + SOC | Alert volume is understood, tuning rules are in place, and posture recommendations are assigned to owners |
| **3. Tenant-wide** | Deploy to every domain and forest, including RODCs; configure the SAM-R policy for lateral movement paths; enable action accounts and grant **Response (manage)** to named analysts. | Everyone authenticating against AD | All domain controllers report **Running**, health issues are empty, and a test remediation action succeeds end to end |
| **4. Operate** | Review health issues weekly, work the ISPM backlog monthly, re-baseline the identity score quarterly, and migrate eligible v2.x sensors to v3.x. | Ongoing | — |

!!! tip "Least-disruption levers"
    - **Start in a safe mode:** deploy sensors and read alerts for weeks before you enable response actions — detection is passive, disabling an account is not.
    - **Communicate first:** tell the AD team exactly which auditing settings and GPOs will change, and tell the SOC which alerts require a domain controller change to remediate.
    - **Keep a rollback path:** auditing GPOs can be created disabled or unlinked (`Set-MDIConfiguration -CreateGpoDisabled -SkipGpoLink`), sensors can be uninstalled, and v2.x keeps running during a v3.x migration.
    - **Log the change:** record the sensor version, the DSA, the auditing GPOs, and every exclusion or tuning rule with a date and an owner in your change-management system.

## Summary & golden rules

- **Coverage beats tuning.** A sensor on every domain controller — including RODCs — plus AD FS, AD CS, and Entra Connect is what makes the detections and the posture assessments work at all.
- **Separate read from write.** The Directory Service Account is read-only (gMSA, v2.x); the action account writes to user objects (LocalSystem by default). Never use one account for both.
- **Posture is the point.** ISPM recommendations in Secure Score and Exposure Management prevent the attacks that the alerts would otherwise detect too late — work the backlog, don't just watch the queue.
- **Prefer alert tuning to exclusions,** and validate only with the safe, Microsoft-documented methods: honeytoken sign-ins, the machine-account-quota posture test, and the advanced hunting verification queries.

## Sources

- [Microsoft Defender for Identity overview](https://learn.microsoft.com/defender-for-identity/what-is)
- [Defender for Identity deployment overview](https://learn.microsoft.com/defender-for-identity/deploy/deploy-defender-identity)
- [Deploy the Defender for Identity sensor v3.x](https://learn.microsoft.com/defender-for-identity/deploy/deploy-sensor-v3)
- [Defender for Identity sensor v2.x prerequisites](https://learn.microsoft.com/defender-for-identity/deploy/prerequisites-sensor-version-2)
- [Download and install a Defender for Identity sensor v2.x](https://learn.microsoft.com/defender-for-identity/deploy/install-sensor)
- [Configure sensors for AD FS, AD CS, and Microsoft Entra Connect](https://learn.microsoft.com/defender-for-identity/deploy/active-directory-federation-services)
- [Directory Service Accounts for Defender for Identity](https://learn.microsoft.com/defender-for-identity/deploy/directory-service-accounts)
- [Configure a gMSA directory service account](https://learn.microsoft.com/defender-for-identity/deploy/create-directory-service-account-gmsa)
- [Configure Defender for Identity action accounts](https://learn.microsoft.com/defender-for-identity/deploy/manage-action-accounts)
- [Configure Windows event auditing](https://learn.microsoft.com/defender-for-identity/deploy/configure-windows-event-collection)
- [Configure SAM-R to enable lateral movement path detection](https://learn.microsoft.com/defender-for-identity/deploy/remote-calls-sam)
- [Plan capacity for Defender for Identity](https://learn.microsoft.com/defender-for-identity/deploy/capacity-planning)
- [Configure endpoint proxy and internet connectivity settings](https://learn.microsoft.com/defender-for-identity/deploy/configure-proxy)
- [Validate sensor deployment on domain controllers](https://learn.microsoft.com/defender-for-identity/deploy/test-sensor)
- [Migrate to Defender for Identity sensor v3.x](https://learn.microsoft.com/defender-for-identity/deploy/migrate-to-sensor-v3)
- [Network Name Resolution (NNR)](https://learn.microsoft.com/defender-for-identity/nnr-policy)
- [Defender for Identity health issues](https://learn.microsoft.com/defender-for-identity/health-alerts)
- [Defender for Identity entity tags](https://learn.microsoft.com/defender-for-identity/entity-tags)
- [Configure Defender for Identity detection exclusions](https://learn.microsoft.com/defender-for-identity/exclusions)
- [Security alerts in Microsoft Defender for Identity](https://learn.microsoft.com/defender-for-identity/alerts-overview)
- [Defender for Identity classic alerts](https://learn.microsoft.com/defender-for-identity/alerts-mdi-classic)
- [Defender for Identity alerts in Microsoft Defender format](https://learn.microsoft.com/defender-for-identity/alerts-xdr)
- [Defender for Identity security posture assessments](https://learn.microsoft.com/defender-for-identity/security-assessment)
- [Accounts security posture assessments](https://learn.microsoft.com/defender-for-identity/security-posture-assessments/accounts)
- [Certificates security posture assessments](https://learn.microsoft.com/defender-for-identity/security-posture-assessments/certificates)
- [Unified identity security recommendations (Preview)](https://learn.microsoft.com/defender-xdr/identity-security/identity-security-recommendations)
- [Review security recommendations in Exposure Management](https://learn.microsoft.com/security-exposure-management/security-recommendations)
- [View the Identity inventory](https://learn.microsoft.com/defender-for-identity/identity-inventory)
- [Investigate an identity](https://learn.microsoft.com/defender-xdr/investigate-users)
- [Remediation actions in Microsoft Defender for Identity](https://learn.microsoft.com/defender-for-identity/remediation-actions)
- [Automatic attack disruption in Microsoft Defender](https://learn.microsoft.com/defender-xdr/automatic-attack-disruption)
- [Risk-based access policies in Microsoft Entra ID Protection](https://learn.microsoft.com/entra/id-protection/concept-identity-protection-policies)
- [IdentityLogonEvents table](https://learn.microsoft.com/defender-xdr/advanced-hunting-identitylogonevents-table)
- [IdentityQueryEvents table](https://learn.microsoft.com/defender-xdr/advanced-hunting-identityqueryevents-table)
- [IdentityDirectoryEvents table](https://learn.microsoft.com/defender-xdr/advanced-hunting-identitydirectoryevents-table)
- [Defender for Identity role groups](https://learn.microsoft.com/defender-for-identity/role-groups)
- [Best practices before offensive security testing](https://learn.microsoft.com/defender-for-identity/security-testing-best-practices)
- [Defender for Identity in the Microsoft Defender portal](https://learn.microsoft.com/defender-for-identity/microsoft-365-security-center-mdi)
- [Set-MDIConfiguration (DefenderForIdentity PowerShell module)](https://learn.microsoft.com/powershell/module/defenderforidentity/set-mdiconfiguration)
