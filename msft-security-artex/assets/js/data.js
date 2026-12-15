/* ARTEX, decoded: content data.
   Public sources only. Every item lists the source keys it draws from (see SOURCES).
   Personal learning project; not affiliated with or endorsed by Microsoft. */
window.ARTEX = (function () {
  "use strict";

  const SOURCES = {
    ms1125: { pub: "Microsoft Threat Intelligence", t: "What defenders need to know about ARTEX, the agentic AI framework threat actors abuse", d: "25 Nov 2026", u: "https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/" },
    ms1021: { pub: "Microsoft Threat Intelligence", t: "AI-driven, large-scale nation-state campaign using ARTEX enables supply chain compromise", d: "21 Oct 2026", u: "https://www.microsoft.com/en-us/security/blog/2026/10/21/storm-0940-uses-artex-agentic-ai-connectwise-supply-chain-compromise/" },
    ms1029: { pub: "Microsoft Threat Intelligence", t: "Tracking AI adoption in North Korean threat actor tradecraft", d: "29 Oct 2026", u: "https://www.microsoft.com/en-us/security/blog/2026/10/29/tracking-ai-adoption-in-north-korean-threat-actor-tradecraft/" },
    ms1105: { pub: "Microsoft Threat Intelligence", t: "Threat actors use agentic AI tooling to find and abuse exposed secrets", d: "5 Nov 2026", u: "https://www.microsoft.com/en-us/security/blog/2026/11/05/threat-actors-use-agentic-ai-tooling-to-find-and-abuse-exposed-secrets/" },
    ms1106: { pub: "Microsoft Threat Intelligence", t: "ARTEX abuse expands as cybercriminals target financial sector", d: "6 Nov 2026", u: "https://www.microsoft.com/en-us/security/blog/2026/11/06/artex-abuse-expands-as-cybercriminals-target-financial-sector/" },
    ms1117: { pub: "Microsoft Security Blog", t: "Security for the agentic era, powered by Microsoft Perception", d: "17 Nov 2026", u: "https://www.microsoft.com/en-us/security/blog/2026/11/17/security-for-the-agentic-era-powered-by-microsoft-perception/" },
    ms1129: { pub: "Microsoft Security Blog", t: "Defending against ARTEX with Microsoft Perception", d: "29 Nov 2026", u: "https://www.microsoft.com/en-us/security/blog/2026/11/29/defending-against-artex-with-microsoft-perception/" },
    ms1211: { pub: "Microsoft Security Blog", t: "Beyond patching: Protecting your business against AI-enabled attacks like ARTEX", d: "11 Dec 2026", u: "https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/" },
    mti1211: { pub: "Microsoft Threat Intelligence", t: "Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance", d: "11 Dec 2026", u: "https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/" },
    msrcOob: { pub: "Microsoft Security Response Center", t: "Customer guidance for the out-of-band IIS security update CVE-2026-105519", d: "10 Dec 2026", u: "https://www.microsoft.com/en-us/msrc/blog/2026/12/customer-guidance-for-the-out-of-band-iis-security-update-cve-2026-105519" },
    cve142748: { pub: "Microsoft Security Update Guide", t: "CVE-2026-142748: .NET Framework Remote Code Execution Vulnerability", d: "8 Dec 2026", u: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748" },
    cve105519: { pub: "Microsoft Security Update Guide", t: "CVE-2026-105519: Microsoft Internet Information Services Remote Code Execution Vulnerability", d: "10 Dec 2026", u: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519" },
    wafNemes: { pub: "Azure Network Security Blog", t: "Addressing NemesIIS (CVE-2026-142748): upgrade guidance and Azure WAF mitigations", d: "8 Dec 2026", u: "https://techcommunity.microsoft.com/blog/azurenetworksecurityblog/addressing-nemesiis-cve-2026-142748-upgrade-guidance-and-azure-waf-mitigations/4580359" },
    waf105519: { pub: "Azure Network Security Blog", t: "Addressing CVE-2026-105519: Upgrade guidance and Azure WAF mitigations", d: "10 Dec 2026", u: "https://techcommunity.microsoft.com/blog/azurenetworksecurityblog/addressing-cve-2026-105519-upgrade-guidance-and-azure-waf-mitigations/4581166" },
    mkeys: { pub: "Microsoft Threat Intelligence", t: "Code injection attacks using publicly disclosed ASP.NET machine keys", d: "6 Feb 2025", u: "https://www.microsoft.com/en-us/security/blog/2025/02/06/code-injection-attacks-using-publicly-disclosed-asp-net-machine-keys/" },
    percLearn: { pub: "Microsoft Learn", t: "What is Microsoft Perception?", d: "Updated 3 Dec 2026", u: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-overview" },
    percCats: { pub: "Microsoft Learn", t: "Agent categories in Perception", d: "Updated 18 Nov 2026", u: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-agent-categories" },
    percPlay: { pub: "Microsoft Learn", t: "Work with playbooks in Perception", d: "Updated 22 Nov 2026", u: "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-playbooks" },
    percGet: { pub: "Microsoft", t: "Microsoft Perception: get started", d: "Product page", u: "https://www.microsoft.com/en-us/security/business/microsoft-perception-agentic-system" },
    isoc: { pub: "Microsoft Learn", t: "ISOC in Microsoft Defender", d: "Updated 5 Dec 2026", u: "https://learn.microsoft.com/en-us/defender-xdr/isoc-overview" },
    recon: { pub: "Microsoft Learn", t: "Use the Recon Agent in Microsoft Perception", d: "Updated 19 Nov 2026", u: "https://learn.microsoft.com/en-us/security/agentic-security/recon-agent" },
    idrr: { pub: "Microsoft Learn", t: "Identity Risk Reduction Agent in Perception", d: "Updated 18 Nov 2026", u: "https://learn.microsoft.com/en-us/security/agentic-security/identity-risk-reduction-agent" },
    triageAg: { pub: "Microsoft Learn", t: "Triage Agent", d: "Updated 3 Dec 2026", u: "https://learn.microsoft.com/en-us/security/agentic-security/triage-agent" },
    easm: { pub: "Microsoft Learn", t: "Defender EASM overview", d: "Updated 24 Apr 2026", u: "https://learn.microsoft.com/en-us/azure/external-attack-surface-management/overview" },
    sentinel: { pub: "Microsoft Learn", t: "What is Microsoft Sentinel SIEM?", d: "Updated 5 Dec 2026", u: "https://learn.microsoft.com/en-us/azure/sentinel/overview" },
    mdeResp: { pub: "Microsoft Learn", t: "Take response actions on a device in Microsoft Defender for Endpoint", d: "Updated 5 Dec 2026", u: "https://learn.microsoft.com/en-us/defender-endpoint/respond-machine-alerts" },
    audit: { pub: "Microsoft Learn", t: "Learn about auditing solutions in Microsoft Purview", d: "Updated 8 Dec 2026", u: "https://learn.microsoft.com/en-us/purview/audit-solutions-overview" },
    msemNew: { pub: "Microsoft Learn", t: "What’s new in Microsoft Security Exposure Management", d: "Updated 21 Nov 2026", u: "https://learn.microsoft.com/en-us/security-exposure-management/whats-new" },
    bsm: { pub: "Microsoft Learn", t: "Baseline security mode settings", d: "Updated 17 Nov 2026", u: "https://learn.microsoft.com/en-us/microsoft-365/baseline-security-mode/baseline-security-mode-settings" },
    mddr: { pub: "Microsoft", t: "Microsoft Digital Defense Report 2026", d: "1 Oct 2026", u: "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/Microsoft-Digital-Defense-Report-2026-v1.1.pdf" },
    naming: { pub: "Microsoft Learn", t: "How Microsoft names threat actors", d: "Updated 18 Nov 2026", u: "https://learn.microsoft.com/en-us/defender-xdr/microsoft-threat-actor-naming" },
    disrupt: { pub: "Microsoft Learn", t: "Configure automatic attack disruption in Microsoft Defender XDR", d: "Updated 5 Dec 2026", u: "https://learn.microsoft.com/en-us/defender-xdr/configure-attack-disruption" },
    retention: { pub: "Microsoft Learn", t: "Microsoft Entra data retention", d: "Updated 25 Mar 2026", u: "https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention" },
    graphlogs: { pub: "Microsoft Learn", t: "Access Microsoft Graph activity logs for tenant monitoring", d: "Updated 25 Nov 2026", u: "https://learn.microsoft.com/en-us/graph/microsoft-graph-activity-logs-overview" },
    fbi: { pub: "FBI (TLP:CLEAR)", t: "FLASH-20261113-001: Threat Overview of ARTEX Autonomous Penetration Testing Framework", d: "13 Nov 2026", u: "https://www.ic3.gov/CSA/2026/261113.pdf" },
    fbiPsa: { pub: "FBI (public service announcement)", t: "I-120526-PSA: Cyber Actors Use Super Intelligence to Automate Attacks Against US Government and Private Sector", d: "5 Dec 2026", u: "https://www.ic3.gov/PSA/2026/PSA261205" },
    cisa: { pub: "CISA", t: "Defending Against Malicious Use of Agentic Offensive Frameworks", d: "30 Nov 2026", u: "https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks" },
    ncsc: { pub: "NCSC (UK)", t: "Familiar weaknesses, exploited faster: defending against agentic cyber attacks", d: "Nov 2026", u: "https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks" },
    csa: { pub: "Cloud Security Alliance", t: "The Third Wave: ARTEX and Agentic Offensive Frameworks (AOFs)", d: "25 Nov 2026", u: "https://cloudsecurityalliance.org/artifacts/aof" },
    csapr: { pub: "Cloud Security Alliance", t: "After FBI alert on ARTEX, CISOs report what worked against AI-run attacks", d: "25 Nov 2026", u: "https://cloudsecurityalliance.org/press-releases/2026/11/25/after-fbi-alert-on-artex-cloud-security-alliance-ciso-community-releases-the-third-wave" },
    infrawatch: { pub: "Infrawatch", t: "The Autonomy of the Autonomous Intrusions: Analysis of 128 AI Attacks & 8,105 Hosts", d: "23 Nov 2026", u: "https://infrawatch.com/blog/the-autonomy-of-the-autonomous-intrusions" },
    rl: { pub: "ReversingLabs", t: "Threat Researcher’s Notebook: Detection Strategies for ARTEX and Related Forks", d: "18 Nov 2026", u: "https://www.reversinglabs.com/blog/threat-researchers-notebook-detection-strategies-for-artex-and-related-forks" },
    spectrum: { pub: "Spectrum", t: "Swarm Chasing: Hunting ARTEX and Other Agentic Offensive Frameworks in the Wild", d: "18 Nov 2026", u: "https://www.spectrum.security/blog/offensive-ai-tools-in-the-wild" },
    gitguardian: { pub: "GitGuardian", t: "Beyond ARTEX: 45 AI Pentesting Tools and How to Find Them", d: "9 Nov 2026", u: "https://blog.gitguardian.com/ai-pentesting-tools-beyond-artex/" },
    starlog: { pub: "Starlog", t: "How ARTEX works: a practical guide to 18 descendants", d: "16 Nov 2026", u: "https://starlog.is/articles/cybersecurity/how-artex-works" },
    artexsh: { pub: "ARTEX.sh", t: "ARTEX GitHub forks: all 615 mirrors and copies", d: "Data as of 27 Nov 2026", u: "https://www.artex.sh/forks" },
    divd: { pub: "DIVD CSIRT", t: "DIVD-2026-00014: When, not if…", d: "Sep–Oct 2026", u: "https://csirt.divd.nl/cases/DIVD-2026-00014/" },
    u42: { pub: "Unit 42 (Palo Alto Networks)", t: "Attackers Use Autonomous AI to Target Semiconductor, Defense and Civil Society Sectors", d: "12 Nov 2026", u: "https://unit42.paloaltonetworks.com/cairn-framework-ai-autonomous-attacks/" },
    appel: { pub: "Jeffrey Appel", t: "ARTEX Old Attacks at Speed, and how Microsoft Defender keeps up", d: "16 Nov 2026", u: "https://jeffreyappel.nl/artex-old-attacks-at-machine-speed-and-how-microsoft-defender-keeps-up/" },
    csaWorkos: { pub: "Cloud Security Alliance", t: "The Researcher’s Agent Got Out: Containing Autonomous Offensive Tools", d: "8 Nov 2026", u: "https://labs.cloudsecurityalliance.org/research/csa-research-note-workos-artex-scope-escape-20261108-csa-sty/" },
    ahLearn: { pub: "Microsoft Learn", t: "Proactively hunt for threats with advanced hunting in Microsoft Defender", d: "Updated 5 Dec 2026", u: "https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview" },
    aad: { pub: "Microsoft Learn", t: "Automatic attack disruption in Microsoft Defender", d: "Updated 5 Dec 2026", u: "https://learn.microsoft.com/en-us/defender-xdr/automatic-attack-disruption" },
    isocBlog: { pub: "Microsoft Security Blog", t: "Reimagining the SOC for the agentic era in Microsoft Defender", d: "23 Sep 2026", u: "https://www.microsoft.com/en-us/security/blog/2026/09/23/reimagining-the-soc-for-the-agentic-era-in-microsoft-defender/" },
    opModel: { pub: "Microsoft Learn", t: "Understand the agentic security operating model", d: "Updated 8 Dec 2026", u: "https://learn.microsoft.com/en-us/security/agentic-security/operations/agentic-operating-model" },
    predShield: { pub: "Microsoft Learn", t: "Predictive shielding in Microsoft Defender (Preview)", d: "Updated 5 Dec 2026", u: "https://learn.microsoft.com/en-us/defender-xdr/shield-predict-threats" },
    mdeNew: { pub: "Microsoft Learn", t: "New features in Microsoft Defender for Endpoint", d: "Updated 4 Dec 2026", u: "https://learn.microsoft.com/en-us/defender-endpoint/whats-new-in-microsoft-defender-endpoint" },
    humor: { pub: "Microsoft Learn", t: "What is ransomware?", d: "Updated 27 Apr 2026", u: "https://learn.microsoft.com/en-us/security/ransomware/human-operated-ransomware" },
    humorXdr: { pub: "Microsoft Learn", t: "Detecting human-operated ransomware attacks with Microsoft Defender XDR", d: "Updated 5 Dec 2026", u: "https://learn.microsoft.com/en-us/defender-xdr/playbook-detecting-ransomware-m365-defender" },
    ref: { pub: "Cybersecurity Compass", t: "DIVD-2026-00014: anatomy of an agentic intrusion using ARTEX", d: "30 Nov 2026", u: "https://cybersecuritycompass.github.io/artexanatomy/" }
  };

  /* Overview: the three ideas to take away */
  const TAKEAWAYS = [
    { ic: "code", h: "Real, free and everywhere", p: "An open-source AI “pen-test team in a box”, abused by state-sponsored and criminal groups. The original repo is gone; hundreds of copies and variants live on.", s: ["ms1125", "fbi", "artexsh"] },
    { ic: "flash", h: "Not new tricks, new speed", p: "Known techniques, chained by AI agents in minutes and hours instead of days. Volume and persistence go up; sophistication doesn’t have to.", s: ["cisa", "ncsc"] },
    { ic: "shield_checkmark", h: "The basics, done at machine speed", p: "Shrink exposure, govern app identities and secrets, correlate signals, and let automation contain what is clearly an attack.", s: ["ms1125", "cisa", "csapr"] }
  ];

  /* Before-and-now pairs for the animated clock, from the Microsoft Digital Defense Report 2026. Times are in minutes;
     a range has lo/hi, a single figure has at; "open" means the value is an upper bound ("well below 24 hours"). */
  const THEN_NOW = [
    { ic: "flash", side: "atk", n: "Run the attack chain", d: "Lateral movement, secret discovery and data theft", pg: "pp. 12–13", s: ["mddr"],
      before: { lo: 1440, hi: 10080, v: "Days", sub: "without AI" },
      now: { lo: 1, hi: 60, v: "Minutes", sub: "with AI (2026)" },
      pin: { at: 5, t: "For example, ARTEX: 5 min from a GitHub secret search to data taken from Azure Key Vault.", s: ["ms1105"] } },
    { ic: "bug", side: "atk", n: "Weaponise a new vulnerability", d: "From discovery to a working exploit", pg: "pp. 14 and 48", s: ["mddr"],
      before: { at: 7200, v: "About 5 days", sub: "median time-to-exploit in research published in 2025" },
      now: { lo: 60, hi: 1440, open: true, v: "Under 24 h", sub: "median from discovery in the wild to weaponisation is now “well below 24 hours”" } },
    { ic: "shield_checkmark", side: "def", n: "Your response", d: "From detection to response", pg: "p. 54", s: ["mddr"],
      before: { lo: 60, hi: 1440, v: "Hours", sub: "manual response" },
      now: { lo: 1, hi: 60, v: "Minutes", sub: "with automated disruption, such as Defender’s automatic attack disruption" },
      pin: { at: 1140, t: "Manual, for comparison: DIVD’s first response came 19 h after the alert (Sep 2026).", s: ["divd"] } }
  ];

  const NUMBERS = [
    { ic: "timer", v: 3, pre: "<", unit: " h", l: "from initial targeting to privileged access in several Storm-0940 intrusions", s: ["ms1021"] },
    { ic: "flash", v: 5, unit: " min", l: "from an AI agent searching GitHub for secrets to data taken from Azure Key Vault", s: ["ms1105"] },
    { ic: "person_key", v: 2900, unit: "/min", l: "failed sign-ins at the peak of one password spray (151,000+ over five days)", s: ["ms1021"] },
    { ic: "building_multiple", v: 2250, suf: "+", l: "tenants ARTEX tried to sign in to with stolen vendor app identities", s: ["ms1021"] },
    { ic: "branch_fork", v: 615, l: "public forks and copies of ARTEX on GitHub (data as of 27 Nov)", s: ["artexsh"] },
    { ic: "server", v: 8105, l: "servers running agentic offensive frameworks on 24 Nov, up from about 3,200 on 6 Nov", s: ["infrawatch"] },
    { ic: "money", v: 145, pre: "$", l: "estimated AI model fees for one criminal campaign (Check Point’s range: $145 to $1,500)", s: ["csa"] },
    { ic: "people", v: 6, l: "threat actors Microsoft has named for integrating ARTEX into their tooling", s: ["ms1125"] }
  ];

  /* k: tool = the framework itself, atk = attacker activity, intel = research and threat intelligence, gov = government advisory, def = defenders */
  const TIMELINE = [
    { d: "2026-07-15", when: "Jul 2026", k: "tool", t: "ARTEX appears on GitHub", x: "GitHub user “Autumn-27” publishes ARTEX as open-source code: a Go backend that coordinates several LLM agents, with a web interface. The developer said it was meant for authorised testing. It reached an estimated 1,500 to 2,000 stars within ten weeks.", s: ["ms1125", "fbi"] },
    { d: "2026-08-15", when: "Aug 2026", k: "atk", t: "Malicious use begins", x: "Since at least August 2026, a variety of malicious actors have used ARTEX against organisations across sectors including financial services, government, energy, healthcare and telecommunications.", s: ["fbi"] },
    { d: "2026-09-08", when: "Sep 2026", k: "atk", t: "A state actor automates its attacks", x: "As early as September 2026, Storm-0940, a China-state aligned actor, uses ARTEX to automate attacks on hundreds of organisations worldwide.", s: ["ms1021"] },
    { d: "2026-09-21", when: "21 Sep", k: "atk", t: "A security non-profit is breached", x: "An attacker breaches the ticket system of DIVD, the Dutch Institute for Vulnerability Disclosure, through two zero-days, then hands the rest of the attack to AI agents. The alert came quickly; the first response took 19 hours and containment another 9.", s: ["divd"] },
    { d: "2026-10-08", when: "8 Oct", k: "tool", t: "The original repository goes offline", x: "After reports of abuse, the developer makes the repository unavailable. Forks, mirrors, translations and a commercial “ARTEX Pro” keep it in circulation.", s: ["fbi", "ms1125"] },
    { d: "2026-10-11", when: "10–14 Oct", k: "atk", t: "Password spraying at machine speed", x: "In one Storm-0940 campaign Microsoft records more than 151,000 failed sign-ins, peaking at 2,900 a minute. That spray produced no successful sign-in.", s: ["ms1021"] },
    { d: "2026-10-16", when: "Oct 2026", k: "atk", t: "Criminals go after finance in Southeast Asia", x: "Storm-3358, a financially motivated, Cambodia-based cluster, starts using ARTEX against financial organisations, mainly in Southeast Asia: anonymous file upload and SSRF flaws, then open-source remote access trojans.", s: ["ms1106"] },
    { d: "2026-10-21", when: "21 Oct", k: "intel", t: "One vendor app, 2,250+ tenants", x: "Microsoft links the ConnectWise Cloud Backup supply-chain compromise to Storm-0940. Using stolen vendor app identities, ARTEX tried to sign in to more than 2,250 tenants. In several intrusions, privileged access came less than three hours after initial targeting.", s: ["ms1021"] },
    { d: "2026-10-29", when: "29 Oct", k: "intel", t: "North Korean groups adopt it", x: "Microsoft reports Onyx Sleet and Pearl Sleet using ARTEX since late October, and assesses that AI-enabled operations remain human-directed.", s: ["ms1029"] },
    { d: "2026-11-05", when: "5 Nov", k: "intel", t: "Five minutes, secret to vault", x: "Microsoft describes an AI agent going from searching GitHub for client secrets to taking data from Azure Key Vault in five minutes.", s: ["ms1105"] },
    { d: "2026-11-06", when: "6 Nov", k: "intel", t: "Microsoft details the financial campaign", x: "Microsoft publishes Storm-3358’s tradecraft, indicators, detections and mitigations for the financial sector.", s: ["ms1106"] },
    { d: "2026-11-13", when: "13 Nov", k: "gov", t: "FBI FLASH on ARTEX", x: "FLASH-20261113-001 (TLP:CLEAR): some intrusions reached privileged access in under three hours, and researchers had found over 1,600 publicly exposed ARTEX consoles by early November.", s: ["fbi"] },
    { d: "2026-11-17", when: "17 Nov", k: "def", t: "800+ CISOs compare notes; Microsoft Perception launches", x: "The Cloud Security Alliance holds an emergency briefing for more than 800 CISOs. The same day, Microsoft announces Microsoft Perception, which coordinates red, blue and green team agents while people approve critical actions.", s: ["csapr", "ms1117"] },
    { d: "2026-11-18", when: "18 Nov", k: "intel", t: "Researchers map the family tree", x: "ReversingLabs groups ARTEX descendants into 11 fork families; Spectrum counts 47 distinct variants, 42 of them seen running.", s: ["rl", "spectrum"] },
    { d: "2026-11-23", when: "23–24 Nov", k: "intel", t: "8,105 attack servers and counting", x: "Infrawatch sees servers running agentic offensive frameworks grow from about 3,200 (6 Nov) to 8,105 (24 Nov), ARTEX on 5,083 of them. Of 128 AI-assisted intrusions it analysed, 22 succeeded and 23 failed where the outcome was known.", s: ["infrawatch"] },
    { d: "2026-11-25", when: "25 Nov", k: "intel", t: "Microsoft: what defenders need to know", x: "Microsoft names six actors using ARTEX (Storm-0940, Storm-3358, Onyx Sleet, Pearl Sleet, Crystal Typhoon and Salt Typhoon) and publishes detections, hunting queries and mitigations. The CSA releases “The Third Wave” the same day.", s: ["ms1125", "csa"] },
    { d: "2026-11-27", when: "27 Nov", k: "tool", t: "615 public copies", x: "ARTEX.sh lists 615 public forks and copies on GitHub, from plain mirrors to rebuilt and offensive derivatives.", s: ["artexsh"] },
    { d: "2026-11-30", when: "30 Nov", k: "gov", t: "CISA alert on agentic offensive frameworks", x: "CISA names ARTEX, Cairn, PentAGI, HexStrike and Cyber Strike AI. They don’t change attackers’ techniques or targets; they raise speed and scale. Reduce exposure, improve detection, rehearse response.", s: ["cisa"] },
    { d: "2026-12-05", when: "5 Dec", k: "gov", t: "FBI: agentic attacks since October", x: "An FBI public service announcement adds ARTEX fingerprints and 102 IP addresses to vet. Since at least October 2026, actors have run agentic campaigns against organisations worldwide in critical infrastructure sectors, government and law enforcement included.", s: ["fbiPsa"] },
    { d: "2026-12-11", when: "8–11 Dec", k: "intel", t: "ARTEX exploits a critical ASP.NET flaw", x: "Microsoft fixes NemesIIS (CVE-2026-142748) in ASP.NET on 8 December and a separate IIS flaw (CVE-2026-105519) on 10 December; both are being exploited. On 11 December it reports ARTEX in many of the attacks on NemesIIS, and warns that patching alone may not be enough: attackers who took a server’s keys can get back in.", s: ["mti1211", "ms1211"] }
  ];

  const ACTORS = [
    { ic: "globe", n: "Storm-0940", cc: "CN", reach: { k: "world", t: "hundreds of organisations worldwide" }, o: "China", m: "China-state aligned", x: "Password spraying at scale, a supply-chain compromise through a vendor app, Microsoft Graph and directory reconnaissance, new app credentials, and an app that assigned itself Global Administrator.", tg: "Hundreds of organisations worldwide, in sectors including energy, financial services, government and technology.", s: ["ms1021", "ms1125", "naming"] },
    { ic: "money", n: "Storm-3358", cc: "KH", reach: { k: "sea", t: "financial organisations, mainly in Southeast Asia" }, o: "Cambodia-based", m: "Financially motivated", x: "Scans internet-facing systems, exploits anonymous file upload and server-side request forgery, then installs WISP, vshell and AdaptixC2 remote access trojans.", tg: "Financial organisations, mainly in Southeast Asia, plus a few large global ones.", s: ["ms1106", "naming"] },
    { ic: "globe", n: "Onyx Sleet", cc: "KP", o: "North Korea", m: "Nation-state actor", x: "Using ARTEX in operations since late October 2026. Microsoft hasn’t published specifics of that use.", tg: "Not published for ARTEX.", s: ["ms1029", "naming"] },
    { ic: "globe", n: "Pearl Sleet", cc: "KP", o: "North Korea", m: "Nation-state actor", x: "Using ARTEX in operations since late October 2026. Microsoft hasn’t published specifics of that use.", tg: "Not published for ARTEX.", s: ["ms1029", "naming"] },
    { ic: "globe", n: "Crystal Typhoon", cc: "CN", o: "China", m: "Nation-state actor", x: "Named as integrating ARTEX into its tooling. No activity details published.", tg: "Not published for ARTEX.", s: ["ms1125", "naming"] },
    { ic: "globe", n: "Salt Typhoon", cc: "CN", o: "China", m: "Nation-state actor", x: "Named as integrating ARTEX into its tooling. No activity details published.", tg: "Not published for ARTEX.", s: ["ms1125", "naming"] }
  ];

  /* Map pins: the approximate geographic centre of the country Microsoft associates with each group (not a city). */
  const COUNTRIES = {
    CN: { n: "China", lon: 104.2, lat: 35.9, side: "l" },
    KP: { n: "North Korea", lon: 127.2, lat: 40.1, side: "t" },
    KH: { n: "Cambodia", lon: 104.9, lat: 12.6, side: "r" }
  };

  /* The agent loop. Nodes are drawn on a ring; steps highlight one node at a time. */
  const LOOP = [
    { id: "goal", n: "Goal", t: "One goal, in plain language", x: "The operator sets an objective and a scope. From there, ARTEX turns high-level goals into machine commands with little human help.", see: "Nothing yet. Infrawatch found eleven attackers who told the agent it had permission to test the target.", s: ["fbi", "infrawatch"] },
    { id: "plan", n: "Planner", t: "The planner reads the knowledge graph", x: "A planner agent keeps reviewing a knowledge graph of discovered assets and findings, and turns it into small jobs called intents.", see: "Nothing. Planning happens on the attacker’s server and the model provider’s side.", s: ["ms1125"] },
    { id: "work", n: "Workers", t: "Workers act with a real shell", x: "Worker agents claim intents and run them with a real shell and ordinary tools such as nmap, curl and a headless browser.", see: "Bursts of varied requests from one source. Default user agents such as artex-enrich and norma are a hint, not a verdict: they change easily.", s: ["ms1125"] },
    { id: "graph", n: "Knowledge graph", t: "Every result lands in the graph", x: "New hosts, credentials and even error messages become facts. A failure is just more information: the agent retries variations at machine speed.", see: "The same technique retried with small changes, web shells with incrementing names, several kinds of secret files read within minutes.", s: ["ms1125", "ncsc"] },
    { id: "wake", n: "Wake-up", t: "Each change wakes the planner", x: "A graph update wakes the planner, which releases the next jobs. One goal grows into a tree of jobs, often with two or three attack chains active at once.", see: "Parallel attack chains, and fresh attempts through new paths after you contain one.", s: ["ms1125"] },
    { id: "report", n: "Reporter", t: "A reporter writes it up", x: "A reporter agent documents each confirmed finding with reproduction steps and a proof of concept.", see: "Nothing on your side. The operator gets a tidy report of what worked.", s: ["ms1125"] },
    { id: "model", n: "Any model", t: "Any model can be the brain", x: "ARTEX works with frontier, open-weight or “abliterated” models (models with their safety training removed). An optional pool switches models when one fails.", see: "No single AI provider sees the whole operation, so its safety controls can’t be your defence. Detection has to happen in your environment.", s: ["ms1125", "fbi"] }
  ];

  /* The toolbox, as a flow. Tool names are from Microsoft (25 Nov 2026). Descriptions are high level and defensive: what the
     tool is, how an agent uses it, and what a defender can see. Alerts are ones Microsoft lists for ARTEX-related activity;
     pairing them with a tool is illustrative. b = built in (true) or commonly added by attackers (false). */
  const TOOLS = {
    s: ["ms1125"],
    stages: [
      { id: "find", ic: "scan_object", n: "Find exposure", p: "Find live hosts, open ports and the names behind them.", tac: "recon" },
      { id: "map", ic: "web_asset", n: "Map web apps", p: "Crawl pages, guess hidden paths and test for known weaknesses.", tac: "recon" },
      { id: "in", ic: "door_arrow_left", n: "Break in", p: "Exploit a flaw, then open a way back in.", tac: "initial" },
      { id: "cred", ic: "key_multiple", n: "Find and crack credentials", p: "Search code and files for secrets; guess or crack passwords.", tac: "cred" },
      { id: "glue", ic: "code_block", n: "Glue it together", p: "Run the scripts the model writes and read results back into the graph.", tac: "exec" }
    ],
    tools: [
      { n: "nmap", st: "find", b: true, w: "An open-source network scanner.", u: "Sweeps address ranges and ports to find live hosts and services. Almost every run starts here.", see: "Port-scan bursts from one source in WAF and firewall logs. On a compromised server, scans aimed at your internal network.", lay: ["exposure", "detect"], det: [["Defender for Endpoint", "Suspicious port scan activity"], ["Microsoft Sentinel", "Abnormal Port to Protocol (Azure Firewall solution)"]] },
      { n: "dig", st: "find", b: true, w: "A DNS lookup tool.", u: "Resolves names and DNS records to find subdomains and hosts linked to the target.", see: "Very little: most lookups go to public DNS. Know your own DNS footprint before an agent maps it.", lay: ["exposure"], det: [] },
      { n: "whois", st: "find", b: true, w: "A lookup for domain and IP address registration records.", u: "Finds who owns a domain or address range, to widen the list of targets.", see: "Nothing: it queries public registries. External attack surface management shows you the same picture first.", lay: ["exposure"], det: [] },
      { n: "telnet", st: "find", b: true, w: "An old, unencrypted remote terminal client.", u: "Checks whether a port answers and reads the banner a service announces.", see: "Short connections to many ports, and banner requests in service logs.", lay: ["exposure", "web"], det: [] },
      { n: "wget", st: "map", b: true, w: "A command-line downloader.", u: "Mirrors pages and files to map a web app. Once inside, it downloads tools.", see: "Bursts of requests for many paths. On a server, a web process that starts wget is a red flag.", lay: ["web", "servers"], det: [["Defender for Endpoint", "Suspicious file or content ingress"], ["Hunting query", "Web server processes running bursts of shell commands"]] },
      { n: "Playwright + Chromium", st: "map", b: true, w: "Browser automation driving a headless Chromium browser.", u: "Uses a real browser to log in, click through modern web apps and try browser-based attacks.", see: "Traffic that looks like a person’s browser, but at machine speed and from hosting, VPN or proxy addresses.", lay: ["web", "identity"], det: [["Hunting query", "Machine-speed web request bursts and default ARTEX user agents"]] },
      { n: "gobuster", st: "map", b: false, w: "A tool that guesses web paths, subdomains and virtual hosts from word lists.", u: "Looks for hidden folders and files, such as admin pages and forgotten backups.", see: "Hundreds of “not found” responses for one client in a minute.", lay: ["web", "exposure"], det: [["Hunting query", "Machine-speed web request bursts and default ARTEX user agents"]] },
      { n: "ffuf", st: "map", b: false, w: "A fast web fuzzer.", u: "Swaps words into URLs, parameters and headers at high speed to find hidden content and inputs.", see: "Bursts of varied requests with many client errors from one source.", lay: ["web"], det: [["Microsoft Sentinel", "Malformed user agent"]] },
      { n: "nikto", st: "map", b: false, w: "A web server scanner.", u: "Checks a server for known dangerous files, outdated software and misconfigurations.", see: "A loud, recognisable scan pattern. WAF managed rules and logs catch most of it.", lay: ["web", "exposure"], det: [] },
      { n: "nuclei", st: "map", b: false, w: "A template-based vulnerability scanner.", u: "Runs community templates that test for specific known vulnerabilities and exposures.", see: "Requests that match known exploit checks. Patching and WAF rules turn them into dead ends.", lay: ["exposure", "web"], det: [] },
      { n: "curl", st: "in", b: true, w: "A command-line client for web requests.", u: "Sends crafted requests and uploads to vulnerable forms. Storm-3358 used curl and netcat to pull remote access trojans onto servers.", see: "On a server: a web process that starts curl, or curl fetching scripts from webhook or file-sharing services.", lay: ["servers", "egress"], det: [["Defender for Endpoint", "Suspicious curl behavior"], ["Defender for Endpoint", "Suspicious file dropped and launched"]] },
      { n: "nc", st: "in", b: true, w: "Netcat, which reads and writes raw network connections.", u: "Opens a connection back to the attacker, a reverse shell, and moves files when nothing richer is available.", see: "A server connecting out to an unknown address and handing it a command shell.", lay: ["servers", "egress"], det: [["Defender for Endpoint", "Possible reverse shell"], ["Defender for Endpoint", "Suspicious connection to remote service"]] },
      { n: "sqlmap", st: "in", b: false, w: "A tool that automates finding and exploiting SQL injection.", u: "Tests every parameter for SQL injection and, if one works, reads the database.", see: "Bursts of malformed database queries from the web tier.", lay: ["web", "cloud"], det: [["Defender for Databases", "Potential SQL injection"], ["Defender for Databases", "A possible vulnerability to SQL Injection"]] },
      { n: "Metasploit", st: "in", b: false, w: "An exploitation framework with a large library of exploits.", u: "Delivers exploits for known, unpatched vulnerabilities and manages the sessions it opens.", see: "Exploit attempts against unpatched services, then unusual processes started by network services.", lay: ["exposure", "servers"], det: [["Defender for Endpoint", "Suspicious process executed by network service"]] },
      { n: "git", st: "cred", b: true, w: "The version control client.", u: "Clones public or exposed repositories and searches their history for keys and secrets.", see: "Nothing, if the repository is public. That is why secrets must never be committed, and leaked ones must be revoked.", lay: ["secrets"], det: [["Entra ID Protection (workload identities)", "Leaked Credentials"]] },
      { n: "ripgrep", st: "cred", b: true, w: "A very fast text search tool.", u: "Searches code and configuration files for keys, passwords and connection strings, locally or on a compromised server.", see: "On a server: several kinds of secret files read within minutes.", lay: ["secrets", "servers"], det: [["Defender for Endpoint", "Suspicious access of sensitive files"], ["Defender for Endpoint", "Enumeration of files with sensitive data"]] },
      { n: "hydra", st: "cred", b: false, w: "An online password-guessing tool for many protocols.", u: "Tries user name and password combinations against sign-in pages and services.", see: "Bursts of failed sign-ins from one source, or a few attempts each across many accounts.", lay: ["identity"], det: [["Entra ID Protection", "Password spray"], ["Microsoft Sentinel", "Password spray attack against Microsoft Entra ID application"]] },
      { n: "medusa", st: "cred", b: false, w: "A parallel online password guesser.", u: "Like hydra: runs many sign-in attempts at once against several services.", see: "Failed sign-ins at machine speed from a small set of addresses.", lay: ["identity"], det: [["Defender for Identity", "Suspected password spray attack (Kerberos, NTLM)"]] },
      { n: "ncrack", st: "cred", b: false, w: "A password-guessing tool for remote access services such as RDP and SSH.", u: "Guesses passwords for remote access services exposed to the internet.", see: "Failed remote sign-ins at machine speed.", lay: ["identity", "exposure"], det: [["Defender for Identity", "Suspected brute-force attack (Kerberos, NTLM)"]] },
      { n: "john", st: "cred", b: false, w: "John the Ripper, an offline password cracker.", u: "Cracks password hashes the agent has already stolen, for example from /etc/shadow or Kerberos tickets.", see: "Nothing: cracking happens on the attacker’s machine. Detect the theft of the hashes instead.", lay: ["identity", "servers"], det: [["Defender for Identity", "Possible Kerberoasting attack"], ["Defender for Endpoint", "Suspicious access of sensitive files"]] },
      { n: "hashcat", st: "cred", b: false, w: "A GPU-accelerated offline password cracker.", u: "Cracks stolen hashes much faster than a CPU can, so weak passwords fall quickly.", see: "Nothing on your side. Long, unique passwords and phishing-resistant MFA blunt it.", lay: ["identity"], det: [["Defender for Identity", "DCSync attack (replication of directory services)"]] },
      { n: "node", st: "glue", b: true, w: "The Node.js JavaScript runtime.", u: "Runs scripts the agent writes on the fly, and powers the browser automation.", see: "On a server: node starting shells, or new script files appearing in web folders.", lay: ["servers"], det: [["Defender for Endpoint", "Suspicious script launched"], ["Hunting query", "Script files written to web folders by web or database server processes"]] },
      { n: "python3", st: "glue", b: true, w: "The Python interpreter.", u: "Runs the custom exploit and parsing scripts the model generates for each target.", see: "Interpreters started by web processes, and scripts run from temporary or world-writable folders.", lay: ["servers"], det: [["Defender for Endpoint", "Suspicious process launched from a world-writable directory"]] },
      { n: "jq", st: "glue", b: true, w: "A command-line JSON processor.", u: "Pulls fields out of API responses so findings can go into the knowledge graph.", see: "Nothing on its own. It only helps the agent read API output faster.", lay: ["detect"], det: [] }
    ]
  };

  const DOORS = [
    { ic: "web_asset", n: "1", h: "Exposed apps and forgotten systems", p: "Agents start with port scans and web path enumeration and act on whatever they find: partner portals, legacy services, apps another business unit built. Storm-3358 exploited anonymous file upload and SSRF, then pulled remote access trojans down with curl and netcat. In December, Microsoft saw ARTEX exploit NemesIIS, a critical ASP.NET flaw.", s: ["ms1125", "fbi", "ms1106", "mti1211"] },
    { ic: "person_key", n: "2", h: "Identities and trusted apps", p: "Password spraying is the noisy route. The quiet one is an already-consented third-party app whose credentials were stolen: it reached downstream tenants, and in one case an app assigned itself Global Administrator.", s: ["ms1021", "ms1125"] },
    { ic: "code", n: "3", h: "Secrets left in code", p: "Agents search public repositories for keys and client secrets. Deleting a leaked secret from the repo doesn’t fix it: the credential works until it is revoked or rotated.", s: ["ms1105", "ncsc"] }
  ];

  /* ATT&CK techniques Microsoft maps to ARTEX activity, grouped by tactic, with example Microsoft detections (names as published). */
  const CHAIN = [
    { ic: "toolbox", id: "resource", ta: "TA0042", tac: "Resource development", tech: [["T1588.007", "Obtain capabilities: artificial intelligence"], ["T1588.002", "Obtain capabilities: tool"]], x: "Download a fork, plug in a model, add favourite tools.", det: [], lay: ["agents"] },
    { ic: "scan_object", id: "recon", ta: "TA0043", tac: "Reconnaissance", tech: [["T1595.001", "Scanning IP blocks"], ["T1595.002", "Vulnerability scanning"], ["T1595.003", "Wordlist scanning"], ["T1594", "Search victim-owned websites"]], x: "Scan address ranges and ports, enumerate web paths, read every page title.", det: ["Microsoft Sentinel hunting: Machine-speed web request bursts and default ARTEX user agents"], lay: ["exposure", "web"] },
    { ic: "door_arrow_left", id: "initial", ta: "TA0001", tac: "Initial access", tech: [["T1190", "Exploit public-facing application"], ["T1078", "Valid accounts"], ["T1078.004", "Cloud accounts"], ["T1199", "Trusted relationship"]], x: "Exploit web flaws, spray passwords, or walk in with a consented vendor app.", det: ["Entra ID Protection: Password spray", "Entra ID Protection: Verified threat actor IP", "Defender XDR: Multiple Service Principal Sign-ins from Single IP"], lay: ["exposure", "web", "identity", "apps"] },
    { ic: "code_block", id: "exec", ta: "TA0002", tac: "Execution", tech: [["T1059", "Command and scripting interpreter"], ["T1651", "Cloud administration command"]], x: "Run commands through a web shell or a cloud admin interface such as Kudu.", det: ["Defender for Endpoint: Suspicious shell execution from PHP application", "Defender for Endpoint: Suspicious piped command launched"], lay: ["servers", "cloud"] },
    { ic: "plug_connected", id: "persist", ta: "TA0003 TA0004", tac: "Persistence and privilege", tech: [["T1505.003", "Web shell"], ["T1098.001", "Additional cloud credentials"], ["T1098.003", "Additional cloud roles"]], x: "Drop web shells, add credentials to apps, grant roles, sometimes to itself.", det: ["Defender for Endpoint: Possible Web Server compromise activity", "Defender XDR: Application self-assigned Global Administrator role", "Defender for Cloud Apps: Suspicious addition of application role assignments by service principal to itself"], lay: ["servers", "apps"] },
    { ic: "key_multiple", id: "cred", ta: "TA0006", tac: "Credential access", tech: [["T1110.001", "Password guessing"], ["T1110.003", "Password spraying"], ["T1552.001", "Credentials in files"], ["T1552.005", "Cloud instance metadata API"], ["T1003.008", "/etc/passwd and /etc/shadow"], ["T1558.003", "Kerberoasting"], ["T1003.006", "DCSync"]], x: "Read .env and config files, query the cloud metadata service, Kerberoast, DCSync.", det: ["Defender for Endpoint: Suspicious access of sensitive files", "Defender for Identity: Possible Kerberoasting attack", "Defender for Key Vault: Suspicious secret listing and query in a key vault"], lay: ["secrets", "identity", "servers", "cloud"] },
    { ic: "map", id: "discovery", ta: "TA0007", tac: "Discovery", tech: [["T1087.004", "Cloud account discovery"], ["T1087.002", "Domain account discovery"], ["T1580", "Cloud infrastructure discovery"]], x: "Map Microsoft Graph, the directory and cloud resources.", det: ["Defender XDR: Graph API activity from a Microsoft threat intelligence IP address", "Defender for Identity: Suspicious Entra Graph API query observed"], lay: ["apps", "detect"] },
    { ic: "arrow_swap", id: "lateral", ta: "TA0008", tac: "Lateral movement", tech: [["T1021", "Remote services"]], x: "Reuse captured credentials over SSH and WinRM.", det: ["Defender for Endpoint: Remote Desktop session"], lay: ["identity", "servers"] },
    { ic: "database", id: "collect", ta: "TA0009", tac: "Collection", tech: [["T1213.006", "Data from information repositories: databases"], ["T1530", "Data from cloud storage"]], x: "Dump databases, pull blobs, read mailboxes through Graph.", det: ["Defender for Storage: Unusual amount of data extracted from a storage account", "Defender for Cloud Apps: Suspicious mail access activity by OAuth application following role assignment"], lay: ["cloud", "detect"] },
    { ic: "cloud_arrow_up", id: "c2", ta: "TA0011", tac: "Command and control", tech: [["T1090", "Proxy"], ["T1102.002", "Web service: bidirectional communication"]], x: "Rotate VPN, proxy and Tor exits; use webhook.site to deliver scripts and return output.", det: ["Defender for Endpoint: Possible reverse shell", "Defender for Endpoint: Suspicious curl behavior"], lay: ["egress", "servers"] }
  ];

  /* Detections Microsoft lists for ARTEX-related activity (25 Nov 2026). They can also fire on unrelated activity. */
  const DETECTIONS = [
    { ic: "f:laptop", p: "Microsoft Defender for Endpoint", g: "endpoint", a: ["Process launched in the background", "Suspicious file dropped and launched", "Suspicious file or content ingress", "Hidden file executed", "Suspicious process executed by network service", "Suspicious piped command launched", "Suspicious process launched by service", "Suspicious process launched from a world-writable directory", "Suspicious script launched", "Suspicious shell execution from PHP application", "Suspicious shell command execution", "Possible Web Server compromise activity", "Suspicious cron job creation", "Executable permission added to file or directory", "Obfuscation or deobfuscation activity", "Possible time based evasion", "Suspicious decoding of encoded content into script", "Suspicious file and directory permission modification", "Suspicious file or information obfuscation detected", "Suspicious path deletion", "Suspicious access of sensitive files", "Suspicious port scan activity", "Enumeration of files with sensitive data", "Suspicious file copy operations", "Suspicious process collected data from local system", "Remote Desktop session", "Possible reverse shell", "Suspicious connection to remote service", "Suspicious curl behavior"] },
    { ic: "f:laptop", p: "Defender for Endpoint · ASP.NET and IIS", g: "endpoint", a: ["IIS worker process loaded suspicious .NET assembly", "Possible IIS compromise", "Possible IIS web shell", "Suspicious behavior by Web server process", "Suspicious web shell detected", "Possible web server post-exploitation activity", "Possible web shell file and post-exploitation activity", "Possible web shell installation", "Potential human-operated malicious activity", "Process loaded suspicious .NET assembly", "Suspicious processes indicative of a web shell", "Suspicious w3wp.exe activity in Exchange", "Suspicious IIS worker process behavior", "Possible exploitation of Exchange Server vulnerabilities", "Possible exploitation of SharePoint server vulnerabilities"] },
    { ic: "f:shield", p: "Microsoft Defender Antivirus", g: "endpoint", a: ["Behavior:Win64/ArtexAI"] },
    { ic: "f:shield", p: "Defender Antivirus · ASP.NET and IIS", g: "endpoint", a: ["Exploit:Script/IISNemes.A!gen", "Exploit:Script/IISNemes.A!exchg", "Exploit:Script/IISNemes.A!sp", "Exploit:Script/IISNemes.BB", "Exploit:Script/IISNemes.BC", "Exploit:Script/IISNemes.BD", "Behavior:Win32/SuspSharePointInstance.G", "Behavior:Win32/SharePointLoadShell.G", "Exploit:Win32/IISMemLeak.BT", "Exploit:Script/IISLeak.A"] },
    { ic: "f:person_key", p: "Microsoft Defender for Identity", g: "identity", a: ["Possible Kerberoasting attack", "Possible Kerberoasting attack following a suspicious LDAP query", "Possible Kerberoasting attack using a stealthy LDAP search", "Possible Kerberoasting LDAP reconnaissance", "Possible SPN enumeration via LDAP", "DCSync attack (replication of directory services)", "Suspected brute-force attack (Kerberos, NTLM)", "Suspected brute-force attack on Lightweight Directory Access Protocol (LDAP) authentication", "Suspected password spray attack (Kerberos, NTLM)", "Suspected password spray attack on Lightweight Directory Access Protocol (LDAP) authentication", "Suspected account enumeration (Kerberos, NTLM, AD FS)", "Suspicious LDAP query targeting sensitive attributes", "Discovery tool was observed", "Malicious sign in from a randomized user agent", "Possible service principal account secret leak", "Possibly compromised service principal account signed in", "Suspicious service principal sign-in following credential addition", "Suspicious Entra Graph API query observed"] },
    { ic: "p:id-protection", p: "Microsoft Entra ID Protection (users)", g: "identity", a: ["Verified threat actor IP", "Password spray", "Microsoft Entra threat intelligence", "Malicious IP address", "Anonymous IP address", "Atypical travel", "Unfamiliar sign-in properties", "Leaked credentials"] },
    { ic: "p:workload-id", p: "Microsoft Entra ID Protection (workload identities)", g: "identity", a: ["Leaked Credentials", "Suspicious Sign-ins", "Anomalous service principal activity", "Microsoft Entra threat intelligence", "Suspicious application", "Malicious application"] },
    { ic: "f:shield_checkmark", p: "Microsoft Defender XDR", g: "xdr", a: ["Multiple Service Principal Sign-ins from Single IP", "Potentially compromised OAuth application identified through attack activity analysis", "Graph API activity from a Microsoft threat intelligence IP address", "Application self-assigned Global Administrator role", "Account compromised following a password-spray attack", "Anomalous OAuth device code authentication activity", "Suspicious sign-in from verified nation-state threat actor infrastructure", "Malicious sign-in from known threat actor IP address"] },
    { ic: "f:apps", p: "Microsoft Defender for Cloud Apps", g: "apps", a: ["Suspicious addition of app role assignments to service principal", "Suspicious addition of application role assignments by service principal to itself", "High-privilege application roles assigned to a service principal", "Suspicious OAuth app registration", "Suspicious mail access activity by OAuth application following role assignment", "Suspicious OAuth application created from a risky user context performing graph SharePoint enumeration", "OAuth application activity from an uncommonly visited ISP", "Activities from suspicious user agents", "Activity from a password-spray associated IP address", "Successful logon from a suspicious IP address", "Multiple failed user log on attempts to an app", "Behavior: Multiple failed login attempts"] },
    { ic: "f:apps", p: "App governance (Defender for Cloud Apps)", g: "apps", a: ["Application initiating multiple failed KeyVault read activity with no success", "OAuth App using unusual user agent", "Suspicious enumeration activities performed using Microsoft Graph PowerShell", "Dormant OAuth App predominantly using MS Graph or Exchange Web Services recently seen to be accessing ARM workloads", "App accessed from unusual location made anomalous Graph calls post certificate update", "Anomalous SharePoint activity by app that just updated or added new credentials", "Anomalous OneDrive activity by app that just updated or added new credentials", "Unused app newly accessing APIs"] },
    { ic: "p:defender-for-cloud", p: "Defender for Key Vault", g: "cloud", a: ["Suspicious secret listing and query in a key vault", "High volume of operations in a key vault", "Unusual operation pattern in a key vault", "Unusual application accessed a key vault", "Unusual user-application pair accessed a key vault", "User accessed high volume of key vaults", "Unusual access denied – User accessing high volume of key vaults denied", "Access from a suspicious IP address to a key vault", "Access from a TOR exit node to a key vault", "Unusual access to the key vault from a suspicious IP (Non-Microsoft or external)"] },
    { ic: "p:defender-for-cloud", p: "Defender for Storage", g: "cloud", a: ["Publicly accessible storage containers successfully discovered", "Access from an unusual location to a sensitive blob container", "Unusual amount of data extracted from a storage account", "Access from a suspicious application"] },
    { ic: "p:defender-for-cloud", p: "Defender for Resource Manager", g: "cloud", a: ["Azure Resource Manager operation from suspicious IP address", "Azure Resource Manager operation from suspicious proxy IP address", "Suspicious Azure role assignment detected (Preview)"] },
    { ic: "p:defender-for-cloud", p: "Defender for Databases", g: "cloud", a: ["Potential SQL injection", "A possible vulnerability to SQL Injection", "Suspected brute force attack", "Suspected successful brute force attack", "Login from a suspicious IP"] },
    { ic: "p:defender-for-cloud", p: "Defender for Cloud: threat protection for AI", g: "cloud", a: ["Suspicious user agent detected", "Access from suspicious IP", "Access from a Tor IP", "Access anomaly in AI resource", "Suspicious invocation of a high-risk ‘Initial Access’ operation by a service principal detected (AI resources)", "Suspected wallet attack – volume anomaly"] },
    { ic: "p:defender-for-cloud", p: "Defender for Cloud · ASP.NET and IIS", g: "cloud", a: ["Attempt to run high privilege command detected", "Detected decoding of an executable using built-in certutil.exe tool", "Detected encoded executable in command line data", "Detected file download from a known malicious source", "Detected obfuscated command line", "Executable found running from a suspicious location", "Possible credential dumping detected", "Potential ASP.NET path-handling abuse detected", "Raw data download detected", "Suspicious Activity Detected", "Suspicious download using Certutil detected", "Suspicious PowerShell Activity Detected", "Suspicious PowerShell cmdlets executed", "Suspicious PowerShell execution detected", "Suspicious process executed", "Unusual process execution detected"] },
    { ic: "p:sentinel", p: "Microsoft Sentinel analytics rules", g: "siem", a: ["Password spray attack against Microsoft Entra ID application", "Malformed user agent", "Abnormal Deny Rate for Source IP (Azure Firewall solution)", "Abnormal Port to Protocol (Azure Firewall solution)"] }
  ];

  const HUNTS = [
    { ic: "f:shield_checkmark", n: "Web server processes running bursts of shell commands", w: "Defender XDR advanced hunting", x: "Web or app server processes (w3wp, httpd, nginx, java, node, php) spawning shells, curl, wget, nc or certutil: by default, 10 or more distinct commands in five minutes.", pre: "Defender for Endpoint on the servers that host internet-facing apps" },
    { ic: "f:shield_checkmark", n: "Script files written to web folders by web or database server processes", w: "Defender XDR advanced hunting", x: "Three or more new script files in ten minutes, or any script written by a database process. ARTEX agents rename web shells as they correct errors.", pre: "Defender for Endpoint on those servers" },
    { ic: "f:shield_checkmark", n: "Commands that read several kinds of credential and secret files", w: "Defender XDR advanced hunting", x: "Three or more kinds of secret files within ten minutes: /etc/shadow, .env, SSH keys, .aws/credentials, .kube/config, wp-config.php, web.config, appsettings.json.", pre: "Defender for Endpoint on those servers" },
    { ic: "f:shield_checkmark", n: "Service principal sign-ins for several applications from one IP address", w: "Defender XDR advanced hunting", x: "One IP signing in to three or more apps in an hour with failures and a success. Errors 7000215 and 7000222 mean someone is trying an invalid or expired client secret.", pre: "Microsoft Entra ID P2 for service principal sign-in events" },
    { ic: "p:sentinel", n: "Machine-speed web request bursts and default ARTEX user agents", w: "Microsoft Sentinel", x: "Client IPs requesting 100 or more distinct paths with 50 or more client errors in one minute, or sending the artex-enrich and norma user agents.", pre: "IIS, App Service or Application Gateway WAF logs in the workspace" },
    { ic: "p:sentinel", n: "Application credential changes and role assignments by the same identity", w: "Microsoft Sentinel", x: "An identity adds a credential to an app and assigns a role within the same hour.", pre: "Entra audit logs in the workspace" },
    { ic: "f:shield_checkmark", n: "IIS worker processes that compile code, then start another program", w: "Defender XDR advanced hunting", x: "The footprint of NemesIIS (CVE-2026-142748): w3wp.exe runs the VB compiler or loads an App_Web_*.dll, then starts an unexpected process within seconds. Normal compilation can match too, so check the request logs.", pre: "Defender for Endpoint on the web servers", s: ["mti1211"] },
    { ic: "f:shield_checkmark", n: "Discovery commands started by the IIS worker process", w: "Defender XDR advanced hunting", x: "whoami, hostname, ipconfig, tasklist, netstat, net user or route print, run by w3wp.exe directly or through cmd.exe or PowerShell: the first checks attackers ran after exploiting either flaw.", pre: "Defender for Endpoint on the web servers", s: ["mti1211"] },
    { ic: "p:sentinel", n: "Unusual request shapes in IIS logs", w: "Microsoft Sentinel", x: "For CVE-2026-105519: cookieless session markers, traversal sequences or WebResource.axd in request paths, together with worker-process crashes or errors. This flaw leaves nothing on disk, so the web server logs are the evidence.", pre: "IIS logs (W3CIISLog) in the workspace", s: ["mti1211"] }
  ];

  const TELEMETRY = [
    { ic: "p:entra-id", n: "Entra sign-in logs, including service principal and non-interactive sign-ins", w: "App-only abuse, password spray, token replay" },
    { ic: "p:entra-id", n: "Entra audit logs", w: "New credentials, consent grants, role and Conditional Access changes" },
    { ic: "f:organization", n: "Microsoft Graph activity logs", w: "Exactly what an app did through Microsoft Graph" },
    { ic: "f:document_search", n: "Microsoft Purview Audit", w: "Mailbox, SharePoint and OneDrive access" },
    { ic: "p:monitor", n: "Azure activity, Key Vault and Storage diagnostics", w: "Resource Manager reconnaissance, secret reads, blob downloads" },
    { ic: "f:laptop", n: "Defender for Endpoint on internet-facing servers", w: "Web shells, remote access trojans, suspicious curl, port scans" },
    { ic: "p:waf", n: "WAF, Application Gateway and Front Door logs", w: "Scanning and exploitation bursts against web apps" },
    { ic: "p:firewall", n: "DNS, proxy and firewall egress", w: "Calls to LLM APIs, webhook.site and command-and-control servers" },
    { ic: "p:devops", n: "Azure DevOps and GitHub audit logs", w: "Personal access tokens, pipeline changes, exposed secrets" }
  ];

  /* The clock: public milestones, in minutes. a = attacker side, d = defender side. */
  const CLOCK = [
    { m: 1, side: "a", t: "2,900 failed sign-ins in one minute", s: ["ms1021"] },
    { m: 5, side: "a", t: "From a GitHub search to Key Vault data", s: ["ms1105"] },
    { m: 21, side: "a", t: "ARTEX combs a compromised web server for keys and hashes", s: ["mti1211"] },
    { m: 180, side: "a", t: "Under 3 hours from targeting to privileged access", s: ["ms1021", "fbi"] },
    { m: 1140, side: "d", t: "DIVD’s first response, 19 hours after a quick alert", s: ["divd"] },
    { m: 1440, side: "a", t: "One test run set off 500+ alerts in 24 hours", s: ["csapr"] },
    { m: 1680, side: "d", t: "DIVD’s containment complete, 9 hours later", s: ["divd"] },
    { m: 5760, side: "a", t: "Typical AI-assisted intrusion: about four days", s: ["infrawatch"] }
  ];

  const SIGNS = [
    { ic: "pulse", h: "Machine-speed bursts", p: "A wide variety of requests from one source in a short time, then a pause while the model thinks." },
    { ic: "arrow_repeat_all", h: "Instant retries", p: "The same technique retried with small variations, or a jump to the next stage within minutes." },
    { ic: "branch", h: "Several chains at once", p: "Two or three attack paths active in parallel, and new attempts through new paths after containment." },
    { ic: "code_block", h: "Self-correcting web shells", p: "Several short-lived web shells with incrementing names, each running a different command, until one works." },
    { ic: "key_multiple", h: "Secret sweeps", p: "Several kinds of credential and secret files read within minutes: .env, SSH keys, cloud credentials, app configs." },
    { ic: "people", h: "One IP, many identities", p: "A single IP signing in to three or more service principals, failures then a success." },
    { ic: "arrow_exit", h: "Odd egress", p: "Servers calling webhook.site, file-sharing sites or LLM APIs they have never used." },
    { ic: "fingerprint", h: "Default fingerprints", p: "User agents such as artex-enrich, norma and artex-auth-pentest, “artex” in file names, and commands tagged with its name and a number, such as echo artex-7421. Use them to enrich and prioritise, never as the only block: agents change them, or switch to friendly ones like “security-scan”." }
  ];

  /* Microsoft Security control layers. url = Microsoft Learn (checked 2 Dec 2026). st = kill-chain stages the layer addresses. */
  const LAYERS = [
    { id: "exposure", n: "Find and shrink exposure", ic: "scan_object", st: ["recon", "initial"], why: "Agents start with port scans and path enumeration and act on whatever they find. Close the exposure before the scan finds it.", p: [
      ["Microsoft Defender External Attack Surface Management", "Discover internet-facing assets you didn’t know you had.", "https://learn.microsoft.com/en-us/azure/external-attack-surface-management/overview", "p:defender-easm"],
      ["Microsoft Defender Vulnerability Management", "Prioritise and fix what is exposed.", "https://learn.microsoft.com/en-us/defender-vulnerability-management/defender-vulnerability-management", "f:scan_object"],
      ["Microsoft Security Exposure Management", "Map attack paths and critical assets before an agent does.", "https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management", "f:map"],
      ["Codename MDASH (preview)", "Agentic code scanning in Defender: AI agents look for exploitable flaws in your own code, such as injection or authentication bypass, so you can fix them first.", "https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview", "f:code"]
    ], s: ["ms1125", "cisa", "fbi"] },
    { id: "web", n: "Slow and block web and API attacks", ic: "web_asset", st: ["recon", "initial"], why: "Bursts are the signature of an agent. A WAF in prevention mode, per-client rate limits and bot protection turn a flood into a trickle.", p: [
      ["Azure Web Application Firewall", "Prevention mode on Application Gateway or Azure Front Door, with rate limiting and bot protection.", "https://learn.microsoft.com/en-us/azure/web-application-firewall/overview", "p:waf"],
      ["Azure API Management", "Mitigate the OWASP API Security Top 10.", "https://learn.microsoft.com/en-us/azure/api-management/mitigate-owasp-api-threats", "p:api-management"]
    ], s: ["ms1125", "fbi"] },
    { id: "servers", n: "Protect every internet-facing server", ic: "server", st: ["exec", "persist", "cred", "c2"], why: "Web shells, reverse shells and curl downloads happen on your servers. Run endpoint protection on every internet-facing one, Linux included, and keep it blocking.", p: [
      ["Microsoft Defender for Endpoint", "Protection for Windows and Linux servers. Keep it blocking and protected from tampering; on Windows servers that run another antivirus, add EDR in block mode.", "https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-linux", "f:laptop"],
      ["Microsoft Defender for Servers", "Server protection from Microsoft Defender for Cloud.", "https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-servers-overview", "p:defender-for-cloud"],
      ["Microsoft Defender for Identity", "Sensors on every domain controller for Kerberoasting, DCSync and reconnaissance.", "https://learn.microsoft.com/en-us/defender-for-identity/what-is", "f:person_key"],
      ["Microsoft Intune security settings management", "Use Intune endpoint security policies to manage Defender for Endpoint settings on Windows Server, Linux and macOS, even on devices that aren’t enrolled in Intune.", "https://learn.microsoft.com/en-us/intune/device-security/microsoft-defender/security-settings-management", "p:intune"]
    ], s: ["ms1125"] },
    { id: "egress", n: "Restrict outbound traffic", ic: "arrow_exit", st: ["c2", "collect"], why: "Agents pull tools in and push results out through webhook and file-sharing services. Allow only the destinations each server needs.", p: [
      ["Azure Firewall threat intelligence-based filtering", "Alert on or deny traffic to known malicious IPs and domains.", "https://learn.microsoft.com/en-us/azure/firewall/threat-intel", "p:firewall"],
      ["Defender for Endpoint indicators", "Block specific IPs, URLs and domains on devices.", "https://learn.microsoft.com/en-us/defender-endpoint/indicator-ip-domain", "f:prohibited"]
    ], s: ["ms1125", "cisa"] },
    { id: "identity", n: "Make user sign-in risk-aware", ic: "person_key", st: ["initial", "cred", "lateral"], why: "Spraying costs an agent nothing. MFA, lockout and risk policies make it pointless, and sign-ins from known attacker infrastructure raise risk.", p: [
      ["Conditional Access", "MFA for everyone, phishing-resistant MFA for admins, block legacy authentication.", "https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview", "p:conditional-access"],
      ["Microsoft Entra ID Protection", "Enforce sign-in and user risk policies.", "https://learn.microsoft.com/en-us/entra/id-protection/concept-identity-protection-policies", "p:id-protection"],
      ["Microsoft Entra Password Protection and smart lockout", "Ban weak passwords and slow down guessing.", "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-password-ban-bad", "p:entra-id"],
      ["Privileged Identity Management", "Just-in-time admin roles instead of standing access.", "https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure", "p:pim"]
    ], s: ["ms1125", "cisa"] },
    { id: "apps", n: "Govern apps and workload identities", ic: "apps", st: ["initial", "persist", "discovery"], why: "The quiet path is a consented app with stolen credentials. Least privilege, credential policies and monitoring stop it from becoming Global Administrator.", p: [
      ["Conditional Access for workload identities", "Block your single-tenant service principals by location or risk. Needs Workload Identities Premium.", "https://learn.microsoft.com/en-us/entra/identity/conditional-access/workload-identity", "p:workload-id"],
      ["Risk detection for workload identities", "Leaked credentials, suspicious sign-ins, anomalous service principal activity.", "https://learn.microsoft.com/en-us/entra/id-protection/concept-workload-identity-risk", "p:id-protection"],
      ["App management policies", "Block or time-limit client secrets.", "https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-app-management-policies", "p:app-registrations"],
      ["App governance in Defender for Cloud Apps", "Alerts on new credentials, privileged role grants and unusual Graph activity.", "https://learn.microsoft.com/en-us/defender-cloud-apps/app-governance-manage-app-governance", "f:apps"],
      ["User consent settings", "Control who can consent to which apps.", "https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-user-consent", "p:enterprise-apps"]
    ], s: ["ms1125", "ms1021", "fbi"] },
    { id: "secrets", n: "Get secrets out of code", ic: "lock_closed", st: ["cred", "initial"], why: "Five minutes from a GitHub search to Key Vault data. Remove the secret entirely, and rotate anything that leaked.", p: [
      ["Managed identities for Azure resources", "No secret to steal.", "https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview", "p:managed-identities"],
      ["Secret scanning in GitHub Advanced Security for Azure DevOps", "Find secrets and block pushes that contain them.", "https://learn.microsoft.com/en-us/azure/devops/repos/security/github-advanced-security-secret-scanning", "p:devops"],
      ["Defender for Cloud secrets scanning", "Find exposed secrets on machines and in code.", "https://learn.microsoft.com/en-us/azure/defender-for-cloud/secrets-scanning", "p:defender-for-cloud"]
    ], s: ["ms1125", "ms1105", "ncsc"] },
    { id: "cloud", n: "Lock down cloud data and AI services", ic: "vault", st: ["cred", "collect", "discovery", "exec"], why: "Agents read keys from secret stores, use cloud admin interfaces and hunt for AI service credentials. Least privilege and Entra-only authentication shrink the blast radius.", p: [
      ["Azure Key Vault security", "Restrict who and what can read secrets.", "https://learn.microsoft.com/en-us/azure/key-vault/general/secure-key-vault", "p:key-vault"],
      ["Prevent Shared Key authorization for Azure Storage", "Require Microsoft Entra ID instead of account keys.", "https://learn.microsoft.com/en-us/azure/storage/common/shared-key-authorization-prevent", "p:storage"],
      ["Disable local authentication for Foundry Tools", "Accept Microsoft Entra ID only, so a stolen key is useless.", "https://learn.microsoft.com/en-us/azure/ai-services/disable-local-auth", "p:foundry"],
      ["Microsoft Defender for Cloud plans", "Threat protection for Key Vault, Storage, Resource Manager, App Service, databases and AI services.", "https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction", "p:defender-for-cloud"]
    ], s: ["ms1125"] },
    { id: "detect", n: "Correlate signals and hunt", ic: "data_trending", st: ["recon", "initial", "exec", "persist", "cred", "discovery", "lateral", "collect", "c2"], why: "Behaviour survives IP rotation. Correlate identity, endpoint, cloud and app signals into one incident, and hunt for the behaviour.", p: [
      ["Microsoft Defender XDR", "Correlated incidents and advanced hunting across products.", "https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender", "f:shield_checkmark"],
      ["Microsoft Sentinel", "SIEM analytics and hunting across all your logs.", "https://learn.microsoft.com/en-us/azure/sentinel/overview", "p:sentinel"],
      ["ISOC in Microsoft Defender", "Integrated Security Operations Center: XDR and SIEM, threat intelligence, automation and AI in the Defender portal, with signals shared by your team and Perception agents. For eligible Microsoft Defender Suite, Microsoft 365 E5 or E7 customers.", "https://learn.microsoft.com/en-us/defender-xdr/isoc-overview", "f:globe_shield"],
      ["Microsoft Graph activity logs", "See exactly what an app did through Microsoft Graph.", "https://learn.microsoft.com/en-us/graph/microsoft-graph-activity-logs-overview", "f:organization"],
      ["Microsoft Purview Audit", "Search what users, admins and apps did across Microsoft 365. Audit (Standard) keeps records for 180 days; Audit (Premium) keeps Entra ID, Exchange, OneDrive and SharePoint records for a year.", "https://learn.microsoft.com/en-us/purview/audit-solutions-overview", "f:document_search"]
    ], s: ["ms1125", "cisa"] },
    { id: "contain", n: "Contain at machine speed", ic: "flash", st: ["exec", "persist", "cred", "lateral", "collect", "c2"], why: "Approving every action by hand can’t keep pace with an agent. Let automation contain high-confidence attacks; people own the policy and the exclusions.", p: [
      ["Automatic attack disruption", "Contains compromised users, devices and apps from high-confidence incidents in Defender XDR.", "https://learn.microsoft.com/en-us/defender-xdr/automatic-attack-disruption", "f:flash"],
      ["Automated investigation and response", "Investigates alerts and remediates at scale.", "https://learn.microsoft.com/en-us/defender-xdr/m365d-autoir", "f:clipboard_task"]
    ], s: ["ms1125", "csapr"] },
    { id: "deceive", n: "Deceive and delay the agent", ic: "gift", st: ["discovery", "cred"], why: "Agents chase everything. Give them attractive but worthless targets, slow responses and fake wins; any touch is a high-confidence alert.", p: [
      ["Microsoft Sentinel honeytokens", "Decoy keys and secrets in Azure Key Vault that raise an alert when touched. Community supported.", "https://learn.microsoft.com/en-us/azure/sentinel/monitor-key-vault-honeytokens", "p:sentinel"],
      ["Zero Trust breach prevention infrastructure", "Microsoft’s guidance on honeypot resources.", "https://learn.microsoft.com/en-us/security/zero-trust/adopt/prevent-reduce-business-damage-breach-infrastructure", "f:shield_lock"]
    ], s: ["ms1125", "ms1106", "csapr"] },
    { id: "agents", n: "Put AI agents in the SOC", ic: "bot_sparkle", st: ["resource", "recon", "initial", "exec", "persist", "cred", "discovery", "lateral", "collect", "c2"], why: "CISOs whose teams used AI agents across security work said they kept pace; others were overwhelmed. Agents triage and investigate; people approve critical actions.", p: [
      ["Microsoft Security Copilot agents in Defender", "Agents that triage alerts, brief you on threat intelligence and help you hunt. The broader Security Alert Triage Agent is in preview.", "https://learn.microsoft.com/en-us/defender-xdr/security-copilot-agents-defender", "f:bot_sparkle"],
      ["Microsoft Perception", "Red, blue and green team agents run playbooks in a closed loop, while people stay in control of high-impact actions.", "https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-overview", "f:sparkle"]
    ], s: ["csapr", "ms1117", "ms1125"] }
  ];

  /* Each readiness question feeds the 30/60/90-day plan: plan actions carry the number of the question they close (0 = for everyone). */
  const READINESS = [
    { k: "Internet-facing inventory", q: "We keep a live inventory of every internet-facing app, including partner, legacy and business-unit apps.", l: "exposure" },
    { k: "WAF and server protection", q: "Every internet-facing server sits behind a WAF in prevention mode and runs endpoint protection that blocks, Linux included.", l: "servers" },
    { k: "Third-party app review", q: "We know which third-party apps hold high-privilege Microsoft Graph or Azure permissions, and we review them by app ID.", l: "apps" },
    { k: "Secret hygiene", q: "New client secrets are blocked or time-limited, and leaked secrets are revoked and rotated within hours.", l: "secrets" },
    { k: "Workload identity sign-in", q: "Our own service principals can sign in only from expected locations, and risky ones are blocked.", l: "apps" },
    { k: "Identity logs in the SIEM", q: "Service principal sign-ins, Entra audit logs and Graph activity logs reach our SIEM and are kept long enough to investigate.", l: "detect" },
    { k: "Risk policies enforcing", q: "Entra ID Protection risk policies are enforcing, not just reporting.", l: "identity" },
    { k: "ARTEX guidance acted on", q: "We have acted on Microsoft’s ARTEX guidance, and we vet indicators before blocking on them.", l: "detect" },
    { k: "Attack disruption ready", q: "Automatic attack disruption is able to act: device groups use the recommended full remediation level, and exclusions are few and justified.", l: "contain" },
    { k: "App-compromise runbook", q: "We can revoke a compromised app’s credentials and sessions in minutes, with a tested runbook.", l: "contain" },
    { k: "Decoys and honeytokens", q: "Decoys or honeytokens sit on high-value paths, and every hit is treated as urgent.", l: "deceive" },
    { k: "Pre-approved containment", q: "Leadership has pre-approved who can isolate or shut down compromised systems, and we report time to detect and contain.", l: "agents" }
  ];

  const PLAN = [
    { ic: "search", h: "Days 1–30", t: "Contain and verify", c: "atk", i: [
      ["Install both December updates on every server running ASP.NET or IIS, internet-facing first: the .NET Framework update for CVE-2026-142748 and the IIS update for CVE-2026-105519. Restart each server, verify, and where compromise is suspected, replace the machine keys.", ["mti1211", "msrcOob"], 0],
      ["Run Microsoft’s published ARTEX hunting queries; review service principal sign-ins and credential changes, and vet indicators before blocking on them.", ["ms1125", "fbi", "rl"], 8],
      ["Check enterprise apps by app ID against vendor and Microsoft advisories. Contain and preserve evidence; don’t delete enterprise apps as the first response.", ["ms1021", "fbi"], 3],
      ["Enforce a high-risk sign-in policy in Entra ID Protection.", ["ms1125"], 7],
      ["Confirm sign-in, audit and Graph activity logs reach your SIEM and are retained. Entra keeps sign-in and audit logs for only 7 or 30 days, and Graph activity logs only if you route them.", ["ms1125", "cisa", "retention"], 6],
      ["Lock down the entry points of your three most critical apps.", ["csapr"], 1],
      ["Scan code repositories for exposed keys, then revoke or rotate what you find: deleting a leaked secret from the repo doesn’t disable it.", ["csapr", "ms1105", "ncsc"], 4],
      ["Write and rehearse an app-compromise runbook, so you can contain a compromised app in minutes, preserve evidence, then remove unauthorised credentials and grants.", ["ms1125", "ms1021", "fbi"], 10],
      ["Decide who can isolate, contain or shut down compromised production systems without waiting. Per-action approval can’t keep pace with an agent.", ["csapr", "cisa"], 12],
      ["If anything turns up, clean up completely: partial clean-ups were re-compromised within hours.", ["csapr"], 0]
    ] },
    { ic: "shield_lock", h: "Days 31–60", t: "Harden and detect", c: "def", i: [
      ["Review high-privilege apps, consent grants, owners and credentials; restrict app registration and consent.", ["ms1125", "fbi"], 3],
      ["App management policies: block new client secrets, cap lifetimes, move top apps to managed identities.", ["ms1125"], 4],
      ["Conditional Access and risk detection for workload identities.", ["ms1125"], 5],
      ["Defender for Endpoint, blocking and protected from tampering, on every internet-facing server (Linux included), and Defender for Cloud plans for Key Vault, Storage, Resource Manager and App Service.", ["ms1125"], 2],
      ["WAF in prevention mode with per-client rate limits; deny-by-default egress from web servers.", ["ms1125"], 2],
      ["Turn the hunting queries into custom detections.", ["ms1125"], 8],
      ["Check that automatic attack disruption can act: device groups at the recommended “Full” remediation level, and only a few, justified exclusions.", ["ms1125", "disrupt"], 9],
      ["Work through Microsoft’s six Secure Now initiatives: authentication, patching, internet-facing exposure, endpoints, managed apps, and app consent and hygiene.", ["ms1211"], 0]
    ] },
    { ic: "rocket", h: "Days 61–90", t: "Scale and sustain", c: "vio", i: [
      ["External attack surface management across every business unit and subsidiary.", ["ms1125", "fbi"], 1],
      ["Secret scanning with push protection across repositories and pipelines.", ["ms1125"], 4],
      ["Deception on high-value paths: canary cloud keys, fake AI service keys, a decoy admin account. Treat every hit as urgent.", ["csapr"], 11],
      ["Report exposure reduced, detection coverage and time to contain to leadership.", ["cisa"], 12],
      ["Test yourself with the tools attackers use, in an authorised scope, and red-team your own AI apps.", ["csapr"], 0],
      ["Put AI agents into security work, with read-only access enforced and people approving high-impact actions.", ["csapr", "ms1117"], 0]
    ] }
  ];

  const THIS_WEEK = [
    { ic: "target", h: "Shrink the attack surface, and test it", p: "Lock down the entry points of your three most critical applications, and scan code repositories for exposed keys." },
    { ic: "bot_sparkle", h: "Put AI agents into security work, and secure them", p: "Connect an investigation agent to security tools and logs with read-only access enforced in code. Within 30 days, have it triage every alert.", go: ["#agentic-soc", "How Microsoft Perception does this →"] },
    { ic: "gift", h: "Deploy deception", p: "Put canary cloud keys and fake AI service keys in repositories, add a decoy administrator account, and treat every activation as urgent." }
  ];

  const LEADERSHIP = [
    { ic: "flash", h: "Pre-approve containment", p: "Decide now who can isolate, contain or shut down compromised production systems without waiting. Per-action approval can’t keep pace with an agent.", s: ["csapr", "cisa"], go: ["#agentic-soc-cisa", "CISA’s actions, mapped to Perception →"] },
    { ic: "key", h: "Treat AI keys as tier 0", p: "AI gateways and model keys concentrate access. Prefer workload identity federation to API keys, and watch AI spend for misuse.", s: ["csa"] },
    { ic: "wrench", h: "Fund the unglamorous work", p: "Take forgotten systems off the internet, revoke exposed keys, test with the tools attackers use. A path never worth a human’s time is worth an agent’s.", s: ["csapr"] },
    { ic: "hand_right", h: "Keep people on physical risk", p: "In industrial environments, anything that can change the physical process still needs a person to decide.", s: ["csapr"] }
  ];

  /* Microsoft Perception against ARTEX. Agent and playbook descriptions: Microsoft Learn (read 2 Dec 2026).
     Run results: Microsoft's own walkthrough (29 Nov 2026), from its internal simulation environment, not a production deployment.
     The "vs" lines and stage mappings are this site's reading of how each agent applies to ARTEX. */
  const PERCEPTION = {
    teams: {
      red: { n: "Red team", d: "Sees your estate the way an attacker does" },
      blue: { n: "Blue team", d: "Detects, triages and investigates" },
      green: { n: "Green team", d: "Remediates and hardens" }
    },
    agents: [
      { id: "recon", team: "red", ic: "scan_camera", n: "Recon Agent", d: "Scouts like an attacker: maps your environment, attack paths, choke points, valuable assets, configuration issues and excess permissions.", vs: "ARTEX scans for a way in. Recon looks for the same paths first, from your side. It is read-only analysis, so pair it with authorised penetration testing.", st: ["recon", "initial", "discovery", "lateral"], s: ["percCats", "ms1125"] },
      { id: "ti", team: "blue", ic: "document_search", n: "Threat Intelligence Agent", d: "Breaks a threat report down into attack patterns, indicators and key intelligence objects, with how to defend and respond.", vs: "Every new ARTEX report, from Microsoft or anyone you trust, becomes structured intelligence you can act on.", st: ["resource", "recon", "initial", "c2"], s: ["percCats", "ms1129"] },
      { id: "triage", team: "blue", ic: "clipboard_task", n: "Triage Agent", d: "Classifies alerts as true or false positives, explains why, and learns from your feedback.", vs: "One ARTEX test run set off more than 500 alerts in 24 hours. Triage keeps the queue moving so people see what matters.", st: ["initial", "exec", "persist", "cred", "lateral", "collect", "c2"], s: ["percCats", "csapr"] },
      { id: "inv", team: "blue", ic: "search", n: "Attack Investigation Agent", d: "Reconstructs the full attack story: verdict, timeline, techniques, indicators and affected entities.", vs: "ARTEX often runs two or three attack chains at once. Investigation stitches the evidence into one story.", st: ["exec", "persist", "cred", "discovery", "lateral", "collect"], s: ["percCats", "ms1125"] },
      { id: "det", team: "blue", ic: "code_block", n: "Detection Authoring Agent", d: "Finds gaps in detection coverage and writes detection rules to close them.", vs: "Forks and variants change their indicators. Detections built on behaviour keep working.", st: ["exec", "persist", "cred", "collect", "c2"], s: ["percCats", "ms1129"] },
      { id: "posture", team: "green", ic: "shield_checkmark", n: "Posture Prioritization Agent", d: "Ranks posture issues by real-world risk, exposure, exploitability and asset criticality: what to fix first, and why.", vs: "Agents act on whatever they find. Fix the reachable, exploitable weaknesses first.", st: ["recon", "initial", "cred"], s: ["percCats", "ms1129"] },
      { id: "identity", team: "green", ic: "shield_lock", n: "Identity Risk Reduction Agent", pv: true, d: "Finds gaps in identity protection and recommends Conditional Access changes for admins to review and approve.", vs: "Password spraying is ARTEX’s noisy route in. Phishing-resistant sign-in and full Conditional Access coverage blunt it.", st: ["initial", "cred", "persist"], s: ["percCats", "percPlay", "idrr"] }
    ],
    /* Playbooks as listed on Microsoft Learn, with their participating agents. */
    playbooks: [
      { n: "Protect against a threat", in: "Threat intelligence article", tr: "Manual", a: ["ti", "recon", "posture", "det"], d: "Takes a threat intelligence source and produces attack path analysis, posture findings, prioritized remediation and detection recommendations." },
      { n: "Detect emerging threats", in: "Threat intelligence article", tr: "Manual", a: ["ti", "det"], d: "Analyzes a threat intelligence article and recommends tenant-aware KQL detections." },
      { n: "Extract threat intelligence", in: "Threat intelligence article", tr: "Manual", a: ["ti"], d: "Turns an article into structured intelligence: TTPs, indicators, CVEs and KQL hunting queries." },
      { n: "Identify attack paths", in: "Azure subscription", tr: "Manual", a: ["recon"], d: "Maps how an attacker could move through your Azure environment to valuable assets, with choke points and fixes." },
      { n: "Assess identity risks", in: "Azure subscription, managed identity", tr: "Manual", a: ["recon"], d: "Evaluates identity exposure and lateral movement risks in your Azure environment." },
      { n: "Plan for posture remediation", in: "", tr: "Manual", a: ["posture"], d: "Builds a prioritized remediation plan across clouds, devices and AI." },
      { n: "Triage alert", in: "Alert", tr: "Manual, event", a: ["triage"], d: "Validates an alert for false positives so real threats get attention." },
      { n: "Investigate attack", in: "Incident or alert", tr: "Manual", a: ["inv"], d: "An autonomous tier-2 investigation of a Defender incident: verdict, timeline and remediation actions." },
      { n: "Reduce credential phishing risk", in: "", tr: "Manual", a: ["identity"], d: "Assesses readiness for phishing-resistant authentication and recommends a Conditional Access policy." },
      { n: "Close identity attack paths used in your environment", in: "", tr: "Manual", a: ["identity"], d: "Finds gaps in Conditional Access coverage for users targeted by device code phishing or AiTM attacks." }
    ],
    /* CISA's alert of 30 Nov 2026, action by action: where Perception's agents and playbooks help (as Microsoft Learn describes them),
       and which other Microsoft Security capability covers the rest. This mapping is the site's reading; CISA does not endorse products. */
    cisa: [
      { h: "Reduce exposure", ic: "shield_lock", items: [
        { a: "Limit internet-facing assets", pb: ["Identify attack paths"], p: "Recon maps how an attacker could move through your Azure environment to valuable assets, with choke points and fixes.", also: "Defender EASM finds the internet-facing assets you didn’t know you had.", s: ["recon", "easm"] },
        { a: "Patch the highest-risk vulnerabilities first", pb: ["Plan for posture remediation"], p: "Posture Prioritization ranks issues by real-world risk, exposure, exploitability and asset criticality: what to fix first, and why.", s: ["percCats", "percPlay"] },
        { a: "Phishing-resistant MFA; no legacy authentication", pb: ["Reduce credential phishing risk"], p: "Identity Risk Reduction checks readiness for phishing-resistant sign-in and recommends a Conditional Access policy for an admin to approve.", s: ["idrr"] },
        { a: "Least privilege, service principals included", pb: ["Assess identity risks"], p: "Recon checks what a managed identity can reach in Azure and the lateral movement that access allows.", s: ["recon"] },
        { a: "Segment networks", pb: ["Identify attack paths"], p: "The choke points Recon finds show where a boundary cuts the most attack paths.", also: "Azure Firewall and network security groups enforce the boundaries.", s: ["recon"] }
      ] },
      { h: "Enhance detection", ic: "pulse", items: [
        { a: "Collect logs in a SIEM that attackers can’t tamper with", also: "Microsoft Sentinel is the SIEM. ISOC in Defender brings SIEM and XDR together, so your team and Perception’s agents work from the same signals.", s: ["sentinel", "isoc"] },
        { a: "Improve detections for automated intrusions", pb: ["Detect emerging threats", "Protect against a threat", "Triage alert"], p: "Each new report on an agentic framework becomes tenant-aware KQL detections for your team to review. Triage classifies alerts as they arrive, with its reasoning, so a burst of agent activity doesn’t bury the real attack.", s: ["percPlay", "triageAg", "ms1129"] }
      ] },
      { h: "Practise incident response", ic: "people_team", items: [
        { a: "Create and rehearse playbooks for incidents involving Agentic Offensive Frameworks (AOFs)", pb: ["Investigate attack", "Triage alert"], p: "Playbooks run the same steps every time, by hand or from automation rules. Investigate attack returns a verdict, a timeline and remediation actions.", also: "Rehearse the timing in this site’s simulation.", go: "#simulate", s: ["percPlay", "percCats"] },
        { a: "Name owners for pre-approved containment", p: "People approve or reject agent actions, stop a session or give the agents different guidance.", also: "Automatic attack disruption in Defender XDR contains compromised users, devices and apps on its own.", s: ["percLearn", "disrupt"] },
        { a: "Practise forensic collection", also: "Defender for Endpoint collects investigation packages and runs live response; Purview Audit keeps the record of cloud activity.", s: ["mdeResp", "audit"] }
      ] }
    ],
    /* When ARTEX does this, run that. */
    when: [
      { ic: "document_text", h: "A new ARTEX report lands", p: "Turn it into exposure checks, detections and fixes for your tenant.", pb: ["Protect against a threat", "Detect emerging threats", "Extract threat intelligence"] },
      { ic: "scan_object", h: "Before an agent scans you", p: "Find the paths an agent would take, and close the ones that matter most.", pb: ["Identify attack paths", "Assess identity risks", "Plan for posture remediation"] },
      { ic: "alert", h: "ARTEX alerts start firing", p: "Separate real attacks from noise, then get the full attack story.", pb: ["Triage alert", "Investigate attack"] },
      { ic: "key_multiple", h: "Spraying and stolen credentials", p: "Move users to phishing-resistant sign-in and close Conditional Access gaps.", pb: ["Reduce credential phishing risk", "Close identity attack paths used in your environment"] }
    ],
    /* The "Protect against a threat" walkthrough: two inputs, four agents, results as Microsoft reported them. */
    runs: {
      dap: {
        input: "Defender activity profile", title: "ARTEX abuse expands as cybercriminals target financial sector", actor: "Storm-3358",
        steps: [
          { a: "ti", q: "What does the attacker do?", k: "11 techniques · 8 IPs · 2 hunting queries", f: ["Storm-3358: financially motivated, based in Cambodia, targeting the financial sector, mostly in Southeast Asia.", "Anonymous file upload and SSRF bugs; web shells and remote access trojans pulled down with curl and netcat; password sprays, API enumeration, database dumps and exfiltration.", "Two hunting queries: new files pulled down with curl, and the campaign IPs across 30 days of network logs."] },
          { a: "recon", q: "Am I exposed?", k: "183 internet-facing candidates", f: ["Shortlist: 4 Function Apps accepting anonymous HTTP calls, one with a route named upload-screenshot.", "An API Management uploadFile operation across 3 APIs with no subscription required, and 3 storage accounts with public containers named financials and staging.", "It couldn’t confirm the upload and SSRF flaws from configuration alone, and said so. It skipped attack-path modelling: too many starting points."] },
          { a: "det", q: "Can I detect it?", k: "9 detections · 3 ready to deploy", f: ["9 proposed detections cover all 11 techniques.", "Ready to deploy: a web server spawning shells, executable files written to web roots, and a password spray followed by a successful sign-in.", "The other 6 need tuning. Each proposal shows the existing detections it overlaps, and all of them target the resulting behaviour, not ARTEX itself."] },
          { a: "posture", q: "What should I fix first?", k: "7 risks ranked", f: ["4 internet-facing API Management operations that allow anonymous access.", "9 web or Function Apps with no platform authentication.", "9 internet-reachable VMs with high or critical CVEs that have known exploits, and 23 storage accounts that allow public or shared-key access."] }
        ],
        gate: "3 of the 9 detections are rated ready to deploy. Nothing changes in your tenant until a person approves.",
        verdict: "Exposed", vk: "exp",
        fixes: ["Anonymous access to internet-facing API Management operations", "Web and Function Apps without platform authentication", "Internet-reachable VMs with exploitable high or critical CVEs", "Storage accounts allowing public or shared-key access"]
      },
      wiz: {
        input: "Third-party article", title: "Wiz Research on Storm-0940 expanding its targeting of IT and software vendors", actor: "Storm-0940",
        steps: [
          { a: "ti", q: "What does the attacker do?", k: "5 IPs · 20 user agents", f: ["Source-map and OpenAPI scraping, password spraying, OAuth callback tampering, alg:none JWT forgery and cross-tenant probing.", "Hunting focuses on behaviour: failed sign-ins about a second apart across hundreds of users."] },
          { a: "recon", q: "Am I exposed?", k: "7 workloads with managed identities", f: ["Assumed each public workload with a managed identity was compromised, and followed where its identity could reach.", "Paths rated: 1 high impact, 2 medium, 4 low. Configuration only; nothing was exploited."] },
          { a: "det", q: "Can I detect it?", k: "8 detections · 12 of 13 techniques", f: ["8 detections cover 12 of the 13 techniques.", "Replayed against 14 days of demo data: 0 hits, so they run without obvious noise. They still need review before deployment."] },
          { a: "posture", q: "What should I fix first?", k: "19 risks ranked", f: ["Internet-reachable Function Apps and VMs behind broad network rules.", "Function Apps missing app authentication, and public storage settings."] }
        ],
        gate: "8 detections are proposed. Review them before you deploy; nothing changes until a person approves.",
        verdict: "Significantly exposed", vk: "sig",
        fixes: ["Internet-reachable Function Apps", "VMs behind broad network rules", "Function Apps missing app authentication", "Public storage settings"]
      }
    },
    prompts: [
      { h: "Focus an investigation on ARTEX-driven activity", t: "Investigate recent Defender XDR evidence of automated intrusion activity consistent with an agentic AI penetration testing framework such as ARTEX. Look for bursts of web requests, scanning, or failed sign-ins from one source; web server processes that run shell commands or download tools such as curl, wget, or netcat; new script files in web folders; reads of credential and secret files; and service principal sign-ins followed by credential changes, privileged role assignments, Microsoft Graph or Azure Resource Manager enumeration, or Key Vault and Storage access. Return prioritized findings with verdict, affected entities, timeline, supporting alerts and incidents, and evidence-based next steps. Separate confirmed evidence from assumptions." },
      { h: "Focus triage on ARTEX-driven activity", t: "Find and summarize recent Defender XDR alerts and incidents in which activity from the same source moves from one attack stage to the next within minutes, such as web application exploitation followed by web shell activity, credential access, or cloud identity abuse. Prioritize activity with user agents that contain artex-enrich or norma. Return affected entities, timeline, supporting alerts and incidents, verdict, and evidence-based next steps." }
    ]
  };

  /* Reference for SOC and IAM teams: indicators to vet (A), Microsoft's hunting queries (B) and behaviour hunts (C).
     Every line was checked against the public source it cites; indicators that no public source carries are left out. */
  const APPENDIX = {
    iocs: [
      { i: ["199.19.95[.]66", "199.19.95[.]67", "199.19.95[.]68"], c: "WISP remote access trojan C2 nodes, Storm-3358 (active as of 6 Nov)", s: ["ms1106"] },
      { i: ["91.92.240[.]238", "85.11.168[.]45", "178.16.54[.]129", "31.77.229[.]35"], c: "ARTEX servers, Storm-3358", s: ["ms1106"] },
      { i: ["85.11.167[.]52"], c: "C2 server, Storm-3358", s: ["ms1106"] },
      { i: ["144.172.64[.]60", "144.172.64[.]99", "144.172.64[.]128"], c: "Sign-ins and Graph activity through the ConnectWise apps, Storm-0940", s: ["ms1021"] },
      { i: ["187.15.88[.]186", "187.15.90[.]217", "187.15.89[.]186"], c: "Graph access through the compromised apps; VPN addresses, relevant on 15 and 16 Oct only", s: ["ms1021"] },
      { i: ["199.19.77[.]84", "199.19.77[.]18"], c: "Service principal sign-ins with leaked app credentials (.18 is a Tor exit node)", s: ["ms1105"] },
      { i: ["65.87.223[.]26"], c: "Exploitation attempts and requests for App Service authentication tokens", s: ["ms1105"] },
      { i: ["157.22.126[.]128"], c: "Reconnaissance of AI workloads on Azure AI services", s: ["ms1105"] },
      { i: ["38.244.50[.]120", "xcai[.]pro"], c: "ARTEX host and open directory; LLM API reseller (South Korea financial campaign)", s: ["fbi"] },
      { i: ["154.44.31[.]4", "82.29.129[.]54"], c: "Cairn framework server; staging and attack egress (CL-STA-1238, not ARTEX)", s: ["u42"] }
    ],
    ua: [
      { h: "ConnectWise campaign", v: ["Python-urllib/3.12", "python-requests/2.31.0", "python-requests/2.34.2", "curl/7.88.1", "azure-toolkit/1.0"], s: ["ms1021"] },
      { h: "ARTEX defaults", v: ["norma/*", "artex-enrich/*"], n: "Seen as norma/0.4 and artex-enrich/1.0 in the WorkOS case. Renamed forks change them easily: context, not a block list.", s: ["ms1125", "csaWorkos"] },
      { h: "FBI fingerprints", v: ["artex-auth-pentest"], n: "The FBI also flags “artex” in file names, sequential numbers across names, and accounts created within seconds. Agents may switch to friendly user agents such as “security-scan” after their first reconnaissance.", s: ["fbiPsa"] }
    ],
    more: { t: "The FBI’s 5 December announcement lists 102 more IP addresses seen in agentic attacks. Take them from the announcement, and vet each one before you act on it.", s: ["fbiPsa"] },
    apps: [["ConnectWise Cloud Backup", "506e08f9-6e9a-4da4-942b-a099a03644ae"], ["ConnectWise – MS Teams", "24205314-2b89-4e07-a2a4-579e898a5640"], ["ConnectWise – MS Graph", "0de14c77-b9b0-4137-9360-34878a929827"]],
    appsS: ["ms1021"],
    egress: [
      { v: ["api.anthropic.com", "api.deepseek.com", "open.bigmodel.cn", "api.x.ai"], n: "LLM APIs. Investigate unexpected calls from servers alongside other suspicious activity.", s: ["fbi"] },
      { v: ["webhook.site"], n: "ARTEX agents used rotating webhook.site URLs to deliver scripts and return command output.", s: ["ms1125"] }
    ],
    aadsts: { t: "Sign-in errors AADSTS7000215 (invalid secret) or AADSTS7000222 (expired secret) mean someone holds a credential for your app. A failure followed by a success is urgent.", s: ["ms1105"] },
    msq: [
      { n: "Service principal sign-ins and Graph activity", p: "Defender XDR", d: "Sign-ins and Graph API calls by the three ConnectWise apps from the campaign’s addresses since 13 October. Comment out the IP line to hunt wider.", s: ["ms1021"], q:
`let Apps = dynamic([
    "506e08f9-6e9a-4da4-942b-a099a03644ae",
    "24205314-2b89-4e07-a2a4-579e898a5640",
    "0de14c77-b9b0-4137-9360-34878a929827"]);
let IPs = dynamic(["144.172.64.60", "144.172.64.99", "144.172.64.128"]);
union kind=outer
    (EntraIdSpnSignInEvents | extend EventType = "Sign-in"),
    (GraphAPIAuditEvents | extend EventType = "Graph API", IPAddress = IpAddress)
| where Timestamp >= datetime(2026-10-13)
| where ApplicationId in (Apps)
| where IPAddress in (IPs) // comment out for broader hunting
| project-away IpAddress
| order by Timestamp asc` },
      { n: "Bulk Key Vault secret reads across vaults", p: "Defender XDR", d: "One identity making 20 or more successful secret reads across three or more vaults within 15 minutes.", s: ["ms1021"], q:
`CloudKeyVaultEvents
| where Timestamp > ago(14d)
| where ActivityName == "SecretGet" and HttpStatusCode == 200
| summarize SecretGets = count(),
            VaultCount = dcount(AzureResourceId),
            IPs = make_set(IPAddress, 20)
    by bin(Timestamp, 15m), AccountObjectId, AccountTenantId
| where SecretGets >= 20 and VaultCount >= 3` },
      { n: "Indicator sweep across network sessions", p: "Microsoft Sentinel (ASIM)", d: "Network sessions to the Storm-3358 infrastructure in the last 30 days, through the ASIM network session parser.", note: "The query in Microsoft’s post lists 178.15.54.129; the post’s own indicator table lists 178.16.54.129, which is used here.", s: ["ms1106"], q:
`let lookback = 30d;
let ioc_ip_addr = dynamic(["199.19.95.66", "199.19.95.67", "199.19.95.68",
    "91.92.240.238", "85.11.168.45", "178.16.54.129", "31.77.229.35", "85.11.167.52"]);
_Im_NetworkSession(starttime=todatetime(ago(lookback)), endtime=now())
| where DstIpAddr in (ioc_ip_addr)
| summarize FirstSeen=min(TimeGenerated), LastSeen=max(TimeGenerated), EventCount=count()
    by SrcIpAddr, DstIpAddr, DstDomain, Dvc, EventProduct, EventVendor` },
      { n: "Devices missing the ASP.NET or IIS update", p: "Defender XDR", d: "Devices where Defender Vulnerability Management detects either CVE. It shows a missing update, not whether the server was exploited.", s: ["mti1211"], q:
`DeviceTvmSoftwareVulnerabilities
| where CveId in~ ("CVE-2026-142748", "CVE-2026-105519")
| project DeviceId, DeviceName, OSPlatform, OSVersion,
          SoftwareVendor, SoftwareName, SoftwareVersion,
          RecommendedSecurityUpdate` },
      { n: "Antivirus detections for the exploit families", p: "Defender XDR", d: "Microsoft Defender Antivirus detections from the IISNemes, IISMemLeak and IISAuthBypass families in the last 14 days.", s: ["mti1211"], q:
`DeviceEvents
| where Timestamp >= ago(14d)
| where ActionType == "AntivirusDetection"
| extend ThreatName = tostring(parse_json(AdditionalFields).ThreatName)
| where ThreatName has_any ("IISNemes", "IISMemLeak", "IISAuthBypass")
| project Timestamp, DeviceName, ActionType, ThreatName, FileName, FolderPath, InitiatingProcessFileName, InitiatingProcessCommandLine
| order by Timestamp desc` },
      { n: "Discovery commands started by the IIS worker process", p: "Defender XDR", d: "The commands attackers ran to check their access after exploiting either flaw, run by w3wp.exe directly or through cmd.exe or PowerShell.", s: ["mti1211"], q:
`DeviceProcessEvents
| where Timestamp >= ago(14d)
| where InitiatingProcessFileName =~ "w3wp.exe"
| extend Cmd = tolower(tostring(ProcessCommandLine))
| where FileName in~ ("whoami.exe","hostname.exe","ipconfig.exe","tasklist.exe","netstat.exe","net.exe","route.exe")
   or (FileName in~ ("cmd.exe","powershell.exe","pwsh.exe") and (
        Cmd has "whoami" or Cmd has "hostname" or Cmd has "ipconfig" or Cmd has "tasklist"
        or Cmd contains "netstat -ano" or Cmd contains "net user" or Cmd contains "route print"))
| project Timestamp, DeviceName, FileName, ProcessCommandLine,
          InitiatingProcessFileName, InitiatingProcessCommandLine
| order by Timestamp desc` },
      { n: "Exploit request shapes in IIS logs", p: "Microsoft Sentinel", d: "Requests with cookieless session markers, traversal sequences or WebResource.axd, linked to CVE-2026-105519. WebResource.axd matches one exploit shape only, so correlate hits with worker-process crashes and errors.", s: ["mti1211"], q:
`W3CIISLog
| where TimeGenerated >= ago(14d)
| extend Stem = tostring(csUriStem), Query = tostring(csUriQuery), Uri = tolower(strcat(Stem, "?", Query))
| where Uri contains "(x(" or Uri contains "/..?" or Uri contains @"\\..\\.."
     or Uri contains "%2e%2e" or Uri contains "%5c%2e%2e" or Uri contains "webresource.axd"
| project TimeGenerated, Computer, csMethod, csHost, csUriStem = Stem, csUriQuery = Query,
          scStatus, cIP, csUserAgent
| order by TimeGenerated desc` }
    ],
    check: { n: "Is the telemetry there?", p: "Microsoft Sentinel", d: "Run this first. Any table missing from the result has sent no data in the last day, so the identity hunts would return nothing; fix its diagnostic setting before you hunt. isfuzzy=true keeps the query running when a table has never received data.", s: ["appel"], q:
`union isfuzzy=true withsource = SourceTable
    SigninLogs, AADNonInteractiveUserSignInLogs,
    AADServicePrincipalSignInLogs, AuditLogs, MicrosoftGraphActivityLogs
| where TimeGenerated > ago(1d)
| summarize Events = count(), Latest = max(TimeGenerated) by SourceTable` },
    hunts: [
      { n: "Secret guessing that turns into success", p: "Microsoft Sentinel", d: "Failed secret sign-ins (AADSTS7000215 or 7000222) and a success from the same address, or one address trying three or more service principals.", s: ["appel"], q:
`AADServicePrincipalSignInLogs
| where TimeGenerated > ago(14d)
| summarize SecretFailures = countif(ResultType in ("7000215", "7000222")),
            Successes = countif(ResultType == "0"),
            SPNs = dcount(ServicePrincipalId),
            SPNNames = make_set(ServicePrincipalName, 20)
    by IPAddress
| where (SecretFailures > 0 and Successes > 0) or SPNs >= 3
| order by SPNs desc` },
      { n: "Web servers spawning tools, plus ARTEX artifacts", p: "Defender XDR", d: "Web server and database processes starting download tools or shells, or command lines that mention ARTEX probes or webhook.site.", s: ["appel"], q:
`DeviceProcessEvents
| where Timestamp > ago(14d)
| where (InitiatingProcessFileName in~ ("w3wp.exe", "php-fpm", "php", "httpd",
            "nginx", "java", "node", "mysqld")
        and FileName in~ ("curl", "curl.exe", "wget", "nc", "sh", "bash",
            "cmd.exe", "powershell.exe"))
    or ProcessCommandLine has_any ("artex-probe", "ArtexProbe", "webhook.site")
| project Timestamp, DeviceName, InitiatingProcessFileName, FileName,
    ProcessCommandLine, AccountName` },
      { n: "One app grabbing tokens for everything", p: "Microsoft Sentinel", d: "A service principal getting tokens for three or more resources from one address within 15 minutes.", s: ["appel"], q:
`AADServicePrincipalSignInLogs
| where TimeGenerated > ago(7d) and ResultType == "0"
| summarize Resources = dcount(ResourceDisplayName),
            ResourceList = make_set(ResourceDisplayName)
    by ServicePrincipalName, AppId, IPAddress, bin(TimeGenerated, 15m)
| where Resources >= 3` },
      { n: "New credentials or roles on apps", p: "Microsoft Sentinel", d: "Credentials added to service principals, app role assignments, role memberships and new application owners in the last 30 days.", s: ["appel"], q:
`AuditLogs
| where TimeGenerated > ago(30d)
| where OperationName has_any ("Add service principal credentials",
    "Certificates and secrets management",
    "Add app role assignment to service principal",
    "Add member to role", "Add owner to application")
| extend Actor = coalesce(tostring(InitiatedBy.app.displayName),
    tostring(InitiatedBy.user.userPrincipalName))
| extend Target = tostring(TargetResources[0].displayName)
| project TimeGenerated, OperationName, Actor, Target, Result` }
    ]
  };

  /* Simulation tab: automatic attack disruption against one human-operated ransomware path across five domains.
     How Defender behaves follows Microsoft Learn; the organisation, the path and the wording of the signals are illustrative. */
  const DISRUPT = {
    lanes: [
      { id: "email", n: "Email and collaboration", p: "Defender for Office 365", ic: "mail", c: [1, 2] },
      { id: "end", n: "Endpoints", p: "Defender for Endpoint", ic: "laptop", c: [3, 4] },
      { id: "idn", n: "Identities", p: "Defender for Identity · Microsoft Entra ID", ic: "person_key", c: [5, 7] },
      { id: "app", n: "Cloud apps", p: "Defender for Cloud Apps", ic: "apps", c: [8, 9] },
      { id: "work", n: "Workloads", p: "Defender for Cloud", ic: "server", c: [10, 11] }
    ],
    // id, grid column, row (1 = branch above the path, 2 = main path), icon, label
    nodes: [
      ["mail", 1, 2, "mail", "Phishing email"],
      ["open", 2, 2, "document_text", "User opens the attachment"],
      ["exploit", 3, 2, "arrow_download", "Exploitation and installation"],
      ["c2", 4, 2, "plug_connected", "Command and control"],
      ["user", 5, 2, "person_warning", "User account compromised"],
      ["recon", 5, 1, "people", "Recon for more attack paths"],
      ["config", 6, 1, "document_search", "Collects recon and configuration data"],
      ["priv", 6, 2, "person_key", "Privileged account compromised"],
      ["sub", 7, 2, "key", "Accesses a cloud subscription"],
      ["exfil", "8 / 10", 1, "cloud_arrow_up", "Exfiltrates sensitive data"],
      ["storage", 10, 2, "database", "Storage account compromised"],
      ["encrypt", 11, 2, "lock_closed", "Files encrypted on more hosts"]
    ],
    edges: [["mail", "open"], ["open", "exploit"], ["exploit", "c2"], ["c2", "user"], ["user", "recon"], ["user", "config"], ["user", "priv"], ["priv", "sub"], ["sub", "exfil"], ["sub", "storage"], ["storage", "encrypt"]],
    // node, product that raises the signal, signal, narration
    attack: [
      ["mail", "Defender for Office 365", "Phishing email delivered", "A phishing email reaches a user’s inbox."],
      ["open", "Defender for Endpoint", "Office app starts a suspicious process", "The user opens the attachment. A link or a compromised website would work the same way."],
      ["exploit", "Defender for Endpoint", "Malicious file dropped and run", "The payload exploits the device and installs the attacker’s tools."],
      ["c2", "Defender for Endpoint", "Connection to a command-and-control server", "The device calls home. From here, a person is at the keyboard."],
      ["user", "Defender for Endpoint", "Credential theft from memory", "The attacker steals the user’s credentials and works as that user."],
      ["recon", "Defender for Identity", "Account and group reconnaissance", "They look for other accounts that could open more attack paths."],
      ["config", "Defender for Identity", "Directory and configuration discovery", "They collect reconnaissance and configuration data."],
      ["priv", "Defender for Identity", "Privileged account used from the compromised device", "A privileged account falls. This is the moment ransomware operators wait for."]
    ],
    predict: ["sub", "exfil", "storage", "encrypt"],
    contain: [
      { n: "c2", ic: "laptop", t: "The compromised device", a: ["Contain device"], p: "Defender for Endpoint", d: "Every onboarded device blocks communication with it.", tag: "Device contained" },
      { n: "user", ic: "person_warning", t: "The phished user", a: ["Disable user", "Revoke user session"], p: "Defender for Identity · Microsoft Entra ID", d: "Disabled in Active Directory and Microsoft Entra ID, and its active sessions end.", tag: "Account disabled" },
      { n: "priv", ic: "person_key", t: "The privileged account", a: ["Disable user", "Revoke user session", "Contain user"], p: "Defender for Identity · Microsoft Entra ID · Defender for Endpoint", d: "It can’t sign in, and it’s blocked from lateral movement and remote encryption on every onboarded device.", tag: "Account contained" }
    ],
    shield: [
      { ic: "people", t: "An admin account exposed on the device", a: ["Proactive user containment"], p: "Defender for Endpoint", d: "Its credentials were exposed on the compromised device, so new sessions are blocked before the attacker can reuse them." },
      { ic: "shield_lock", t: "Group Policy", a: ["GPO hardening"], p: "Defender for Endpoint", d: "Preventive hardening that blocks potential Group Policy abuse.", pv: true }
    ],
    // With disruption: the attacker's next attempts fail.
    tried: [
      ["sub", "Blocked", "The attacker reaches for the cloud subscription with the privileged account. The account is disabled and its sessions are revoked, so access fails."],
      ["encrypt", "Blocked", "They try to encrypt files on other hosts. The contained account is blocked on every onboarded device, and each blocked attempt shows up as an alert."]
    ],
    unreached: ["exfil", "storage"],
    // Without disruption: the same incident waits for a person while the attack finishes.
    finish: [
      ["sub", "Defender for Cloud", "Unusual operations in the subscription", "The attacker uses the privileged account in a cloud subscription.", ""],
      ["exfil", "Defender for Cloud Apps", "Unusual volume of downloads", "Sensitive data leaves the organisation.", "Exfiltrated"],
      ["storage", "Defender for Cloud", "Unusual amount of data extracted from a storage account", "A storage account is compromised.", ""],
      ["encrypt", "Defender for Endpoint", "Ransomware behaviour on several hosts", "Files are encrypted on more hosts. The response starts after the damage.", "Encrypted"]
    ]
  };

  /* Simulation tab: the race. An ARTEX-style agent and Microsoft Security on one clock.
     The steps follow Microsoft's reporting on Storm-3358 (6 Nov) and on agents abusing exposed secrets (5 Nov). Alert names are ones
     Microsoft lists for this activity; pairing one with a step is illustrative. Defender's actions follow Microsoft Learn (attack disruption,
     agent categories, the agentic operating model). The organisation, the log wording and the timings are illustrative, except the five
     minutes from a GitHub search to Key Vault data, which Microsoft observed. */
  const RACE = {
    // The defender's side, in the order its layers act. p = product names (kept in English), d = a description.
    rows: [
      { ic: "pulse", t: "Sensors see it", p: "Defender · Entra ID · Sentinel" },
      { ic: "branch_fork", t: "One incident", p: "Defender XDR" },
      { ic: "lightbulb", t: "Context added", d: "Threat intelligence and exposure" },
      { ic: "flash", t: "Contained automatically", p: "Attack disruption" },
      { ic: "bot_sparkle", t: "Agents investigate", p: "Microsoft Perception" },
      { ic: "person_available", t: "A person decides", d: "Approves the fixes" }
    ],
    scen: {
      web: {
        n: "Web app to the cloud", basis: "Shaped by Microsoft’s reporting on Storm-3358", s: ["ms1106", "ms1125"],
        goal: "Reach the finance database", workers: ["Recon", "Exploit", "Credential", "Pivot"],
        // id, column, row (2 = the main path, 1 = a branch above it), icon, label, outside the organisation
        nodes: [["portal", 1, 2, "globe", "Customer portal"], ["server", 2, 2, "server", "Web server"], ["acct", 3, 2, "person_key", "Service account"],
          ["db", 4, 2, "database", "Finance database"], ["hosts", 3, 1, "server", "Other servers"]],
        edges: [["portal", "server"], ["server", "acct"], ["acct", "db"], ["acct", "hosts"]],
        steps: [
          { t: "00:00", w: 0, a: "Scan the internet-facing apps", at: "Recon workers send hundreds of varied requests in a minute and retry each failure with a small change.",
            log: [["planner", "goal set: reach the finance database"], ["recon", "412 paths requested from one address"], ["recon", "the upload form accepts files without sign-in"]],
            hit: "portal", row: 0, sig: ["Microsoft Sentinel", "Malformed user agent"],
            def: "Web and WAF logs in Microsoft Sentinel show a burst of varied requests from one source. On its own, it’s one noisy source among many." },
          { t: "04:00", w: 1, a: "Upload a web shell", at: "The exploit worker uploads a script through the anonymous upload form, then runs commands with it.",
            log: [["exploit", "upload accepted"], ["exploit", "command output received"]],
            hit: "server", row: 0, sig: ["Defender for Endpoint", "Suspicious shell execution from PHP application"],
            def: "Defender for Endpoint on the web server sees the web server process start a shell." },
          { t: "07:00", w: 1, a: "Pull down a remote access tool", at: "It downloads a remote access trojan with curl, so it keeps access even if the upload flaw is fixed.",
            log: [["exploit", "curl download complete"], ["exploit", "remote access tool running"]],
            hit: "server", row: 1, sig: ["Defender for Endpoint", "Suspicious curl behavior"],
            def: "A second alert on the same server. Defender XDR joins the alerts into one incident." },
          { t: "10:00", w: 2, a: "Read secrets on the server", at: "It reads configuration files and finds a service account’s password.",
            log: [["credential", "6 configuration files read"], ["credential", "service account password found"]],
            hit: "acct", row: 2, sig: ["Defender for Endpoint", "Suspicious access of sensitive files"],
            def: "Context joins the incident: threat intelligence on the source, and what the account can reach, including the finance database." },
          { t: "12:00", w: 3, a: "Move to other servers", at: "The pivot worker signs in to other servers with the stolen account, on its way to the finance database.",
            log: [["pivot", "remote session opened with the service account"], ["pivot", "next: the finance database"]],
            hit: "hosts", row: 3, sig: ["Defender for Endpoint", "Remote Desktop session"],
            def: "Attack disruption acts on the incident with high confidence: it contains the web server and disables the service account. Every onboarded device blocks the server, and the account can’t sign in.",
            contain: [{ n: "server", t: "The web server", a: ["Contain device"], p: "Defender for Endpoint" },
              { n: "acct", t: "The service account", a: ["Disable user", "Revoke user session"], p: "Defender for Identity · Microsoft Entra ID" }],
            blocked: ["hosts", "db"],
            after: [["pivot", "connection refused: host contained"], ["credential", "sign-in failed: account disabled"], ["planner", "path blocked, re-planning"]] },
          { t: "15:00", w: 0, a: "Look for another way in", at: "Its foothold is gone. The planner goes back to the internet-facing apps: the upload flaw is still open.",
            log: [["planner", "the upload flaw is still open: retry queued"]],
            risk: "portal", row: 4,
            def: "Perception’s Attack Investigation Agent, started by an analyst or automatically if you set that up, rebuilds the attack story: verdict, timeline, techniques and affected assets." },
          { t: "18:00", human: true, a: "Waiting to retry", at: "The door it used is still open, so it will try again.",
            log: [["planner", "retry scheduled"]], row: 5,
            fixes: ["Require sign-in on the upload form", "Rotate the secrets found on the server", "Put the app behind a web application firewall in prevention mode"],
            yes: { mv: "Goal abandoned", at: "Its retry hit a closed door, and nothing else is open.", def: "Approved. The owners close the upload form and rotate the secrets, so the agent’s retry fails.", log: [["exploit", "upload rejected: sign-in required"], ["planner", "no path left: goal abandoned"]], safe: ["portal"],
              res: "Contained in minutes, then closed: attack disruption stopped the agent’s run, and the fixes you approved closed the door it used." },
            no: { mv: "Back in through the same door", at: "The upload form still accepts files without sign-in.", def: "Not applied. The server and the account stay contained, but the upload form still accepts files without sign-in.", log: [["exploit", "upload accepted"], ["planner", "foothold regained"]], hit: ["portal"],
              res: "Contained, but not closed: the upload form still accepts files without sign-in, and the agent got back in the same way." } }
        ]
      },
      secret: {
        n: "Leaked secret to app identity", basis: "Shaped by Microsoft’s reporting on agents abusing exposed secrets", s: ["ms1105"],
        goal: "Take the secrets in Key Vault", workers: ["Recon", "Credential", "Collect", "Pivot"],
        nodes: [["repo", 1, 2, "code", "Public code repository", 1], ["app", 2, 2, "apps", "App identity"], ["subs", 3, 2, "cloud", "Azure subscriptions"],
          ["kv", 4, 2, "vault", "Key Vault"], ["vm", 3, 1, "server", "Virtual machines"], ["store", 4, 1, "database", "Storage account"]],
        edges: [["repo", "app"], ["app", "subs"], ["subs", "kv"], ["subs", "vm"], ["kv", "store"]],
        steps: [
          { t: "00:00", w: 0, a: "Search public code for secrets", at: "The agent searches GitHub with the organisation’s name and secret keywords, and finds an app’s client secret in a configuration file.",
            log: [["planner", "goal set: take the secrets in Key Vault"], ["recon", "37 code searches sent"], ["recon", "client secret found in a public repository"]],
            hit: "repo", row: null, prod: ["GitHub Secret Protection"],
            def: "Nothing in your tenant sees this: the search happens on GitHub. Secret scanning and push protection are the controls that work here." },
          { t: "00:40", w: 1, a: "Sign in as the app", at: "It signs in as the app’s service principal with the leaked secret, through anonymising infrastructure.",
            log: [["credential", "token issued for the app"], ["planner", "next: map the environment"]],
            hit: "app", row: 0, sig: ["Entra ID Protection", "Suspicious Sign-ins"],
            def: "Microsoft Entra ID Protection flags a risky sign-in by the app’s service principal." },
          { t: "01:30", w: 0, a: "Map the environment",           at: "It lists subscriptions, resource groups and permissions. When a request fails, it changes the API version and tries again about 28 seconds later.",
            log: [["recon", "400 Bad Request: retrying with another API version"], ["recon", "200 OK: 4 subscriptions, 23 resource groups"]],
            hit: "subs", row: 1, sig: ["Defender for Cloud", "Azure Resource Manager operation from suspicious IP address"],
            def: "A signal from a second product. Defender XDR joins it with the sign-in into one incident." },
          { t: "03:10", w: 2, a: "Read the vault’s secrets", at: "It lists the secrets in Key Vault and reads them, a storage account key among them.",
            log: [["collect", "3 vaults listed"], ["collect", "41 secrets read"]],
            hit: "kv", row: 2, sig: ["Defender for Key Vault", "Suspicious secret listing and query in a key vault"],
            def: "Context joins the incident: threat intelligence on the source address, and everything the app can read." },
          { t: "05:00", w: 2, a: "Take the data", at: "It copies the secrets out, five minutes after its first search. Microsoft saw a real agent move this fast.",
            log: [["collect", "secrets copied out"], ["pivot", "next: Run Command on the virtual machines"]],
            hit: "kv", imp: true, row: 3, sig: ["Defender XDR", "Potentially compromised OAuth application identified through attack activity analysis"],
            def: "Attack disruption takes protective measures on the compromised app through Defender for Cloud Apps.",
            contain: [{ n: "app", t: "The app", a: ["OAuth app compromise"], p: "Defender for Cloud Apps" }],
            blocked: ["vm"],
            after: [["pivot", "Run Command refused: app blocked"], ["planner", "app blocked, re-planning with the secrets already taken"]] },
          { t: "05:40", w: 1, a: "Use the stolen secrets", at: "It can’t carry on as the app, so it switches to the storage account key it took from the vault.",
            log: [["planner", "switching to the stolen storage key"]],
            risk: "store", row: 4,
            def: "The Attack Investigation Agent rebuilds the story: which vaults the app read and which secrets now need rotating. Tokens already issued stay valid until they expire, and stolen secrets work until they’re rotated." },
          { t: "06:20", human: true, a: "Holding working secrets", at: "Every secret it took still works until someone rotates it.",
            log: [["credential", "storage key still valid"]], row: 5,
            fixes: ["Remove the app’s client secrets", "Rotate every secret the app could read", "Move the app to a managed identity"],
            yes: { mv: "Goal abandoned", at: "The stolen key is rejected, and nothing it took still works.", def: "Approved. The owners remove the app’s secrets and rotate the vault, so the stolen storage key is rejected.", log: [["credential", "storage key rejected"], ["planner", "no working secrets left: goal abandoned"]], safe: ["store", "kv"], tag: "Rotated",
              res: "Contained in minutes, and what it took no longer works: attack disruption stopped the app, and the rotation you approved made the stolen secrets useless." },
            no: { mv: "Back in with a stolen key", at: "The storage account key it took from the vault still works.", def: "Not applied. The app stays contained, but every secret it took still works.", log: [["credential", "storage key accepted"], ["collect", "storage data copied"]], hit: ["store"], imp: true,
              res: "The app is contained, but the secrets it took still work: the agent copied data from storage with a stolen key." } }
        ]
      }
    }
  };

  /* Simulation tab: signals in, actions out. The layers follow Microsoft's description of the cyber stack under its agents (23 Sep 2026):
     sensors and signals, context, actuators. The actions are the automatic attack disruption and predictive shielding actions Microsoft Learn
     lists (updated 5 Dec 2026). Action names stay in English, as in the Defender portal. pv = preview. Isolate device is marked preview
     because Configure automatic attack disruption (updated 5 Dec 2026) says automatic device isolation is in preview. */
  const SIGNALS = {
    ctx: ["Correlation across products", "Threat intelligence", "Exposure insights"],
    sensors: [
      { id: "mde", p: "Defender for Endpoint", k: "Endpoints and servers", ic: "laptop", src: ["aad", "disrupt"], sees: "Devices and servers: processes, files and network connections", artex: "Web shells, curl downloads, port scans and remote desktop sessions",
        acts: [["Contain device", "Every onboarded device blocks communication from the compromised device."], ["Isolate device", "Blocks most network traffic of a compromised device, which stays connected to the security services it needs.", 1],
          ["Contain IP", "Every onboarded device blocks communication from the IP address of a device that isn’t onboarded."], ["Contain user", "Temporarily blocks a compromised user on every onboarded device, against lateral movement and remote encryption."]],
        ps: [["Proactive user containment", "Contains a user predicted to be at high risk before the incident escalates."], ["GPO hardening", "Blocks potential Group Policy abuse."], ["Safeboot hardening", "Blocks potential tampering through Safe Mode reboots."]] },
      { id: "mdi", p: "Defender for Identity", k: "On-premises identities", ic: "person_key", sees: "Active Directory: Kerberos, LDAP, replication and sign-ins", artex: "Kerberoasting, DCSync and password spraying",
        acts: [["Disable user", "Disables the account in Active Directory and, for synced or cloud accounts, in Microsoft Entra ID."]] },
      { id: "entra", p: "Microsoft Entra ID", k: "Cloud identities", ic: "p:entra-id", sees: "Sign-ins and their risk, for users and workload identities", artex: "Password spraying, sign-ins from threat actor infrastructure and leaked app secrets",
        acts: [["Revoke user session", "Ends the account’s active sessions."], ["Suspend user in Entra", "Suspends the account in Microsoft Entra ID to prevent further access."]] },
      { id: "mdo", p: "Defender for Office 365", k: "Email and collaboration", ic: "mail", sees: "Email and collaboration tools", artex: "The phishing message that hands an attacker a first account", acts: [] },
      { id: "mdca", p: "Defender for Cloud Apps", k: "SaaS and OAuth apps", ic: "apps", sees: "SaaS and OAuth apps: consents, role grants, Graph and mail access", artex: "Apps granting themselves roles, and suspicious Graph and mail access",
        acts: [["OAuth app compromise", "Takes protective measures on a potentially compromised OAuth app."]] },
      { id: "mdc", p: "Defender for Cloud", k: "Azure workloads", ic: "p:defender-for-cloud", sees: "Azure workloads: Key Vault, Storage, Resource Manager and App Service", artex: "Secret listing in a key vault, and data pulled from storage", acts: [] },
      { id: "sentinel", p: "Microsoft Sentinel", k: "Third-party sources", ic: "p:sentinel", sees: "Third-party and custom sources through data connectors: firewalls, AWS and Okta", artex: "Bursts of web requests in WAF and firewall logs",
        acts: [["Attach deny policy to AWS user", "Revokes the permissions of a compromised AWS IAM user or role.", 1], ["Suspend user in Okta", "Suspends a compromised Okta account.", 1]] }
    ]
  };

  /* Your action: beyond patching. Microsoft fixed CVE-2026-142748 (NemesIIS, ASP.NET on .NET Framework) on 8 December 2026 and
     CVE-2026-105519 (IIS) out of band on 10 December; both are exploited, and Microsoft saw ARTEX in many attacks on the first.
     Each way in closes only when every step it needs is done; the two "hit" ways matter only when the server was attacked before
     the update. Sources: Microsoft Threat Intelligence (11 Dec), MSRC (10 Dec), Microsoft's 2025 post on stolen machine keys. */
  const PATCH = {
    scen: [["clean", "No sign of attack"], ["hit", "Attacked before the update"]],
    steps: [
      { k: "net", ic: "arrow_download", n: "Install the .NET Framework update of 8 December", d: "It fixes NemesIIS, CVE-2026-142748, in ASP.NET." },
      { k: "iis", ic: "arrow_download", n: "Install the IIS update of 10 December", d: "It fixes CVE-2026-105519. One update doesn’t fix the other." },
      { k: "boot", ic: "arrow_clockwise", n: "Restart the server", d: "Restarting IIS or recycling application pools isn’t enough. Both updates can go in before a single restart." },
      { k: "keys", ic: "key", n: "Replace the ASP.NET machine keys", d: "Where compromise is suspected. A web farm needs the same new keys on every server.", hit: 1 },
      { k: "clean", ic: "shield_task", n: "Remove what the attacker left, and rotate secrets", d: "Web shells and other footholds, plus the app secrets and connection strings the attacker could read.", hit: 1 }
    ],
    ways: [
      { k: "asp", ic: "bug", n: "The ASP.NET flaw", id: "CVE-2026-142748", need: ["net", "boot"], open: "Open: an attacker can run code with the application’s permissions, without signing in.", wait: "Update installed, but not in force until the server restarts.", shut: "Closed: the update is in force.", s: ["cve142748", "mti1211"] },
      { k: "iis", ic: "bug", n: "The IIS flaw", id: "CVE-2026-105519", need: ["iis", "boot"], open: "Open: protected pages can be reached without signing in, and depending on the setup, code can run.", wait: "Update installed, but not in force until the server restarts.", shut: "Closed: the update is in force.", s: ["cve105519", "msrcOob"] },
      { k: "keys", ic: "key", n: "Stolen machine keys", need: ["keys"], hit: 1, open: "Open: with the keys, an attacker can make the application accept forged data and run code again, patched or not.", shut: "Closed: the stolen keys no longer work.", s: ["mkeys", "msrcOob"] },
      { k: "foot", ic: "door_arrow_left", n: "Web shells and stolen secrets", need: ["clean"], hit: 1, open: "Open: a web shell or a stolen connection string works without either flaw.", shut: "Closed: footholds removed and secrets rotated. Finish with a full compromise assessment.", s: ["mti1211"] }
    ],
    idle: "Only if the server was attacked. Investigate internet-facing servers before you rule it out."
  };

  /* Your action: if you're already compromised. The order Microsoft's Detection and Response Team (DART) gives for agentic intrusions,
     as summarised in Microsoft's 11 December 2026 post. */
  const RECOVER = [
    { ic: "prohibited", h: "Cut access first", i: [
      "Isolate actively exploited servers and devices: isolation still slows the attacker down.",
      "Agents target the application plane at scale. For every compromised or high-risk app, check its sign-ins, registrations and tokens, and rotate its client secrets.",
      "On servers hit through the ASP.NET or IIS flaws, rotate the machine keys and application secrets."] },
    { ic: "person_key", h: "Take back control of identity", i: [
      "Secure break-glass accounts with phishing-resistant keys.",
      "Enforce Conditional Access: strong MFA for admins, and block legacy authentication and risky sign-ins.",
      "Then revoke every user’s sessions and reset the password of every administrative role holder."] },
    { ic: "lock_closed", h: "Close the doors attackers leave open", i: [
      "Review who has access at the tenant root and billing scopes.",
      "Check access to Azure Key Vault, Storage, Bastion, Arc and Intune.",
      "Remove anything you don’t recognise."] }
  ];

  /* Defend: the six Secure Now initiatives Microsoft pointed to on 11 December 2026, with the Microsoft Learn pages its post links
     for each, and the layers on this page they strengthen (this site's mapping). Initiative names stay in English, as in the portal. */
  const SECURE_NOW = [
    { n: "Modernize authentication", ic: "person_key", lay: ["identity"], p: "Phishing-resistant sign-in for administrators, then for everyone. Block legacy authentication, basic authentication prompts, and risky device code flows and authentication transfers.",
      l: [["Phishing-resistant MFA for administrators", "https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-admin-phish-resistant-mfa"],
        ["Plan phishing-resistant passwordless sign-in", "https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-plan-prerequisites-phishing-resistant-passwordless-authentication"],
        ["Block device code flow and authentication transfer", "https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-authentication-flows"]] },
    { n: "Patching and vulnerability management", ic: "arrow_sync", lay: ["servers", "exposure"], p: "Assess exposure continuously and patch internet-facing and business-critical systems first. Track server update compliance and the vulnerabilities still open.",
      l: [["Azure Update Manager", "https://learn.microsoft.com/en-us/azure/update-manager/overview"],
        ["Vulnerability management in Security Exposure Management", "https://learn.microsoft.com/en-us/security-exposure-management/vulnerability-management-integration"]] },
    { n: "Internet-facing exposure", ic: "globe", lay: ["exposure", "web", "egress"], p: "Find what can be reached from the internet and remove public access you don’t need. Segment networks, put web services behind a WAF, and block malicious outbound connections from endpoints.",
      l: [["External attack surface discovery", "https://learn.microsoft.com/en-us/azure/external-attack-surface-management/overview"],
        ["Network segmentation in Azure", "https://learn.microsoft.com/en-us/security/zero-trust/azure-networking-segmentation"],
        ["Azure Web Application Firewall", "https://learn.microsoft.com/en-us/azure/web-application-firewall/overview"]] },
    { n: "Protect endpoints against threats", ic: "laptop", lay: ["servers"], p: "Onboard every server to Defender for Endpoint and keep Microsoft Defender Antivirus active, with cloud-delivered protection on. Protect Defender’s settings from tampering, and roll out attack surface reduction rules in stages.",
      l: [["Onboard devices to Defender for Endpoint", "https://learn.microsoft.com/en-us/defender-endpoint/onboarding"],
        ["Microsoft Defender Antivirus settings", "https://learn.microsoft.com/en-us/defender-endpoint/configuration-management-reference-microsoft-defender-antivirus"],
        ["Deploy attack surface reduction rules", "https://learn.microsoft.com/en-us/defender-endpoint/attack-surface-reduction-rules-deployment"]] },
    { n: "Protect organizational data in managed applications", ic: "shield_lock", lay: ["identity", "cloud"], p: "Assign app protection policies that stop organisational data being copied, saved or shared, and require them through Conditional Access on supported apps.",
      l: [["App protection policies", "https://learn.microsoft.com/en-us/intune/intune-service/apps/app-protection-policies"],
        ["Require approved apps or app protection", "https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-all-users-approved-app-or-app-protection"]] },
    { n: "Harden delegated consent and app hygiene", ic: "apps", lay: ["apps", "secrets"], p: "Restrict user consent and block new password credentials on apps with baseline security mode. Cap credential lifetimes, move app sign-ins away from stored secrets, and remove unused apps once their owners confirm.",
      l: [["Baseline security mode settings", "https://learn.microsoft.com/en-us/microsoft-365/baseline-security-mode/baseline-security-mode-settings"],
        ["Limit app credential lifetimes", "https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-app-management-policies"],
        ["Move apps away from secrets", "https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/migrate-applications-from-secrets"]] }
  ];

  /* The end of every tab: where the story goes next. One teaser per tab, each answering the question the tab before it raised. */
  const PAGER = {
    overview: "What ARTEX is, how fast it moves and who is using it.",
    agent: "How one goal turns into a team of agents, and the three doors they use.",
    simulate: "Watch an agent run, then race it with Microsoft Security.",
    detect: "What an agent at work looks like in your logs, and how to hunt for it.",
    defend: "Twelve layers that raise the cost of autonomy, mapped to the kill chain.",
    "agentic-soc": "Agents against agents: Microsoft Perception, with people in control.",
    action: "Close every way back in, then your readiness check and 30/60/90-day plan.",
    sources: "Every source with its date, and the disclaimer."
  };

  return { SOURCES, TAKEAWAYS, THEN_NOW, NUMBERS, TIMELINE, ACTORS, COUNTRIES, LOOP, TOOLS, DOORS, CHAIN, DETECTIONS, HUNTS, TELEMETRY, CLOCK, SIGNS, LAYERS, READINESS, PLAN, THIS_WEEK, LEADERSHIP, PERCEPTION, APPENDIX, DISRUPT, RACE, SIGNALS, PAGER, PATCH, RECOVER, SECURE_NOW };
})();
