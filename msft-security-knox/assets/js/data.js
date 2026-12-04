/* Mobile, secured: content. Every fact carries source keys (s: [...]) that resolve to SOURCES; the page shows them as citation chips.
   Public sources only: Samsung Knox documentation and blogs, Samsung Newsroom, Microsoft Learn, Microsoft blogs, Microsoft's public
   Sentinel content on GitHub, government guidance and independent research. Read on 4 Dec 2026. */
window.SITE = (function () {
  "use strict";

  /* Sources. pub = publisher, t = title (kept in English), d = date, u = URL. Microsoft Learn pages are listed in the Learn index. */
  const SOURCES = {
    // Samsung (public)
    kaiDocsHome: { pub: "Samsung Knox Documentation", t: "Knox Asset Intelligence", d: "Updated 17 Oct 2025", u: "https://docs.samsungknox.com/admin/knox-asset-intelligence/" },
    kaiSecurityCenter: { pub: "Samsung Knox Documentation", t: "Security center (Knox Asset Intelligence)", d: "Updated 28 Nov 2024", u: "https://docs.samsungknox.com/admin/knox-asset-intelligence/dashboard/security/security-center/" },
    wpKaiSecurityCenter: { pub: "Samsung Knox Documentation", t: "Knox Asset Intelligence Security Center (Samsung Knox Mobile Security white paper)", d: "Updated 7 Mar 2025", u: "https://docs.samsungknox.com/admin/fundamentals/whitepaper/samsung-knox-mobile-security/kcs-integrations/knox-asset-intelligence-security-center/" },
    knoxBlogSecurityCenter: { pub: "Samsung Knox blog", t: "Get to know the Knox Asset Intelligence Security Center", d: "9 Apr 2024", u: "https://www.samsungknox.com/en/blog/knox-asset-intelligence-security-center" },
    kaiSentinelOverview: { pub: "Samsung Knox Documentation", t: "Overview (Knox Asset Intelligence, SOC enablement, Sentinel)", d: "Updated 6 Aug 2025", u: "https://docs.samsungknox.com/admin/knox-asset-intelligence/dashboard/security/soc-enablement/sentinel/overview/" },
    kaiSentinelConfigSentinel: { pub: "Samsung Knox Documentation", t: "Configure Sentinel", d: "Updated 28 Apr 2025", u: "https://docs.samsungknox.com/admin/knox-asset-intelligence/dashboard/security/soc-enablement/sentinel/configure-sentinel/" },
    kaiSentinelConfigKai: { pub: "Samsung Knox Documentation", t: "Configure Knox Asset Intelligence", d: "Updated 5 Aug 2025", u: "https://docs.samsungknox.com/admin/knox-asset-intelligence/dashboard/security/soc-enablement/sentinel/configure-kai/" },
    kaiEventsList: { pub: "Samsung Knox Documentation", t: "Security events list", d: "Updated 21 Oct 2026", u: "https://docs.samsungknox.com/admin/knox-asset-intelligence/dashboard/security/soc-enablement/sentinel/security-events-list/" },
    kaiSentinelKba1881: { pub: "Samsung Knox Documentation", t: "Unable to integrate Knox Asset Intelligence with Microsoft Sentinel", d: "Updated 23 Sep 2026", u: "https://docs.samsungknox.com/admin/knox-asset-intelligence/kbas/kba-1881-unable-to-integrate-knox-asset-intelligence-with-microsoft-sentinel/" },
    kaiRn2507: { pub: "Samsung Knox Documentation", t: "Knox Asset Intelligence 25.07 release notes", d: "Updated 25 Aug 2025", u: "https://docs.samsungknox.com/admin/knox-asset-intelligence/release-notes/25-07/" },
    wpZeroTrustFramework: { pub: "Samsung Knox Documentation", t: "Knox Zero Trust Framework (Samsung Knox Mobile Security white paper)", d: "Updated 7 Mar 2025", u: "https://docs.samsungknox.com/admin/fundamentals/whitepaper/samsung-knox-mobile-security/system-security/knox-zero-trust-framework/" },
    knoxBlogSentinelGa: { pub: "Samsung Knox blog", t: "Knox Asset Intelligence for Microsoft Sentinel now generally available", d: "18 Sep 2025", u: "https://www.samsungknox.com/en/blog/knox-asset-intelligence-for-microsoft-sentinel-now-generally-available" },
    newsroomAttestation: { pub: "Samsung Global Newsroom", t: "Samsung and Microsoft Unveil First On-Device Attestation Solution for Enterprise", d: "27 Jul 2023", u: "https://news.samsung.com/global/samsung-and-microsoft-unveil-first-on-device-attestation-solution-for-enterprise" },
    knoxBlogAttestationDefault: { pub: "Samsung Knox blog", t: "Elevating device security: Samsung Knox On-Device Attestation now default in Microsoft Intune", d: "11 Jun 2025", u: "https://www.samsungknox.com/en/blog/samsung-knox-on-device-attestation-now-default-in-microsoft-intune" },
    knoxBlogDha: { pub: "Samsung Knox blog", t: "Improve device security with Knox Device Health Attestation", d: "18 Nov 2026", u: "https://www.samsungknox.com/en/blog/what-is-device-health-attestation" },
    wpDha: { pub: "Samsung Knox Documentation", t: "Knox Device Health Attestation (Samsung Knox Mobile Security white paper)", d: "Updated 7 Mar 2025", u: "https://docs.samsungknox.com/admin/fundamentals/whitepaper/samsung-knox-mobile-security/system-security/device-health-attestation/" },
    wpHwSecurity: { pub: "Samsung Knox Documentation", t: "Hardware-Backed Security (Samsung Knox Mobile Security white paper)", d: "Updated 7 Mar 2025", u: "https://docs.samsungknox.com/admin/fundamentals/whitepaper/samsung-knox-mobile-security/system-security/hw-backed-security/" },
    wpTrustedBoot: { pub: "Samsung Knox Documentation", t: "Trusted Boot (Samsung Knox Mobile Security white paper)", d: "Updated 7 Mar 2025", u: "https://docs.samsungknox.com/admin/fundamentals/whitepaper/samsung-knox-mobile-security/system-security/trusted-boot/" },
    wpRkp: { pub: "Samsung Knox Documentation", t: "Real-time Kernel Protection (Samsung Knox Mobile Security white paper)", d: "Updated 7 Mar 2025", u: "https://docs.samsungknox.com/admin/fundamentals/whitepaper/samsung-knox-mobile-security/system-security/real-time-kernel-protection/" },
    wpKnoxVault: { pub: "Samsung Knox Documentation", t: "Knox Vault (Samsung Knox Mobile Security white paper)", d: "Updated 30 Apr 2026", u: "https://docs.samsungknox.com/admin/fundamentals/whitepaper/samsung-knox-mobile-security/system-security/knox-vault/" },
    kpeFaq: { pub: "Samsung Knox Documentation", t: "Knox Platform for Enterprise frequently asked questions", d: "Updated 6 Apr 2026", u: "https://docs.samsungknox.com/admin/knox-platform-for-enterprise/faq/" },
    kspZtna: { pub: "Samsung Knox Documentation", t: "Zero Trust Network Access (Knox Service Plugin, advanced policies)", d: "Updated 21 Apr 2025", u: "https://docs.samsungknox.com/admin/knox-platform-for-enterprise/knox-service-plugin/configure-advanced-policies/zero-trust-network-access/" },
    kspWelcome: { pub: "Samsung Knox Documentation", t: "Knox Service Plugin", d: "Updated 26 Jul 2023", u: "https://docs.samsungknox.com/admin/knox-platform-for-enterprise/knox-service-plugin/welcome/" },
    knoxBlogCisco2024: { pub: "Samsung Knox blog", t: "Strengthening Mobile Security - The Samsung Knox and Cisco Secure Access: Zero Trust Collaboration", d: "9 May 2024", u: "https://www.samsungknox.com/en/blog/samsung-cisco-collaboration" },
    knoxBlogCisco2026: { pub: "Samsung Knox blog", t: "Samsung Knox and Cisco advance Zero Trust Access for mobile", d: "25 Jun 2026", u: "https://www.samsungknox.com/en/blog/samsung-and-cisco-advance-zero-trust-access" },
    kmeFaq: { pub: "Samsung Knox Documentation", t: "Knox Mobile Enrollment frequently asked questions", d: "Updated 17 Mar 2026", u: "https://docs.samsungknox.com/admin/knox-mobile-enrollment/faq/" },
    kmeHome: { pub: "Samsung Knox Documentation", t: "Knox Mobile Enrollment", d: "Updated 17 Jul 2025", u: "https://docs.samsungknox.com/admin/knox-mobile-enrollment/" },
    kapCreateAccount: { pub: "Samsung Knox Documentation", t: "Step 1 — Create a Samsung Knox account", d: "Updated 21 Sep 2026", u: "https://docs.samsungknox.com/admin/knox-admin-portal/get-started/step-1-create-a-samsung-knox-account/" },
    knoxSuitePlans: { pub: "Samsung Knox Documentation", t: "Knox Suite Plans and other licenses", d: "Updated 21 Sep 2026", u: "https://docs.samsungknox.com/admin/fundamentals/knox-licensing/knox-suite-plans-and-other-licenses/" },
    knoxZeroTrustPage: { pub: "Samsung Knox", t: "Zero Trust: Trust nothing. Verify everything.", d: "Read 4 Dec 2026", u: "https://www.samsungknox.com/en/zero-trust" },
    smsScope: { pub: "Samsung Mobile Security", t: "Security Updates: Scope", d: "Read 4 Dec 2026", u: "https://security.samsungmobile.com/workScope.smsb" },
    // Partner
    ciscoZtaSamsung: { pub: "Cisco", t: "Set up the Zero Trust Access App for Android on Samsung Devices", d: "Updated 18 Nov 2026", u: "https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-gov/secure-access-for-government/manage-client-based-zero-trust-access-mobile-devices/set_up_the_zero_trust_access_app_for_android_on_samsung_devices.html" },
    // Microsoft (public)
    mtcSentinelBlog: { pub: "Microsoft Tech Community", t: "Enhance mobile security with the Samsung Knox solution for Microsoft Sentinel", d: "28 Apr 2025", u: "https://techcommunity.microsoft.com/blog/microsoftsentinelblog/enhance-mobile-security-with-the-samsung-knox-solution-for-microsoft-sentinel/4408073" },
    mtcIntuneAttestation: { pub: "Microsoft Tech Community", t: "Hardware-backed device attestation powers mobile workers", d: "27 Jul 2023", u: "https://techcommunity.microsoft.com/blog/microsoftintuneblog/hardware-backed-device-attestation-powers-mobile-workers/3881209" },
    intuneBlogJune2025: { pub: "Microsoft Tech Community", t: "What’s new in Microsoft Intune: June 2025", d: "26 Jun 2025", u: "https://techcommunity.microsoft.com/blog/microsoftintuneblog/what%E2%80%99s-new-in-microsoft-intune-june-2025/4426822" },
    mddr25: { pub: "Microsoft", t: "Microsoft Digital Defense Report 2025", d: "16 Oct 2025", u: "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/security/Microsoft-Digital-Defense-Report-2025.pdf" },
    // Microsoft Sentinel solution on GitHub (public)
    ghKaiSolution: { pub: "Microsoft Sentinel on GitHub", t: "Samsung Knox Asset Intelligence solution, version 3.0.4", d: "Updated 16 Oct 2026", u: "https://github.com/Azure/Azure-Sentinel/tree/master/Solutions/Samsung%20Knox%20Asset%20Intelligence" },
    ghKaiRules: { pub: "Microsoft Sentinel on GitHub", t: "Samsung Knox Asset Intelligence: analytic rule templates", d: "Read 4 Dec 2026", u: "https://github.com/Azure/Azure-Sentinel/tree/master/Solutions/Samsung%20Knox%20Asset%20Intelligence/Analytic%20Rules" },
    ghKaiConnector: { pub: "Microsoft Sentinel on GitHub", t: "Samsung Knox Asset Intelligence: data connector definition", d: "Read 4 Dec 2026", u: "https://github.com/Azure/Azure-Sentinel/blob/master/Solutions/Samsung%20Knox%20Asset%20Intelligence/Data%20Connectors/Template_Samsung.json" },
    ghKaiTables: { pub: "Microsoft Sentinel on GitHub", t: "Samsung Knox Asset Intelligence: custom table definitions", d: "Read 4 Dec 2026", u: "https://github.com/Azure/Azure-Sentinel/tree/master/Solutions/Samsung%20Knox%20Asset%20Intelligence/CustomTables" },
    // Government guidance
    cisaKev21042: { pub: "CISA", t: "CISA Adds One Known Exploited Vulnerability to Catalog", d: "10 Nov 2025", u: "https://www.cisa.gov/news-events/alerts/2025/11/10/cisa-adds-one-known-exploited-vulnerability-catalog" },
    nist800124: { pub: "NIST", t: "SP 800-124 Rev. 2, Guidelines for Managing the Security of Mobile Devices in the Enterprise", d: "May 2023", u: "https://csrc.nist.gov/pubs/sp/800/124/r2/final" },
    csaEfp: { pub: "Cyber Security Agency of Singapore", t: "Google partners with the Cyber Security Agency of Singapore to pilot a new enhanced security feature to better protect Android mobile users from scams", d: "7 Feb 2024", u: "https://www.csa.gov.sg/news-events/press-releases/google-partners-with-the-cyber-security-agency-of-singapore-to-pilot-a-new-enhanced-security-feature-to-better-protect-android-mobile-users-from-scams/" },
    csaScl2425: { pub: "Cyber Security Agency of Singapore", t: "Singapore Cyber Landscape 2024/2025", d: "3 Sep 2025", u: "https://www.csa.gov.sg/resources/publications/singapore-cyber-landscape-2024-2025/" },
    csaScl2526: { pub: "Cyber Security Agency of Singapore", t: "Singapore Cyber Landscape 2025/2026", d: "30 Jun 2026", u: "https://www.csa.gov.sg/resources/publications/singapore-cyber-landscape-2025-2026/" },
    // Independent research
    unit42Landfall: { pub: "Palo Alto Networks Unit 42", t: "LANDFALL: New Commercial-Grade Android Spyware in Exploit Chain Targeting Samsung Devices", d: "7 Nov 2025", u: "https://unit42.paloaltonetworks.com/landfall-is-new-commercial-grade-android-spyware/" },
    gtigZeroDay2025: { pub: "Google Threat Intelligence Group", t: "Look What You Made Us Patch: 2025 Zero-Days in Review", d: "6 Mar 2026", u: "https://cloud.google.com/blog/topics/threat-intelligence/2025-zero-day-review" },
    verizonMsi25: { pub: "Verizon Business", t: "2025 Mobile Security Index", d: "22 Oct 2025", u: "https://www.verizon.com/business/resources/T14c/reports/2025-mobile-security-index.pdf" },
    zimGmtr25: { pub: "Zimperium", t: "2025 Global Mobile Threat Report", d: "28 Apr 2025", u: "https://zimperium.com/hubfs/Reports/2025%20Global%20Mobile%20Threat%20Report.pdf" },
    zimGmtr26: { pub: "Zimperium", t: "Global Mobile Threat Report 2026", d: "29 Jul 2026", u: "https://lp.zimperium.com/hubfs/MAPS_MTD/REPORT/GEN/Global%20Mobile%20Threat%20Report%202026.pdf" },
    // Microsoft Learn
    learnKme: { pub: "Microsoft Learn", t: "Automatically enroll devices with Samsung Knox Mobile Enrollment", d: "Updated 12 Nov 2026", u: "https://learn.microsoft.com/en-us/intune/device-enrollment/android/setup-samsung-knox-mobile" },
    intuneEnrollDevices: { pub: "Microsoft Learn", t: "Step 5 – Enroll devices in Microsoft Intune", d: "Updated 29 Apr 2026", u: "https://learn.microsoft.com/en-us/intune/device-enrollment/enroll-devices" },
    intuneAppAndroid: { pub: "Microsoft Learn", t: "Android App Protection Policy Settings in Microsoft Intune", d: "Updated 14 Apr 2026", u: "https://learn.microsoft.com/en-us/intune/app-management/protection/ref-settings-android" },
    intuneDpf: { pub: "Microsoft Learn", t: "Data protection framework using app protection policies", d: "Updated 16 Nov 2026", u: "https://learn.microsoft.com/en-us/intune/app-management/protection/data-protection-framework" },
    intuneAppProtectionOverview: { pub: "Microsoft Learn", t: "App Protection Policies Overview", d: "Updated 14 Apr 2026", u: "https://learn.microsoft.com/en-us/intune/app-management/protection/overview" },
    intuneComplianceAE: { pub: "Microsoft Learn", t: "Device compliance settings for Android Enterprise in Intune", d: "Updated 18 Jun 2026", u: "https://learn.microsoft.com/en-us/intune/device-security/compliance/ref-android-enterprise-settings" },
    learnAeRestrict: { pub: "Microsoft Learn", t: "Android template device settings list to restrict features using Intune", d: "Updated 12 Nov 2026", u: "https://learn.microsoft.com/en-us/intune/device-configuration/templates/ref-device-restrictions-android-enterprise" },
    intuneOemConfig: { pub: "Microsoft Learn", t: "Use and manage Android Enterprise devices with OEMConfig in Microsoft Intune", d: "Updated 11 Nov 2026", u: "https://learn.microsoft.com/en-us/intune/device-configuration/templates/configure-oemconfig-android" },
    intuneKnoxEfota: { pub: "Microsoft Learn", t: "Samsung Knox E-FOTA integration with Microsoft Intune", d: "Updated 16 Oct 2026", u: "https://learn.microsoft.com/en-us/intune/device-updates/android/setup-samsung-knox" },
    intuneWhatsNew: { pub: "Microsoft Learn", t: "What's new in Microsoft Intune", d: "Updated 30 Nov 2026", u: "https://learn.microsoft.com/en-us/intune/whats-new/" },
    intuneLicenses: { pub: "Microsoft Learn", t: "Microsoft Intune licensing", d: "Updated 6 Aug 2026", u: "https://learn.microsoft.com/en-us/intune/fundamentals/licensing" },
    m365BizSecurity: { pub: "Microsoft Learn", t: "Microsoft 365 for business security overview", d: "Updated 19 Dec 2025", u: "https://learn.microsoft.com/en-us/microsoft-365/admin/security-and-compliance/m365b-security-overview" },
    intuneMonitor: { pub: "Microsoft Learn", t: "Send Intune log data to Azure Storage, Event Hubs, or Log Analytics", d: "Read 4 Dec 2026", u: "https://learn.microsoft.com/en-us/intune/governance/integrate-azure-monitor" },
    intuneWipeCorp: { pub: "Microsoft Learn", t: "How to wipe only corporate data from Intune-managed apps", d: "Read 4 Dec 2026", u: "https://learn.microsoft.com/en-us/intune/app-management/protection/wipe-corporate-data" },
    intuneActions: { pub: "Microsoft Learn", t: "Device Actions - Wipe, Lock, Locate, and More", d: "Updated 16 Sep 2026", u: "https://learn.microsoft.com/en-us/intune/device-management/actions/" },
    entraCaGrant: { pub: "Microsoft Learn", t: "Conditional Access: Grant", d: "Updated 17 Nov 2026", u: "https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-grant" },
    entraCaOverview: { pub: "Microsoft Learn", t: "What is Conditional Access?", d: "Updated 27 Apr 2026", u: "https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview" },
    entraPrivateAccess: { pub: "Microsoft Learn", t: "Learn about Microsoft Entra Private Access", d: "Updated 12 Mar 2026", u: "https://learn.microsoft.com/en-us/entra/global-secure-access/concept-private-access" },
    entraGsaAndroid: { pub: "Microsoft Learn", t: "Install the Global Secure Access client for Android", d: "Updated 17 Apr 2026", u: "https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-install-android-client" },
    entraGsaOverview: { pub: "Microsoft Learn", t: "What is Global Secure Access?", d: "Updated 15 Apr 2026", u: "https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access" },
    mdeMtd: { pub: "Microsoft Learn", t: "Microsoft Defender for Endpoint mobile threat defense on Android and iOS", d: "Updated 15 Sep 2026", u: "https://learn.microsoft.com/en-us/defender-endpoint/mtd" },
    mdeAndroidMam: { pub: "Microsoft Learn", t: "Configure Microsoft Defender for Endpoint on Android using mobile application management", d: "Updated 15 Oct 2026", u: "https://learn.microsoft.com/en-us/defender-endpoint/android-configure-mam" },
    sentinelLogsIngestion: { pub: "Microsoft Learn", t: "Logs Ingestion API in Azure Monitor", d: "Updated 19 Nov 2026", u: "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/logs-ingestion-api-overview" },
    sentinelConnectorRef: { pub: "Microsoft Learn", t: "Find your Microsoft Sentinel data connector", d: "Updated 28 Jun 2026", u: "https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference" },
    sentinelDefenderPortal: { pub: "Microsoft Learn", t: "Microsoft Sentinel in the Microsoft Defender portal", d: "Updated 17 Nov 2026", u: "https://learn.microsoft.com/en-us/azure/sentinel/microsoft-sentinel-defender-portal" },
    learnAhSentinel: { pub: "Microsoft Learn", t: "Advanced hunting with Microsoft Sentinel data in Microsoft Defender portal", d: "Read 4 Dec 2026", u: "https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-microsoft-defender" },
    sentinelAutomationRules: { pub: "Microsoft Learn", t: "Automate threat response in Microsoft Sentinel with automation rules", d: "Read 4 Dec 2026", u: "https://learn.microsoft.com/en-us/azure/sentinel/automate-incident-handling-with-automation-rules" },
    sentinelBilling: { pub: "Microsoft Learn", t: "Plan costs and understand Microsoft Sentinel pricing and billing", d: "Updated 6 May 2026", u: "https://learn.microsoft.com/en-us/azure/sentinel/billing" },
    sentinelAnalytics: { pub: "Microsoft Learn", t: "Threat detection in Microsoft Sentinel", d: "Updated 14 May 2026", u: "https://learn.microsoft.com/en-us/azure/sentinel/threat-detection" },
    sentinelAutomation: { pub: "Microsoft Learn", t: "Automation in Microsoft Sentinel: Security orchestration, automation, and response (SOAR)", d: "Updated 28 Jun 2026", u: "https://learn.microsoft.com/en-us/azure/sentinel/automation/automation" },
    ztOverview: { pub: "Microsoft Learn", t: "Zero Trust as a security foundation", d: "Updated 15 Nov 2026", u: "https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview" },
    ztEndpoints: { pub: "Microsoft Learn", t: "Secure endpoints with Zero Trust", d: "Updated 4 Nov 2026", u: "https://learn.microsoft.com/en-us/security/zero-trust/deploy/endpoints" }
  };

  // Short labels for citation chips (kept in English).
  const SHORT = {
    kaiDocsHome: "Knox docs: KAI", kaiSecurityCenter: "Knox docs: Security center", wpKaiSecurityCenter: "Knox white paper: Security Center",
    knoxBlogSecurityCenter: "Knox blog, Apr 2024", kaiSentinelOverview: "Knox docs: Sentinel", kaiSentinelConfigSentinel: "Knox docs: configure Sentinel",
    kaiSentinelConfigKai: "Knox docs: configure KAI", kaiEventsList: "Knox docs: events list", kaiSentinelKba1881: "Knox KBA-1881",
    kaiRn2507: "KAI 25.07 notes", wpZeroTrustFramework: "Knox white paper: Zero Trust Framework", knoxBlogSentinelGa: "Knox blog, Sep 2025",
    newsroomAttestation: "Samsung Newsroom, 2023", knoxBlogAttestationDefault: "Knox blog, Jun 2025", knoxBlogDha: "Knox blog, Nov 2026", wpDha: "Knox white paper: attestation",
    wpHwSecurity: "Knox white paper: hardware", wpTrustedBoot: "Knox white paper: Trusted Boot", wpRkp: "Knox white paper: RKP",
    wpKnoxVault: "Knox white paper: Knox Vault", kpeFaq: "Knox docs: KPE FAQ", kspZtna: "Knox docs: ZTNA", kspWelcome: "Knox docs: KSP",
    knoxBlogCisco2024: "Knox blog, May 2024", knoxBlogCisco2026: "Knox blog, Jun 2026", kmeFaq: "Knox docs: KME FAQ", kmeHome: "Knox docs: KME",
    kapCreateAccount: "Knox docs: Knox account", knoxSuitePlans: "Knox docs: Knox Suite plans", knoxZeroTrustPage: "Samsung Knox: Zero Trust",
    smsScope: "Samsung Mobile Security", ciscoZtaSamsung: "Cisco docs",
    mtcSentinelBlog: "Microsoft Sentinel blog", mtcIntuneAttestation: "Microsoft Intune blog, 2023", intuneBlogJune2025: "Microsoft Intune blog, Jun 2025",
    mddr25: "MDDR 2025", ghKaiSolution: "GitHub: solution", ghKaiRules: "GitHub: analytic rules", ghKaiConnector: "GitHub: data connector",
    ghKaiTables: "GitHub: tables", cisaKev21042: "CISA KEV", nist800124: "NIST SP 800-124", csaEfp: "CSA and Google", csaScl2425: "CSA, SCL 2024/25",
    csaScl2526: "CSA, SCL 2025/26", unit42Landfall: "Unit 42", gtigZeroDay2025: "Google GTIG", verizonMsi25: "Verizon MSI 2025",
    zimGmtr25: "Zimperium 2025", zimGmtr26: "Zimperium 2026",
    learnKme: "Learn: Knox Mobile Enrollment", intuneEnrollDevices: "Learn: enroll devices", intuneAppAndroid: "Learn: app protection settings",
    intuneDpf: "Learn: data protection framework", intuneAppProtectionOverview: "Learn: app protection", intuneComplianceAE: "Learn: compliance settings",
    learnAeRestrict: "Learn: device restrictions", intuneOemConfig: "Learn: OEMConfig", intuneKnoxEfota: "Learn: Knox E-FOTA",
    intuneWhatsNew: "Learn: What’s new in Intune", intuneLicenses: "Learn: Intune licensing", m365BizSecurity: "Learn: Business Premium",
    intuneMonitor: "Learn: Intune logs", intuneWipeCorp: "Learn: selective wipe", intuneActions: "Learn: device actions",
    entraCaGrant: "Learn: grant controls", entraCaOverview: "Learn: Conditional Access", entraPrivateAccess: "Learn: Private Access",
    entraGsaAndroid: "Learn: client for Android", entraGsaOverview: "Learn: Global Secure Access", mdeMtd: "Learn: Defender on Android",
    mdeAndroidMam: "Learn: Defender with MAM", sentinelLogsIngestion: "Learn: Logs Ingestion API", sentinelConnectorRef: "Learn: Sentinel connectors",
    sentinelDefenderPortal: "Learn: Sentinel in Defender", learnAhSentinel: "Learn: advanced hunting", sentinelAutomationRules: "Learn: automation rules", sentinelBilling: "Learn: Sentinel billing", sentinelAnalytics: "Learn: analytics rules",
    sentinelAutomation: "Learn: Sentinel automation", ztOverview: "Learn: Zero Trust", ztEndpoints: "Learn: Zero Trust endpoints"
  };

  // Source list on the Sources tab (Learn pages go to the Learn index).
  const SOURCE_GROUPS = [
    ["Samsung (public)", ["knoxZeroTrustPage", "newsroomAttestation", "knoxBlogAttestationDefault", "knoxBlogDha", "knoxBlogSecurityCenter", "knoxBlogSentinelGa", "knoxBlogCisco2024", "knoxBlogCisco2026",
      "kaiDocsHome", "kaiSecurityCenter", "kaiSentinelOverview", "kaiSentinelConfigSentinel", "kaiSentinelConfigKai", "kaiEventsList", "kaiSentinelKba1881", "kaiRn2507",
      "kmeHome", "kmeFaq", "kapCreateAccount", "kpeFaq", "kspWelcome", "kspZtna", "knoxSuitePlans",
      "wpDha", "wpHwSecurity", "wpTrustedBoot", "wpRkp", "wpKnoxVault", "wpKaiSecurityCenter", "wpZeroTrustFramework", "smsScope"]],
    ["Microsoft (public)", ["mtcIntuneAttestation", "intuneBlogJune2025", "mtcSentinelBlog", "mddr25"]],
    ["Microsoft Sentinel solution on GitHub", ["ghKaiSolution", "ghKaiConnector", "ghKaiTables", "ghKaiRules"]],
    ["Partner documentation", ["ciscoZtaSamsung"]],
    ["Government sources", ["nist800124", "cisaKev21042", "csaEfp", "csaScl2425", "csaScl2526"]],
    ["Independent research", ["verizonMsi25", "zimGmtr25", "zimGmtr26", "unit42Landfall", "gtigZeroDay2025"]]
  ];
  const LEARN_CATS = [
    { k: "intune", n: "Microsoft Intune", d: "Enrollment, app protection, compliance and device actions", ic: "p:intune" },
    { k: "entra", n: "Microsoft Entra", d: "Conditional Access and Global Secure Access", ic: "p:entra-id" },
    { k: "sentinel", n: "Microsoft Sentinel", d: "Connectors, analytics, automation and billing", ic: "p:sentinel" },
    { k: "azure", n: "Azure Monitor", d: "Logs Ingestion API behind the Knox connector", ic: "p:monitor" },
    { k: "defender", n: "Microsoft Defender", d: "Mobile threat defense on Android and advanced hunting", ic: "shield_checkmark" },
    { k: "m365", n: "Microsoft 365", d: "Plans that include Intune", ic: "certificate" },
    { k: "zt", n: "Zero Trust guidance", d: "Microsoft’s deployment guidance", ic: "shield_lock" },
    { k: "other", n: "Other Microsoft Learn pages", d: "", ic: "document_text" }
  ];
  const LEARN_RULES = [
    ["sentinel", "/sentinel(/|$)"], ["intune", "/intune(/|$)"], ["entra", "/entra/"], ["azure", "/azure-monitor/"],
    ["defender", "/defender-endpoint/|/defender-xdr/"], ["m365", "/microsoft-365/"], ["zt", "/zero-trust/"]
  ];
  const LEARN_MORE = [
    ["Microsoft Intune documentation", "Start here", "https://learn.microsoft.com/intune/", "p:intune"],
    ["Microsoft Sentinel documentation", "Start here", "https://learn.microsoft.com/azure/sentinel/", "p:sentinel"]
  ];

  /* ---------- Overview ---------- */
  const BREACH = {
    acts: [
      { t: "Day 1", ic: "chat", h: "A link in a chat", p: "A message in a chat app, from someone posing as a colleague, asks a project manager to open a link on her work phone. She taps it.", ps: ["mddr25"],
        v: "80%", l: "of organisations surveyed saw mobile phishing attempts aimed at their employees.", pg: "9", s: ["verizonMsi25"],
        loot: "A tap on the attacker’s link",
        stop: { n: "Knox Suspicious URL Detection, then a Sentinel incident", p: "On managed Galaxy devices, Knox checks links on the device itself, including SMS and QR-code phishing. The event reaches Microsoft Sentinel, where the rule Samsung Knox - Suspicious URL Accessed Events opens an incident.", s: ["wpZeroTrustFramework", "ghKaiRules"] } },
      { t: "Day 1", ic: "apps_add_in", h: "An app from outside the store", p: "The page says her chat app needs an update and offers a download from outside Google Play. Nothing on the phone stops the install.", ps: ["csaEfp"],
        v: "22%", l: "of Android devices had apps sideloaded from outside official app stores.", pg: "8", s: ["zimGmtr26"],
        loot: "An unvetted app on a work phone",
        stop: { n: "Keep unknown sources closed with Intune", p: "On corporate-owned devices, don’t set Allow installation from unknown sources to Allow; on personal devices with a work profile, block installs from unknown sources in the personal profile. Knox also records where each app came from.", s: ["learnAeRestrict", "kaiEventsList"] } },
      { t: "Day 2", ic: "screenshot", h: "The app starts watching", p: "The new app asks for powerful permissions. Once she agrees, it can capture the screen and what she types, including work mail and chats.", ps: ["nist800124"],
        v: "Nearly 1 in 10", l: "devices now carry spyware, more than four times as many as before.", pg: "3", s: ["zimGmtr26"],
        loot: "What appears on her screen and what she types",
        stop: { n: "Sentinel connects the three events", p: "The rule Samsung Knox - Potential Multistage Attack Detected links a suspicious link, an app installed from another source and that app gaining screen or key input capture on the same phone. It adds the Intune device and user when Intune logs are in the same workspace.", s: ["ghKaiRules", "intuneMonitor"] } },
      { t: "Day 5", ic: "patch", h: "Months behind on updates", p: "Her phone is several months behind on security updates. In public reporting, spyware hidden in image files abused a flaw in a Samsung image library for months before the April 2025 update fixed it; CISA later listed the flaw as known exploited.", ps: ["unit42Landfall", "cisaKev21042"],
        v: "Over 50%", l: "of mobile devices run outdated OS versions at any point in the year.", pg: "2", s: ["zimGmtr25"],
        loot: "A known, exploited flaw that was never patched",
        stop: { n: "Patch levels you can see and enforce", p: "The Knox Asset Intelligence Security Center shows which devices miss the latest security patch level and which have known vulnerabilities. Intune enforces a floor with Minimum security patch level in compliance policies and Min patch version in app protection policies.", s: ["kaiSecurityCenter", "intuneComplianceAE", "intuneAppAndroid"] } },
      { t: "Day 6", ic: "shield_dismiss", h: "A tampered phone, still trusted", p: "To stay on the phone, the attacker’s tools tamper with the system. Nothing checks the device’s integrity, so Outlook and Teams keep opening work data.", ps: ["nist800124"],
        v: "45%", l: "of organisations that had a mobile-related security incident reported data loss.", pg: "12", s: ["verizonMsi25"],
        loot: "Stored work mail, files and chats",
        stop: { n: "Samsung Knox device attestation", p: "An Intune app protection policy runs a hardware-backed integrity check on the device before a work app opens. A tampered device fails, and the policy blocks access or wipes the work data from the app.", s: ["intuneAppAndroid", "knoxBlogDha"] } },
      { t: "Day 9", ic: "eye_off", h: "The SOC never hears about it", p: "Laptops send their alerts to the SOC; the phone sends nothing. The breach surfaces weeks later, somewhere else.",
        v: "91%", l: "of organisations are confident that misuse of mobile devices would be spotted quickly.", pg: "11", s: ["verizonMsi25"],
        loot: "Time, with no one looking",
        stop: { n: "Knox events in Microsoft Sentinel", p: "Knox Asset Intelligence sends security events from Galaxy devices to Microsoft Sentinel, next to the identity, endpoint and cloud signals the SOC already watches, with analytic rule templates and a workbook ready to use.", s: ["kaiSentinelOverview", "ghKaiSolution"] } }
    ],
    next: { t: "What’s next", ic: "arrow_trending", h: "And mobile attacks keep growing", p: "Three more findings to keep on your radar.",
      i: [
        { ic: "arrow_trending", v: "85%", l: "of organisations surveyed say mobile device attacks are on the rise.", pg: "6", s: ["verizonMsi25"] },
        { ic: "bug", v: "15", l: "mobile OS zero-days were exploited in the wild in 2025, up from 9 in 2024.", s: ["gtigZeroDay2025"] },
        { ic: "chat", v: "258%", l: "rise in messaging-app impersonation, as lures move away from email.", pg: "7", s: ["zimGmtr26"] }
      ],
      sum: "Six moves, six chances to stop it",
      cta: [{ ic: "play", t: "Run the simulation", href: "#simulate", primary: true }, { ic: "shield_keyhole", t: "See how attestation works", href: "#attest" }] }
  };

  const PILLARS = [
    { ic: "shield_keyhole", n: "With Microsoft Intune", h: "On-device attestation", p: "A hardware-backed check on the Galaxy device confirms it hasn’t been tampered with before Intune-protected apps open work data. It works on company-owned and personal devices, with no additional Intune licensing.", s: ["newsroomAttestation", "mtcIntuneAttestation"], go: ["#attest", "Attest"] },
    { ic: "globe_shield", n: "With Cisco Secure Access", h: "Zero Trust network access", p: "Knox lets the Cisco client open single private apps instead of a whole network, on managed devices with Android 14 or later and on unmanaged ones with Android 15 or later.", s: ["kspZtna", "knoxBlogCisco2024"], go: ["#attest-ztna", "Network access"] },
    { ic: "data_bar_vertical", n: "With Knox Asset Intelligence", h: "Security Center visibility", p: "One dashboard shows which devices miss the latest security patch, which have known vulnerabilities and which failed Knox attestation.", s: ["kaiSecurityCenter"], go: ["#see", "Security Center"] },
    { ic: "p:sentinel", n: "With Microsoft Sentinel", h: "Security events in the SOC", p: "Security events from Galaxy devices flow into Microsoft Sentinel, so analysts can correlate mobile threats with identity, endpoint and cloud signals.", s: ["kaiSentinelOverview", "knoxBlogSentinelGa"], go: ["#see-sentinel", "Into the SOC"] }
  ];

  const CARDS = [
    { ic: "phone_checkmark", h: "Trust is checked on the device", p: "Galaxy devices carry a hardware root of trust. Knox attestation proves on the device that nothing has been tampered with, and Intune turns that proof into an access decision.", s: ["wpDha", "intuneAppAndroid"] },
    { ic: "eye", h: "Phones belong in the SOC", p: "80% of organisations surveyed saw mobile phishing aimed at their employees. Knox Asset Intelligence brings Galaxy security events into Microsoft Sentinel, where the SOC already works.", s: ["verizonMsi25", "kaiSentinelOverview"] },
    { ic: "rocket", h: "Start with what you have", p: "Knox Mobile Enrollment and the Knox Platform for Enterprise Premium licence are free, and attestation needs no additional Intune licensing. Knox Asset Intelligence needs a Knox Suite – Enterprise Plan or its own licence.", s: ["kmeFaq", "kpeFaq", "mtcIntuneAttestation", "kaiDocsHome"] }
  ];

  const NUMBERS = [
    { ic: "person", v: 70, unit: "%", l: "of mobile devices impacted by an attack were personal, not corporate-issued.", pg: "21", s: ["verizonMsi25"] },
    { ic: "shield_task", v: 4, unit: "%", l: "of organisations use all eight recommended mobile controls; they were half as likely to report downtime.", pg: "18", s: ["verizonMsi25"] },
    { ic: "phone_update", v: 36, unit: "%", l: "of people surveyed in Singapore update their mobile devices immediately.", pg: "40", s: ["csaScl2526"] },
    { ic: "prohibited", v: 1600000, l: "installs of potentially malicious apps blocked on 370,000 devices in Singapore’s Android pilot.", pg: "80", s: ["csaScl2425"] }
  ];

  /* ---------- How it works ---------- */
  const FLOW = [
    { ic: "developer_board", n: "Samsung Knox", h: "Trust in the hardware", p: "Keys fused at the factory, Trusted Boot and Knox Vault anchor the device’s integrity in hardware.", s: ["wpHwSecurity"], sig: "Signal: Knox Warranty Bit" },
    { ic: "phone_link_setup", n: "Knox Mobile Enrollment", h: "Enroll out of the box", p: "A new device enrolls in Intune the first time it powers on.", s: ["learnKme"], sig: "Signal: enrolled devices" },
    { ic: "shield_keyhole", n: "Knox attestation", h: "Prove integrity", p: "A hardware-backed check on the device shows whether it’s still unmodified.", s: ["wpDha"], sig: "Signal: attestation result" },
    { ic: "p:intune", n: "Microsoft Intune", h: "Apply policy", p: "App protection and compliance policies act on the result: warn, block or wipe work data.", s: ["intuneAppAndroid"], sig: "Signal: compliance state" },
    { ic: "p:conditional-access", n: "Conditional Access", h: "Decide access", p: "Only protected apps or compliant devices reach work data.", s: ["entraCaGrant"], sig: "Signal: sign-in logs" },
    { ic: "p:sentinel", n: "Microsoft Sentinel", h: "Detect and respond", p: "Knox Asset Intelligence sends device security events to the SOC, where analytic rules raise incidents.", s: ["kaiSentinelOverview"], sig: "Signal: incidents" }
  ];

  const HOWSEE = { label: "Two paths from one device", modes: [
    { k: "access", n: "The access path", d: "Each time a work app signs in and opens, the device has to prove its health before work data flows.", steps: [
      { ic: "phone", h: "A work app signs in", p: "The user opens Outlook or Teams on a Galaxy device. The app carries an Intune app protection policy, delivered through the Company Portal.", s: ["intuneAppProtectionOverview"] },
      { ic: "p:conditional-access", h: "Conditional Access checks the grant", p: "Microsoft Entra lets the sign-in through only from an app with an app protection policy, or from a device marked compliant.", s: ["entraCaGrant"] },
      { ic: "shield_keyhole", h: "Knox attests the device", p: "On the device, Knox uses hardware-backed keys to check that the device hasn’t been tampered with, without needing a network connection.", s: ["mtcIntuneAttestation", "wpDha"] },
      { ic: "p:intune", h: "Intune acts on the result", p: "If the check fails, the app protection policy warns the user, blocks access or wipes the work data from the app.", s: ["intuneAppAndroid"] },
      { ic: "mail", h: "Work data opens", p: "Only then do mail, files and chats load, inside the protected app.", s: ["intuneAppProtectionOverview"] }
    ] },
    { k: "telemetry", n: "The telemetry path", d: "Security events recorded on the device travel to Microsoft Sentinel, where the SOC already works.", steps: [
      { ic: "document_lock", h: "Knox records an event", p: "The Knox security log on the device records events such as a suspicious link or an app gaining screen capture. A privacy filter applies as events are written.", s: ["wpZeroTrustFramework", "kaiEventsList"] },
      { ic: "cloud_sync", h: "Knox Asset Intelligence passes it on", p: "The device sends the event to Knox Asset Intelligence, which passes it through without storing it. High-severity events go in real time; low-severity ones are batched hourly.", s: ["wpKaiSecurityCenter", "wpZeroTrustFramework"] },
      { ic: "arrow_upload", h: "The Logs Ingestion API takes it in", p: "An app registration with the Monitoring Metrics Publisher role sends it through a data collection rule into your Log Analytics workspace.", s: ["kaiSentinelConfigSentinel", "sentinelLogsIngestion"] },
      { ic: "database", h: "It lands in a Knox table", p: "Each event lands in one of six custom tables, such as Samsung_Knox_User_CL.", s: ["ghKaiConnector"] },
      { ic: "p:sentinel", h: "A rule raises an incident", p: "Analytic rules from the solution turn the events into incidents for the SOC to triage.", s: ["ghKaiRules", "sentinelAnalytics"] }
    ] }
  ] };

  const HW = [
    { ic: "developer_board", n: "Hardware root of trust", h: "Keys fused at the factory", p: "The public half of Samsung’s Secure Boot key is fused into the hardware when the device is made, and a device-unique hardware key binds data to the device.", s: ["wpHwSecurity"] },
    { ic: "lock_shield", n: "Trusted Boot", h: "A measured boot chain", p: "Secure Boot checks signatures. Trusted Boot also measures the bootloader, kernel and platform build, so an old version that is signed but vulnerable is caught too.", s: ["wpTrustedBoot"] },
    { ic: "shield_dismiss", n: "Knox Warranty Bit", h: "A permanent tamper record", p: "A one-time e-fuse permanently marks a device that ran a non-approved configuration. Afterwards, device-bound keys and Knox features such as a work profile stop working.", s: ["wpHwSecurity"] },
    { ic: "vault", n: "Knox Vault", h: "A separate secure subsystem", p: "Its own processor, memory and storage hold keys such as the attestation key and resist probing and fault attacks. Knox Vault arrived with the Galaxy S21.", s: ["wpKnoxVault"] },
    { ic: "shield_checkmark", n: "Real-time Kernel Protection", h: "Guards the running kernel", p: "A monitor in an isolated environment controls memory management and inspects critical kernel actions. It’s on by default on Knox devices.", s: ["wpRkp"] },
    { ic: "arrow_counterclockwise", n: "Rollback prevention", h: "No way back to old firmware", p: "Fuses record the minimum approved bootloader version, which blocks downgrades to vulnerable firmware.", s: ["wpHwSecurity"] }
  ];

  const STAGES = [
    { ic: "phone_link_setup", n: "Enroll", sub: "Knox Mobile Enrollment", x: "New Galaxy devices enroll in Intune at first boot, as fully managed, dedicated or corporate-owned with a work profile.",
      see: ["Devices your reseller uploaded, in the Knox Admin Portal", "Enrollment status in Intune"], help: ["A Knox Mobile Enrollment profile with Intune as the EMM", "A free Samsung Knox account"] },
    { ic: "settings", n: "Configure", sub: "Intune + Knox Service Plugin", x: "Intune applies Android Enterprise settings, and Knox Service Plugin adds the Knox-only ones.",
      see: ["Configuration profile status in Intune"], help: ["Device restrictions that keep unknown sources closed", "Knox Service Plugin with the free Knox Platform for Enterprise Premium licence"] },
    { ic: "shield_keyhole", n: "Attest", sub: "Knox attestation", x: "When a work app opens, Knox checks on the device that it hasn’t been tampered with.",
      see: ["App protection status per user and device", "Fleet integrity in the Security Center"], help: ["Samsung Knox device attestation in app protection policies", "Play Integrity Verdict and strong integrity in compliance policies"] },
    { ic: "lock_shield", n: "Access", sub: "Conditional Access", x: "Only protected apps or compliant devices reach mail, files and chats.",
      see: ["Sign-in logs with the grant result"], help: ["Require app protection policy", "Require device to be marked as compliant"] },
    { ic: "data_bar_vertical", n: "Watch posture", sub: "Knox Asset Intelligence", x: "The Security Center shows patch levels, known vulnerabilities and integrity across the fleet.",
      see: ["Devices missing the latest security patch", "Vulnerabilities by model and patch level"], help: ["Minimum security patch level in compliance policies", "Knox E-FOTA through Intune for firmware updates"] },
    { ic: "alert", n: "Detect", sub: "Microsoft Sentinel", x: "Knox security events reach the SOC, and analytic rules raise incidents.",
      see: ["Six Samsung Knox tables", "The Samsung Knox workbook"], help: ["Eight analytic rule templates", "Intune logs in the same workspace for device and user context"] },
    { ic: "arrow_sync", n: "Respond", sub: "Microsoft Intune", x: "Analysts act on the device or on its work data, and automation can take the routine steps.",
      see: ["Device action status in Intune", "The incident timeline in Sentinel"], help: ["Remote lock, Retire and Wipe", "Selective wipe of work data from managed apps", "Automation rules and playbooks"] }
  ];

  const ZT = [
    { ic: "shield_checkmark", n: "Verify explicitly", h: "Check the device every time", p: "Microsoft’s first principle bases every access decision on identity, device and risk signals. Knox attestation and Intune compliance supply the device signal.", s: ["ztOverview", "ztEndpoints"] },
    { ic: "lock_shield", n: "Use least privilege access", h: "Grant the app, not the network", p: "App protection keeps work data inside managed apps, and Zero Trust network access opens single private apps instead of a whole network.", s: ["ztOverview", "kspZtna"] },
    { ic: "eye", n: "Assume compromise", h: "Watch the phone like a laptop", p: "Microsoft now calls the third principle assume compromise. Knox events in Sentinel give the SOC the device signals it needs to spot one.", s: ["ztOverview", "kaiSentinelOverview"] }
  ];

  const NEEDS = [
    { ic: "phone_link_setup", n: "Samsung", h: "Knox Mobile Enrollment", p: "Bulk enrollment out of the box, free and without a licence. Advanced settings, such as locking a device until it enrolls, need a Knox Suite – Enterprise Plan.", s: ["kmeFaq", "kmeHome"], tag: ["checkmark_circle", "Free", "free"] },
    { ic: "settings", n: "Samsung", h: "Knox Service Plugin", p: "Knox-only settings through Intune, including the Cisco controls for Zero Trust network access. It uses the Knox Platform for Enterprise Premium licence, free since 1 July 2021.", s: ["kpeFaq", "knoxSuitePlans"], tag: ["checkmark_circle", "Free licence", "free"] },
    { ic: "data_bar_vertical", n: "Samsung", h: "Knox Asset Intelligence", p: "The Security Center and the Microsoft Sentinel integration. It needs a Knox Suite – Enterprise Plan or a standalone Knox Asset Intelligence licence.", s: ["kaiDocsHome", "knoxSuitePlans"], tag: ["certificate", "Knox licence", "lic"] },
    { ic: "p:intune", n: "Microsoft", h: "Microsoft Intune", p: "Enrollment, compliance and app protection, with Samsung Knox device attestation at no additional Intune licensing. Intune comes with plans such as Microsoft 365 E3, Microsoft 365 E5 and Microsoft 365 Business Premium.", s: ["intuneLicenses", "m365BizSecurity", "mtcIntuneAttestation"], tag: ["certificate", "Microsoft licence", "lic"] },
    { ic: "p:conditional-access", n: "Microsoft", h: "Conditional Access", p: "Lets only compliant devices or protected apps reach work data. It needs Microsoft Entra ID P1.", s: ["entraCaOverview"], tag: ["certificate", "Microsoft licence", "lic"] },
    { ic: "p:sentinel", n: "Microsoft", h: "Microsoft Sentinel", p: "Billed on Azure for the data it ingests: pay-as-you-go or commitment tiers for the analytics tier, after a 31-day free trial of 10 GB a day.", s: ["sentinelBilling"], tag: ["calculator", "Pay for what you ingest", "pay"] }
  ];

  /* ---------- Enroll ---------- */
  const HOWTO = { ic: "phone_link_setup", h: "Set up Knox Mobile Enrollment for Intune", steps: [
    { ic: "person_key", h: "Get a Samsung Knox account", p: "Sign up in the Knox Admin Portal. Samsung verifies your company and approves the account, which Microsoft Learn says can take one to two business days.", s: ["kapCreateAccount", "learnKme"] },
    { ic: "document_text", h: "Create a profile for Intune", p: "Create a Knox Mobile Enrollment profile with Microsoft Intune as the EMM, and add your Intune enrollment token as custom JSON data. Intune requires it, even though the portal marks the field optional.", s: ["learnKme"] },
    { ic: "box_checkmark", h: "Add your devices", p: "A Samsung-approved reseller uploads the devices you buy. For other devices, use the Knox Deployment App or QR code enrollment.", s: ["learnKme", "kmeFaq"] },
    { ic: "phone_checkmark", h: "Assign the profile and power on", p: "Assign the profile to the devices. Each one enrolls in Intune straight out of the box, the first time it’s turned on.", s: ["learnKme"] }
  ], note: "Steps from Microsoft Learn and Samsung’s Knox Mobile Enrollment documentation.", s: ["learnKme", "kmeHome"] };

  const KME_JSON = { ic: "code", h: "Custom JSON data for the profile", btn: "Copy JSON",
    code: "{\"com.google.android.apps.work.clouddpc.EXTRA_ENROLLMENT_TOKEN\": \"enter Intune enrollment token string\"}",
    p: "Replace the placeholder text with your Intune enrollment token.", s: ["learnKme"] };

  const ENV_MARK = { "Fully managed": "phone_lock", "Dedicated": "scan_camera", "Corporate-owned work profile": "briefcase", "Personally owned work profile": "person" };
  const ENVS = { items: [
    ["Fully managed", "yes", "Company-owned devices used only for work."],
    ["Dedicated", "yes", "Single-purpose company devices, such as kiosks or scanners."],
    ["Corporate-owned work profile", "yes", "Company-owned devices with a separate work profile and personal use allowed."],
    ["Personally owned work profile", "no", "Employees’ own devices, which they enroll themselves."]
  ], st: { yes: ["checkmark_circle", "Knox Mobile Enrollment"], no: ["person", "Enrolled by the user"] }, s: ["learnKme", "intuneEnrollDevices"], label: "Sources:" };

  const CONFIG = [
    { ic: "prohibited", n: "Intune device restrictions", h: "Keep unknown sources closed", p: "On corporate-owned devices, don’t set Allow installation from unknown sources to Allow. On personal devices with a work profile, set Prevent app installations from unknown sources in the personal profile to Block.", s: ["learnAeRestrict"] },
    { ic: "settings", n: "Knox Service Plugin", h: "Knox features on day one", p: "Samsung’s app brings new Knox Platform for Enterprise features to any UEM console as soon as they ship. It needs only the free Knox Platform for Enterprise Premium licence.", s: ["kspWelcome", "knoxSuitePlans"] },
    { ic: "p:intune", n: "Microsoft Intune", h: "Delivered as an OEMConfig profile", p: "Intune configures Knox Service Plugin, package com.samsung.android.knox.kpu, through an Android Enterprise OEMConfig profile of up to 500 KB.", s: ["intuneOemConfig"] },
    { ic: "phone_update", n: "Knox E-FOTA", h: "Firmware updates you control", p: "Since July 2026, Intune manages firmware updates for corporate-owned Samsung devices through Samsung Knox E-FOTA. It needs a Knox E-FOTA licence and at least Microsoft 365 E3.", s: ["intuneWhatsNew", "intuneKnoxEfota"] }
  ];

  /* ---------- Attest ---------- */
  const GATE = {
    states: [
      { ic: "phone_checkmark", n: "Healthy", d: "An unmodified Galaxy device on a recent security patch.", att: "pass", patch: "pass" },
      { ic: "phone_update", n: "Behind on patches", d: "An unmodified Galaxy device, but its security patch is older than your policy allows.", att: "pass", patch: "fail" },
      { ic: "shield_dismiss", n: "Tampered", d: "A rooted Galaxy device, or one running unofficial software: no longer an unmodified device verified by Samsung.", att: "fail", patch: "pass" }
    ],
    actions: [{ k: "warn", n: "Warn", keep: true }, { k: "block", n: "Block access", keep: true }, { k: "wipe", n: "Wipe data", keep: true }],
    nodes: [
      { ic: "phone", n: "A work app opens", w: "Outlook, Teams or another protected app" },
      { ic: "shield_keyhole", n: "Device integrity", w: "Samsung Knox device attestation, on the device" },
      { ic: "patch", n: "Patch level", w: "Min patch version, from your policy" },
      { ic: "mail", n: "Work data", w: "Mail, files and chats" }
    ],
    result: {
      grant: { ic: "checkmark_circle", h: "Work data opens", p: "Both checks pass, so the app opens the user’s work data as usual.", s: ["intuneAppAndroid"] },
      warn: { ic: "warning", h: "A warning, then work data opens", p: "The user sees a warning and can dismiss it. Use Warn while you test, then move to Block access or Wipe data.", s: ["intuneAppAndroid"] },
      block: { ic: "prohibited", h: "Access blocked", p: "The app won’t open work data until the device passes the check. Microsoft’s data protection framework recommends Block access for the Samsung check at its enterprise enhanced level.", s: ["intuneAppAndroid", "intuneDpf"] },
      wipe: { ic: "delete", h: "Work data wiped from the app", p: "The app removes the work data it holds, and the user’s personal data stays. The framework recommends Wipe data for the Samsung check at its enterprise high level.", s: ["intuneDpf", "intuneWipeCorp"] }
    }
  };

  const SETTINGS = { label: "Intune settings that act on device health", cols: ["Setting", "Where", "What it checks", "When it fails"], rows: [
    { n: "Samsung Knox device attestation", w: "App protection policy, conditional launch", p: "Only unmodified devices verified by Samsung pass. Intune also checks that messages from the Company Portal come from a healthy device. On by default in new Android policies since June 2025.", a: "Warn, Block access, Wipe data, Block access on supported devices", keep: true, s: ["intuneAppAndroid", "intuneBlogJune2025"] },
    { n: "Min patch version", w: "App protection policy, conditional launch", p: "The device has at least the Android security patch you set, as a date.", a: "Warn, Block access, Wipe data", keep: true, s: ["intuneAppAndroid"] },
    { n: "Play integrity verdict", w: "App protection policy, conditional launch", p: "Google’s verdict: basic integrity, or basic and device integrity. Check strong integrity adds a hardware-backed evaluation.", a: "Warn, Block access, Wipe data", keep: true, s: ["intuneAppAndroid"] },
    { n: "Max allowed device threat level", w: "App protection policy, conditional launch", p: "The threat level from a mobile threat defense service, such as Microsoft Defender for Endpoint.", a: "Block access, Wipe data", keep: true, s: ["intuneAppAndroid", "mdeAndroidMam"] },
    { n: "Minimum security patch level", w: "Compliance policy, Android Enterprise", p: "The oldest security patch level a device may have.", a: "Device marked noncompliant", s: ["intuneComplianceAE"] },
    { n: "Rooted devices", w: "Compliance policy, Android Enterprise", p: "Whether the device is rooted.", a: "Device marked noncompliant", s: ["intuneComplianceAE"] },
    { n: "Play Integrity Verdict", w: "Compliance policy, Android Enterprise", p: "Basic integrity, or basic and device integrity, plus an optional strong integrity check using hardware-backed security features.", a: "Device marked noncompliant", s: ["intuneComplianceAE"] }
  ] };

  const CA = [
    { ic: "p:conditional-access", n: "Grant control", h: "Require app protection policy", p: "Access only from apps with an Intune app protection policy. On Android, the Company Portal brokers device registration. Generally available for Android and iOS.", s: ["entraCaGrant"] },
    { ic: "p:intune", n: "Grant control", h: "Require device to be marked as compliant", p: "Access only from devices enrolled in Intune that meet your compliance policy, including the patch level and integrity settings above.", s: ["entraCaGrant", "ztEndpoints"] }
  ];

  const ZTNA = [
    { ic: "globe_shield", n: "Samsung Knox with Cisco Secure Access", h: "Per-app access from Galaxy devices", p: "Managed devices need Android 14 or later and the free Knox Platform for Enterprise Premium licence, set through Knox Service Plugin. Unmanaged devices need Android 15 or later and no Knox licence. Since June 2026 the same Cisco client can also route web, SaaS and generative AI traffic.", s: ["kspZtna", "ciscoZtaSamsung", "knoxBlogCisco2026"] },
    { ic: "p:entra-id", n: "Microsoft Entra Private Access", h: "Microsoft’s option for private apps", p: "Identity-centric access to private apps without a VPN, governed by Conditional Access. On Android, the Global Secure Access client is built into the Microsoft Defender for Endpoint app. It needs Microsoft Entra Suite or Microsoft Entra Private Access, plus Microsoft Entra ID P1 or P2.", s: ["entraPrivateAccess", "entraGsaAndroid", "entraGsaOverview"] }
  ];

  /* ---------- See & respond ---------- */
  const SECCENTER = [
    { ic: "patch", n: "Security Center", h: "Patch levels", p: "Devices that aren’t on the latest security patch level, so you know which models to update first. Samsung’s white paper points to Knox E-FOTA to patch each model.", s: ["kaiSecurityCenter", "wpKaiSecurityCenter"] },
    { ic: "bug", n: "Security Center", h: "Known vulnerabilities", p: "CVEs and Samsung’s own SVEs per model and patch level, rated Critical, High, Medium or Low, with the number of devices affected. It also maps flaws outside the Android patch level and differences between chipsets.", s: ["kaiSecurityCenter", "wpKaiSecurityCenter", "knoxBlogSecurityCenter"] },
    { ic: "shield_keyhole", n: "Security Center", h: "Fleet integrity", p: "Devices that failed boot-time Knox attestation checks such as the Warranty Bit and Trusted Boot, labelled Good, Bad or Unknown. Enrolled devices are attested daily; treat Bad as a strong sign of compromise.", s: ["kaiSecurityCenter", "wpKaiSecurityCenter"] }
  ];

  const HOWTO2 = { ic: "plug_connected", h: "Connect Knox Asset Intelligence to Microsoft Sentinel", steps: [
    { ic: "apps", h: "Install the solution", p: "In the Azure portal or the Microsoft Sentinel content hub, find Samsung Knox Asset Intelligence for Microsoft Sentinel and install it into your workspace.", s: ["kaiSentinelConfigSentinel", "mtcSentinelBlog"] },
    { ic: "key", h: "Register an app", p: "In Microsoft Entra ID, register an app and add a credential: Samsung’s signed certificate or your own client secret. Note the tenant and client IDs.", s: ["kaiSentinelConfigSentinel"] },
    { ic: "plug_connected", h: "Deploy the data connector", p: "Deploy the template from the connector page, copy the data collection rule’s Immutable ID and the endpoint’s logs ingestion URL, and give the app the Monitoring Metrics Publisher role. Keep the endpoint in the workspace’s Azure region.", s: ["kaiSentinelConfigSentinel", "kaiSentinelKba1881"] },
    { ic: "checkmark_circle", h: "Switch it on in Knox Asset Intelligence", p: "In Dashboard Settings, open Security, turn on the Microsoft Sentinel integration, enter the values, test the connection, choose which events to send and save.", s: ["kaiSentinelConfigKai", "ghKaiConnector"] }
  ], note: "Steps from Samsung’s Knox documentation and the connector page in Microsoft Sentinel.", s: ["kaiSentinelConfigSentinel", "kaiSentinelConfigKai"] };

  const EVENTS = [
    { ic: "shield_task", n: "Default", h: "Essential security events", p: "A preset of high-value events curated by Samsung, such as a compromised boot binary, camera or microphone use against policy, key input capture and apps installed from another source.", s: ["kaiSentinelConfigKai", "kaiEventsList"] },
    { ic: "options", n: "Optional", h: "Advanced configuration", p: "Add events or send all of them, including suspicious URLs, screen capture and privilege escalation, which several analytic rules need. Samsung warns that more events mean bigger logs and more Sentinel data.", s: ["kaiSentinelConfigKai", "kaiEventsList"] }
  ];

  const KTABLES = [
    { n: "Samsung_Knox_System_CL", ic: "developer_board", h: "System and boot", p: "Device-level events such as a compromised boot binary, and camera or microphone use that a device policy blocks. Its columns describe the boot and integrity state.",
      cols: ["SecureBoot", "WbFuse", "AvbBootState", "AvbDeviceLocked", "AvbOsPatchLevel", "KernelState", "FrpState", "MDMState"],
      rules: ["Samsung Knox - Mobile Device Boot Compromise Events", "Samsung Knox - Peripheral Access Detection with Camera Events", "Samsung Knox - Peripheral Access Detection with Mic Events"], s: ["ghKaiTables", "ghKaiRules"] },
    { n: "Samsung_Knox_Application_CL", ic: "apps", h: "Apps", p: "App events such as installs from a source other than the store, and apps gaining key input or screen capture capability.",
      cols: ["PkgName", "InstallerPkgName", "AccessibilityApi", "RestrictedPerms", "Hash", "FileSignature", "ParentAppPkgName"],
      rules: ["Samsung Knox - Potential Multistage Attack Detected"], s: ["ghKaiTables", "kaiEventsList"] },
    { n: "Samsung_Knox_User_CL", ic: "person", h: "User activity", p: "User-level events such as a suspicious URL opened, with a confidence score, and password lockouts.",
      cols: ["Url", "ConfidenceScore", "UrlType", "PwdComplexity", "PkgName"],
      rules: ["Samsung Knox - Suspicious URL Accessed Events", "Samsung Knox - Password Lockout Events", "Samsung Knox - Potential Multistage Attack Detected"], s: ["ghKaiTables", "ghKaiRules"] },
    { n: "Samsung_Knox_Process_CL", ic: "branch", h: "Processes", p: "Process events such as an app changing to a different, non-app user ID, a sign of privilege escalation.",
      cols: ["Pid", "Uid", "Euid", "ModifiedUid", "CmdLine", "Path", "Hash"],
      rules: ["Samsung Knox - Application Privilege Escalation or Change Events"], s: ["ghKaiTables", "ghKaiRules"] },
    { n: "Samsung_Knox_Network_CL", ic: "globe", h: "Network", p: "Network events with protocols, addresses and ports, the app involved and TLS client fingerprints (JA3). No rule template reads this table yet.",
      cols: ["Protocol", "RemoteAddr", "RemotePort", "PkgName", "Ja3Fingerprint", "InterfaceName"],
      rules: [], s: ["ghKaiTables"] },
    { n: "Samsung_Knox_Audit_CL", ic: "clipboard_task", h: "Audit", p: "Audit events such as admin and policy actions, certificate and password policy changes, and the Knox security log filling up.",
      cols: ["Action", "AdmPkgName", "Result", "Reason", "PwdComplexity", "Subject", "Issuer"],
      rules: ["Samsung Knox - Security Log Full Events"], s: ["ghKaiTables", "ghKaiRules"] }
  ];

  const RULES = {
    cats: [["all", "All"], ["InitialAccess", "Initial Access", true], ["CredentialAccess", "Credential Access", true], ["PrivilegeEscalation", "Privilege Escalation", true], ["Persistence", "Persistence", true], ["Knox", "Device policy and logging"]],
    items: [
      { n: "Samsung Knox - Suspicious URL Accessed Events", kind: "NRT", t: "Samsung_Knox_User_CL", tac: "InitialAccess", tacN: "Initial Access", tech: "T1566", p: "A user opens a link that Knox detected as suspicious, potentially phishing or malicious, with a high degree of confidence.", s: ["ghKaiRules"] },
      { n: "Samsung Knox - Potential Multistage Attack Detected", kind: "Scheduled", t: "Samsung_Knox_User_CL, Samsung_Knox_Application_CL", tac: "InitialAccess", tacN: "Initial Access", tech: "T1566", p: "A suspicious link, then an app installed from another source, then that app gaining key input or screen capture capability, all on one device. It runs daily over 48 hours and adds Intune device details when they’re available.", s: ["ghKaiRules"] },
      { n: "Samsung Knox - Password Lockout Events", kind: "NRT", t: "Samsung_Knox_User_CL", tac: "CredentialAccess", tacN: "Credential Access", tech: "T1110", p: "The device locks after the maximum number of password attempts set in the device policy.", s: ["ghKaiRules"] },
      { n: "Samsung Knox - Application Privilege Escalation or Change Events", kind: "NRT", t: "Samsung_Knox_Process_CL", tac: "PrivilegeEscalation", tacN: "Privilege Escalation", tech: "T1548", p: "An app moves from its normal app user ID to a different, non-app ID.", s: ["ghKaiRules"] },
      { n: "Samsung Knox - Mobile Device Boot Compromise Events", kind: "NRT", t: "Samsung_Knox_System_CL", tac: "Persistence", tacN: "Persistence", tech: "T1645", p: "A boot binary on the device is at risk of compromise.", s: ["ghKaiRules"] },
      { n: "Samsung Knox - Peripheral Access Detection with Camera Events", kind: "NRT", t: "Samsung_Knox_System_CL", tac: "Knox", tacN: "KNOX.2", tech: "", p: "The camera is used although a device policy disables it.", s: ["ghKaiRules"] },
      { n: "Samsung Knox - Peripheral Access Detection with Mic Events", kind: "NRT", t: "Samsung_Knox_System_CL", tac: "Knox", tacN: "KNOX.2", tech: "", p: "The microphone is used although a device policy disables it.", s: ["ghKaiRules"] },
      { n: "Samsung Knox - Security Log Full Events", kind: "NRT", t: "Samsung_Knox_Audit_CL", tac: "Knox", tacN: "KNOX.1", tech: "", p: "The Knox security log on the device is full.", s: ["ghKaiRules"] }
    ]
  };

  const HUNTS = [
    { ic: "link", w: "Phishing", h: "Who tapped a suspicious link?", p: "High-confidence suspicious URLs per device in the last 7 days.", s: ["ghKaiRules"], cr: "Adapted from Samsung Knox - Suspicious URL Accessed Events.",
      q: "Samsung_Knox_User_CL\n| where TimeGenerated > ago(7d)\n| where Name == \"SUSPICIOUS_URL_ACCESSED\"\n| where ConfidenceScore > 0.9\n| summarize Clicks = count(), Urls = make_set(Url, 10)\n    by DeviceModel, DeviceSerialNumber\n| order by Clicks desc" },
    { ic: "apps_add_in", w: "Sideloading", h: "Which apps came from outside the store?", p: "Apps installed from another source, with the installer and the number of devices that have them.", s: ["ghKaiRules", "kaiEventsList"], cr: "Adapted from Samsung Knox - Potential Multistage Attack Detected.",
      q: "Samsung_Knox_Application_CL\n| where TimeGenerated > ago(30d)\n| where Name == \"TAG_PACKAGE_INSTALLED_FROM_SOURCE\"\n| summarize Devices = dcount(DeviceSerialNumber),\n    FirstSeen = min(TimeGenerated) by PkgName, InstallerPkgName\n| order by Devices desc" },
    { ic: "data_bar_vertical", w: "Overview", h: "What are my devices reporting?", p: "Event counts by table, event name and severity, like the solution’s workbook.", s: ["ghKaiSolution"], cr: "Adapted from the Samsung Knox Asset Intelligence workbook.",
      q: "union withsource = KnoxTable\n    Samsung_Knox_Application_CL, Samsung_Knox_Audit_CL,\n    Samsung_Knox_Network_CL, Samsung_Knox_Process_CL,\n    Samsung_Knox_System_CL, Samsung_Knox_User_CL\n| where TimeGenerated > ago(7d)\n| summarize Events = count() by KnoxTable, Name, Severity\n| order by Events desc" },
    { ic: "p:intune", w: "Context", h: "Which user and device is it?", p: "Joins suspicious-link events to the Intune device inventory by IMEI. It needs the IntuneDevices log in the same workspace; Intune sends it once every 24 hours.", s: ["ghKaiRules", "intuneMonitor"], cr: "Adapted from the Intune lookup in the multistage rule.",
      q: "let knox = Samsung_Knox_User_CL\n| where TimeGenerated > ago(7d)\n| where Name == \"SUSPICIOUS_URL_ACCESSED\"\n| extend Imei = replace_regex(tostring(PrimaryImei), @\"[^0-9]\", \"\")\n| summarize Clicks = count() by Imei, DeviceModel;\nIntuneDevices\n| where TimeGenerated > ago(2d) and isnotempty(IMEI)\n| extend Imei = replace_regex(tostring(IMEI), @\"[^0-9]\", \"\")\n| summarize arg_max(TimeGenerated, DeviceName, UPN,\n    CompliantState) by Imei\n| join kind=inner knox on Imei\n| project DeviceName, UPN, CompliantState, DeviceModel, Clicks" }
  ];

  const RESPOND = [
    { ic: "delete", n: "App protection", h: "Wipe only the work data", p: "Selective wipe removes company data from Intune-managed apps and leaves personal data alone, which suits personal devices.", s: ["intuneWipeCorp"] },
    { ic: "phone_lock", n: "Device actions", h: "Lock, retire or wipe", p: "Remote lock protects a lost or stolen device, Retire removes it from management with its company data, and Wipe resets it. Intune limits how many wipe and retire actions a tenant can send each day.", s: ["intuneActions"] },
    { ic: "arrow_sync", n: "Microsoft Sentinel", h: "Automate the routine", p: "Automation rules run when an incident is created or updated, or an alert is created, and can call playbooks, built on Azure Logic Apps, to carry out the response steps.", s: ["sentinelAutomationRules", "sentinelAutomation"] }
  ];

  /* ---------- Simulation ---------- */
  const STORY = {
    title: "One phishing link, with and without device signals",
    start: "off",
    modes: [["off", "No device signals"], ["part", "Attestation only"], ["on", "Knox, Intune and Sentinel"]],
    lanes: [
      { id: "data", n: "Work data", ic: "mail" },
      { id: "phone", n: "Galaxy phone", ic: "phone" },
      { id: "knox", n: "Samsung Knox", ic: "shield_keyhole" },
      { id: "soc", n: "SOC", ic: "p:sentinel" },
      { id: "intune", n: "Microsoft Intune", ic: "p:intune" }
    ],
    nodes: [
      { id: "link", lane: "phone", n: "Taps a chat link", ic: "link" },
      { id: "app", lane: "phone", n: "Installs an app from another source", ic: "apps_add_in" },
      { id: "spy", lane: "phone", n: "App captures the screen", ic: "screenshot" },
      { id: "root", lane: "phone", n: "System tampered with", ic: "shield_dismiss" },
      { id: "log", lane: "knox", n: "Knox security log", ic: "document_lock" },
      { id: "att", lane: "knox", n: "Knox attestation", ic: "shield_keyhole" },
      { id: "apppol", lane: "intune", n: "App protection policy", ic: "lock_shield" },
      { id: "wipe", lane: "intune", n: "Selective wipe", ic: "delete" },
      { id: "screen", lane: "data", n: "Mail and chats on screen", ic: "screenshot" },
      { id: "stored", lane: "data", n: "Stored mail and files", ic: "folder" },
      { id: "inc", lane: "soc", n: "Incident in Sentinel", ic: "alert_urgent" },
      { id: "hunt", lane: "soc", n: "Hunt across the fleet", ic: "search" }
    ],
    steps: {
      off: [
        { say: "A message from a fake colleague reaches a work phone. The user taps the link.", hit: ["link"] },
        { say: "The page offers an “update” from outside Google Play, and the phone allows the install.", hit: ["app"], link: ["link", "app"] },
        { say: "The app gets permission to capture the screen. Mail and chats are exposed as they appear.", hit: ["spy", "screen"], link: [["app", "spy"], ["spy", "screen"]] },
        { say: "To stay, the attacker tampers with the system. Nothing checks the device, so work apps keep opening.", hit: ["root"], link: ["spy", "root"] },
        { say: "Stored mail and files are read. The phone sends no security events, so the SOC sees nothing.", hit: ["stored"], link: ["root", "stored"] }
      ],
      part: [
        { say: "The same link reaches the same phone, and the user taps it.", hit: ["link"] },
        { say: "The app from outside the store installs. Nothing records where it came from.", hit: ["app"], link: ["link", "app"] },
        { say: "The app starts capturing the screen. Attestation can’t see this: the device itself is still unmodified.", hit: ["spy", "screen"], link: [["app", "spy"], ["spy", "screen"]] },
        { say: "The attacker tampers with the system. The next time a work app opens, Knox attestation fails on the device.", hit: ["root"], seen: ["att"], link: ["spy", "root"], flow: [["root", "att"]] },
        { say: "The app protection policy blocks access, so stored mail and files stay out of reach.", block: ["apppol"], safe: ["stored"], cut: ["root", "stored"] },
        { say: "But no one hears about the link, the app or the screen capture. Other phones that got the same link go unchecked." }
      ],
      on: [
        { say: "The user taps the link. Knox flags it as suspicious on the device and records the event.", hit: ["link"], seen: ["log"], flow: [["link", "log"]] },
        { say: "Knox Asset Intelligence passes the event to Microsoft Sentinel, and the suspicious URL rule opens an incident.", seen: ["inc"], flow: [["log", "inc"]] },
        { say: "The app from outside the store installs, and Knox records where it came from.", hit: ["app"], link: ["link", "app"], flow: [["app", "log"]] },
        { say: "The app gains screen capture. The multistage rule links the three events on this phone and adds the Intune device and user.", hit: ["spy", "screen"], link: [["app", "spy"], ["spy", "screen"]], flow: [["spy", "log"]] },
        { say: "The analyst wipes the work data from the phone’s managed apps and hunts for the same link on other devices.", block: ["wipe"], safe: ["stored"], seen: ["hunt"], cut: ["spy", "stored"], flow: [["inc", "wipe"], ["inc", "hunt"]] },
        { say: "If the attacker tampers with the system anyway, Knox attestation fails and the app protection policy blocks access.", hit: ["root"], seen: ["att"], block: ["apppol"], link: ["spy", "root"], flow: [["root", "att"]] }
      ]
    },
    result: {
      off: "With no device signals, the attacker reached on-screen and stored work data, and the SOC never knew.",
      part: "Attestation kept the stored work data on this phone safe, but what was on screen was exposed and the SOC never knew.",
      on: "Knox, Intune and Sentinel caught the attack at the first link, connected the dots and kept the stored work data safe, and the hunt gave the SOC a lead to check other phones."
    }
  };

  /* ---------- Your action ---------- */
  const FAQ = [
    ["Do we need a Samsung licence for Knox attestation in Intune?", "Neither company’s announcement mentions one. Microsoft says the check can be enabled with no additional Intune licensing, and since June 2025 it is on by default in new Android app protection policies. Existing policies don’t change on their own.", ["mtcIntuneAttestation", "knoxBlogAttestationDefault", "intuneBlogJune2025"]],
    ["Which Galaxy devices support the attestation check?", "The 2023 launch covered select Galaxy phones and tablets that launched with Android 9 or later and run Android 10 or later. The newer default experience, and the action Block access on supported devices, target Samsung devices on Android 15 with One UI 7.0 or later. Devices on One UI 7.0 or earlier ask users to accept the Samsung Knox terms before the check runs.", ["newsroomAttestation", "knoxBlogAttestationDefault", "intuneAppAndroid"]],
    ["What happens to non-Samsung Android devices in the same policy?", "With Warn, Block access or Wipe data, they’re affected too: their users can’t accept the Knox terms and are blocked. Scope the policy with assignment filters for managed apps, or use Block access on supported devices, which leaves other manufacturers alone.", ["intuneAppAndroid"]],
    ["Is Knox Mobile Enrollment free?", "Yes. Samsung says it can be used without a licence. Advanced settings, such as locking a device until it enrolls or installing apps during enrollment, need a Knox Suite – Enterprise Plan.", ["kmeFaq", "kmeHome"]],
    ["Does attestation replace mobile threat defense?", "No. Attestation proves the device hasn’t been tampered with; it doesn’t judge apps, links or networks. Knox events in Microsoft Sentinel and a mobile threat defense app such as Microsoft Defender for Endpoint on Android cover those, and Defender’s threat level can feed the same app protection policy.", ["intuneAppAndroid", "mdeMtd", "mtcSentinelBlog"]],
    ["Is the Microsoft Sentinel integration generally available?", "Samsung announced general availability in September 2025 with Knox Asset Intelligence 25.07, after a public preview from April 2025. Microsoft Sentinel’s connector list and the solution package still label the connector Preview, so check what your workspace shows.", ["knoxBlogSentinelGa", "kaiRn2507", "sentinelConnectorRef", "ghKaiConnector"]],
    ["Which devices can send events to Microsoft Sentinel?", "Galaxy devices on Android 15 or later that are fully managed or company-owned with a work profile, with the Knox Asset Intelligence agent in the work profile. You also need a Knox Suite or Knox Asset Intelligence licence.", ["kaiSentinelOverview", "kaiDocsHome"]],
    ["What does it cost on the Microsoft side?", "The events are billed as Microsoft Sentinel data: pay-as-you-go or commitment tiers for the analytics tier, after a 31-day free trial of 10 GB a day. Samsung’s Essential preset keeps the volume down; Advanced configuration sends more events and more data.", ["sentinelBilling", "kaiSentinelConfigKai", "knoxBlogSentinelGa"]],
    ["What about privacy on devices with a personal side?", "Each event says which profile it came from. For the personal profile, sensitive details such as a suspicious URL aren’t stored, and a privacy filter applies on the device as events are written. Knox Asset Intelligence passes events through without storing them.", ["kaiEventsList", "wpZeroTrustFramework", "wpKaiSecurityCenter"]],
    ["Should we keep using Microsoft Sentinel in the Azure portal?", "Plan the move. Microsoft Sentinel is generally available in the Microsoft Defender portal, and after 31 March 2027 it won’t be supported in the Azure portal.", ["sentinelDefenderPortal"]],
    ["A device failed attestation and stopped reporting. What does that mean?", "Treat it as a signal. Once the Warranty Bit is blown, the work profile becomes unavailable and Knox Asset Intelligence unenrolls, so no more events arrive. Samsung recommends telling the user, blocking access and removing enterprise apps.", ["wpDha"]]
  ];

  const READINESS = [
    { k: "Knox Mobile Enrollment", q: "Corporate Galaxy devices enroll in Intune through Knox Mobile Enrollment.", l: "enroll" },
    { k: "Android Enterprise", q: "Every device uses an Android Enterprise mode; none relies on device administrator.", l: "enroll-modes" },
    { k: "Unknown sources", q: "Installs from unknown sources are blocked on corporate devices and in personal profiles.", l: "enroll-config" },
    { k: "Knox attestation", q: "App protection policies require Samsung Knox device attestation, with Block access or Wipe data.", l: "attest" },
    { k: "Patch level", q: "A minimum security patch level is enforced in compliance and app protection policies.", l: "attest-settings" },
    { k: "Conditional Access", q: "Conditional Access lets only protected apps or compliant devices reach work data.", l: "attest-ca" },
    { k: "Security Center", q: "Someone reviews patch levels, vulnerabilities and integrity in the Knox Asset Intelligence Security Center.", l: "see" },
    { k: "Knox events in Sentinel", q: "Knox security events flow into Microsoft Sentinel.", l: "see-sentinel" },
    { k: "Analytic rules", q: "The solution’s analytic rules are on, with the events they need, and Intune logs are in the same workspace.", l: "see-rules" },
    { k: "Mobile runbook", q: "The SOC has a runbook for mobile incidents: who acts in Intune, and how.", l: "see-respond" }
  ];

  const PLAN = [
    { ic: "phone_link_setup", h: "Days 1–30", t: "Know and enroll", c: "atk", i: [
      ["Create a Samsung Knox account and a Knox Mobile Enrollment profile for Intune, and ask your reseller to upload new devices.", ["learnKme", "kapCreateAccount"], 1],
      ["Move any device still on device administrator to an Android Enterprise mode.", ["learnKme", "intuneEnrollDevices"], 2],
      ["Keep unknown sources closed on corporate devices and block them in personal profiles.", ["learnAeRestrict"], 3],
      ["Turn on Samsung Knox device attestation in your Android app protection policies, starting with Warn for a pilot group.", ["intuneAppAndroid", "knoxBlogAttestationDefault"], 4],
      ["List your Galaxy models and their security update schedule: monthly, quarterly or biannual.", ["smsScope"], 0]
    ] },
    { ic: "lock_shield", h: "Days 31–60", t: "Gate the access", c: "vio", i: [
      ["Move the Knox check to Block access, or Wipe data for your most sensitive users.", ["intuneDpf"], 4],
      ["Set Minimum security patch level in compliance and Min patch version in app protection, and keep it moving every month.", ["intuneComplianceAE", "intuneAppAndroid"], 5],
      ["Require app protection policy or a compliant device in Conditional Access for Microsoft 365.", ["entraCaGrant"], 6],
      ["Review the Knox Asset Intelligence Security Center weekly and patch the worst models first.", ["kaiSecurityCenter", "wpKaiSecurityCenter"], 7]
    ] },
    { ic: "p:sentinel", h: "Days 61–90", t: "See and respond", c: "def", i: [
      ["Install the Sentinel solution, connect Knox Asset Intelligence and confirm events arrive in the six tables.", ["kaiSentinelConfigSentinel", "kaiSentinelConfigKai"], 8],
      ["Turn on the analytic rules, add the Advanced events they need, and send Intune logs to the same workspace.", ["ghKaiRules", "kaiEventsList", "intuneMonitor"], 9],
      ["Write a mobile incident runbook: selective wipe, Retire or Wipe in Intune, and who approves each.", ["intuneWipeCorp", "intuneActions"], 10],
      ["Plan Microsoft Sentinel’s move to the Microsoft Defender portal before 31 March 2027.", ["sentinelDefenderPortal"], 0]
    ] }
  ];

  const LEADERSHIP = [
    { ic: "eye", h: "Can the SOC see our phones?", p: "Ask whether security events from work phones reach the SOC today, and who would notice a phishing link tapped on one.", s: ["kaiSentinelOverview"] },
    { ic: "shield_keyhole", h: "Which phones may open work data?", p: "Ask whether a tampered or unpatched phone can still open mail, files and chats, and what the policy does when it fails a check.", s: ["intuneAppAndroid"] },
    { ic: "patch", h: "How far behind are we?", p: "Ask for the share of devices on the latest security patch, by model, and the plan for the rest.", s: ["kaiSecurityCenter"] },
    { ic: "people_team", h: "Who owns a mobile incident?", p: "Agree before an incident who can wipe work data, retire a device or lock it, and how fast.", s: ["intuneActions"] }
  ];

  /* One teaser per tab: the tabs read as one story. */
  const PAGER = {
    overview: "Why act now: a work phone breach in six moves.",
    how: "What it does: from the chip to the SOC, step by step.",
    enroll: "Step one: devices that arrive already managed.",
    attest: "Step two: only healthy devices open work data.",
    see: "Step three: the SOC sees every Galaxy device.",
    simulate: "See it work: one link, three outcomes.",
    action: "Your move: questions, a readiness check and your plan.",
    sources: "Every source, dated, and the disclaimer."
  };

  return { SOURCES, SHORT, SOURCE_GROUPS, LEARN_CATS, LEARN_RULES, LEARN_MORE, BREACH, PILLARS, CARDS, NUMBERS, FLOW, HOWSEE, HW, STAGES, ZT, NEEDS,
    HOWTO, KME_JSON, ENV_MARK, ENVS, CONFIG, GATE, SETTINGS, CA, ZTNA, SECCENTER, HOWTO2, EVENTS, KTABLES, RULES, HUNTS, RESPOND, STORY,
    FAQ, READINESS, PLAN, LEADERSHIP, PAGER };
})();
