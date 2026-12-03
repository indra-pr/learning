/* Copilot, secured: content. Every fact carries source keys (s: [...]) that resolve to SOURCES; the page shows them as citation chips.
   Facts were checked on Microsoft Learn and Microsoft's public blogs on 3 Dec 2026 (research notes are kept outside the site).
   Licences are always named with their family (Microsoft 365 E3, Office 365 E3...), and every Copilot by its full name. */
window.SITE = (function () {
  "use strict";
  const R = "Read 3 Dec 2026";
  const L = (t, u) => ({ pub: "Microsoft Learn", t, d: R, u: "https://learn.microsoft.com/en-us/" + u });

  /* Sources. pub = publisher, t = title (kept in English), d = date, u = URL. Learn pages go to the Learn index on the Sources tab. */
  const SOURCES = {
    privacy: L("Data, privacy, and security for Microsoft Copilot", "copilot/plan/microsoft-365-copilot-privacy"),
    appcard: L("Application card: Microsoft Copilot (for organizations)", "copilot/plan/microsoft-365-copilot-application-card"),
    archdp: L("Data protection and auditing for Microsoft Copilot", "copilot/plan/architecture-data-protection-auditing"),
    defense: L("Microsoft Copilot prompt defense in depth", "copilot/plan/copilot-prompt-defense-in-depth"),
    web: L("Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat", "copilot/plan/manage-public-web-access"),
    overview: L("What is Microsoft Copilot?", "copilot/plan/copilot-overview"),
    secdash: L("Security for Microsoft Copilot", "copilot/plan/security-microsoft-copilot"),
    controls: L("Copilot controls overview", "copilot/implement/copilot-controls-overview"),
    blueprint: L("Secure & Governed Data Foundation for Microsoft Copilot - Foundational Deployment Guidance", "copilot/plan/secure-govern-copilot-foundational-deployment-guidance"),
    blueprintPdf: { pub: "Microsoft", t: "Secure and govern Microsoft Copilot: blueprint (PDF)", d: "Updated Nov 2026", u: "https://aka.ms/Copilot/SecureGovernBlueprintPDF" },
    zt: L("How do I apply Zero Trust principles to Microsoft Copilot?", "security/zero-trust/copilots/zero-trust-microsoft-365-copilot"),
    semantic: L("Semantic indexing for Microsoft Copilot", "microsoftsearch/semantic-index-for-copilot"),
    connectors: L("Copilot connectors overview", "microsoft-365/copilot/connectors/overview"),
    connPerm: L("Manage access permissions for connectors", "microsoft-365/copilot/connectors/manage-access-permissions"),
    claude: L("Claude models from Anthropic in Microsoft Online Services", "copilot/implement/connect-to-ai-subprocessor"),
    pvCons: L("Considerations to manage Microsoft 365 Copilot and Channel Agent in Teams for security and compliance", "purview/ai-m365-copilot-considerations"),
    secaiDash: L("Assess your organization's AI risk with Microsoft Security Dashboard for AI", "security/security-for-ai/security-dashboard-for-ai"),
    cowork: L("Manage Copilot Cowork for your organization", "copilot/cowork/cowork-admin-governance"),
    coworkCard: L("Application card: Microsoft Copilot Cowork", "copilot/cowork/responsible-ai/copilot-cowork-application-card"),
    e7: L("Compare Copilot in E3, E5, and E7", "copilot/plan/compare-copilot-e3-e5-e7"),
    genai: L("Manage generative AI apps for your organization", "copilot/manage/manage-generative-ai-apps"),
    pvCopilot: L("Use Microsoft Purview to manage data security & compliance for Microsoft 365 Copilot & Microsoft 365 Copilot Chat", "purview/ai-m365-copilot"),
    dlpCopilot: L("Microsoft Purview DLP for Microsoft 365 Copilot and Cowork", "purview/dlp-microsoft365-copilot-location-learn-about"),
    dlpDefault: L("Learn about the default DLP policy for Microsoft 365 Copilot location", "purview/dlp-microsoft365-copilot-location-default-policy"),
    dspm: L("Learn about Microsoft Purview Data Security Posture Management (DSPM)", "purview/data-security-posture-management-learn-about"),
    dspmOver: L("Prevent oversharing with data risk assessments from Microsoft Purview Data Security Posture Management", "purview/data-security-posture-management-oversharing"),
    irm: L("Learn about Insider Risk Management policy templates", "purview/insider-risk-management-policy-templates#risky-ai-usage"),
    cc: L("Configure a Communication Compliance policy to detect generative AI interactions", "purview/communication-compliance-copilot"),
    audit: L("Audit logs for Copilot and AI applications", "purview/audit-copilot"),
    retention: L("Learn about retention for Copilot and AI apps", "purview/retention-policies-copilot"),
    retentionSplit: L("Automatically retain or delete content by using retention policies", "purview/create-retention-policies#separate-an-existing-teams-chats-and-copilot-interactions-policy"),
    otherAI: L("Use Microsoft Purview to manage data security & compliance for other AI apps", "purview/ai-other-apps"),
    edgeDlp: L("Learn about Data Loss Prevention for Cloud Apps in Edge for Business", "purview/dlp-browser-dlp-learn"),
    dsi: L("Learn about Data Security Investigations", "purview/data-security-investigations"),
    dspmConsider: L("Considerations for deploying Microsoft Purview Data Security Posture Management", "purview/data-security-posture-management-considerations#activity-explorer-events-in-data-security-posture-management"),
    cmAi: L("Build and manage assessments in Microsoft Purview Compliance Manager", "purview/compliance-manager-assessments#assessments-for-ai-regulations"),
    pvSd: L("Microsoft Purview service description", "office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description"),
    samLic: L("SharePoint Advanced Management features in Microsoft Copilot licenses", "sharepoint/sharepoint-advanced-management-features-copilot-license"),
    dag: L("Data access governance reports for SharePoint sites", "sharepoint/data-access-governance-reports"),
    sar: L("Initiate site access reviews for Data access governance reports", "sharepoint/site-access-review"),
    rcd: L("Restrict discovery of SharePoint sites and content", "sharepoint/restricted-content-discovery"),
    rac: L("Restrict SharePoint site access with Microsoft 365 groups and Microsoft Entra security groups", "sharepoint/restricted-access-control"),
    rss: L("Restricted SharePoint Search", "sharepoint/restricted-sharepoint-search"),
    lifecycle: L("SharePoint site lifecycle management", "sharepoint/site-lifecycle-management"),
    samReady: L("Get ready for Microsoft Copilot with SharePoint Advanced Management", "sharepoint/get-ready-copilot-sharepoint-advanced-management"),
    caO365: L("Office 365 App in Conditional Access reference", "entra/identity/conditional-access/reference-office-365-application-contents"),
    intuneApps: L("Supported Microsoft Intune Apps", "intune/app-management/ref-protected-apps"),
    mdoPi: L("Prompt injection protection in Microsoft Defender for Office 365", "defender-office-365/step-by-step-guides/prompt-injection-protection-defender-for-office-365"),
    secaiProtect: L("How do I protect AI apps and data?", "security/security-for-ai/protect"),
    secaiDiscover: L("How do I discover AI apps and the sensitive data these use in my organization?", "security/security-for-ai/discover"),
    wti24: { pub: "Microsoft WorkLab", t: "AI at work is here. Now comes the hard part (2024 Work Trend Index)", d: "8 May 2024", u: "https://www.microsoft.com/en-us/worklab/work-trend-index/ai-at-work-is-here-now-comes-the-hard-part" },
    dsi26: { pub: "Microsoft Security Blog", t: "New Microsoft Data Security Index report explores secure AI adoption to protect sensitive data", d: "29 Jan 2026", u: "https://www.microsoft.com/en-us/security/blog/2026/01/29/new-microsoft-data-security-index-report-explores-secure-ai-adoption-to-protect-sensitive-data/" },
    dspmGa: { pub: "Microsoft Security Blog", t: "What’s new in Microsoft Security: May 2026", d: "21 May 2026", u: "https://www.microsoft.com/en-us/security/blog/2026/05/21/whats-new-in-microsoft-security-may-2026/" },
    dlpBlog: { pub: "Microsoft Tech Community", t: "Safeguarding sensitive data in Microsoft 365 Copilot interactions: DLP for Microsoft 365 Copilot", d: "17 Apr 2026", u: "https://techcommunity.microsoft.com/blog/microsoft-security-blog/safeguarding-sensitive-data-in-microsoft-365-copilot-interactions-dlp-for-micros/4512497" },
    ignitePv: { pub: "Microsoft Tech Community", t: "Secure the data that fuels AI with Microsoft Purview", d: "17 Nov 2026", u: "https://techcommunity.microsoft.com/blog/microsoft-security-blog/secure-the-data-that-fuels-ai-with-microsoft-purview/4573266" },
    agentsBlog: { pub: "Microsoft Security Blog", t: "Securing AI agents: When AI tools move from reading to acting", d: "30 Jun 2026", u: "https://www.microsoft.com/en-us/security/blog/2026/06/30/securing-ai-agents-ai-tools-move-from-reading-acting/" },
    msrcIpi: { pub: "Microsoft Security Response Center", t: "How Microsoft defends against indirect prompt injection attacks", d: "29 Jul 2025", u: "https://www.microsoft.com/en-us/msrc/blog/2025/07/how-microsoft-defends-against-indirect-prompt-injection-attacks" },
    cve32711: { pub: "Microsoft Security Response Center", t: "CVE-2025-32711: M365 Copilot Information Disclosure Vulnerability", d: "11 Jun 2025", u: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-32711" },
    cve26133: { pub: "Microsoft Security Response Center", t: "CVE-2026-26133 (M365 Copilot) in the Security Update Guide", d: "12 Mar 2026", u: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-26133" },
    msrcSug: { pub: "Microsoft Security Response Center", t: "Security Update Guide (vulnerabilities tagged M365 Copilot)", d: R, u: "https://msrc.microsoft.com/update-guide" },
    owasp: { pub: "OWASP GenAI Security Project", t: "OWASP Top 10 for LLM Applications 2026", d: R, u: "https://genai.owasp.org/top-10-for-llm-applications-2026/" },
    owaspAgentic: { pub: "OWASP GenAI Security Project", t: "OWASP Top 10 for Agentic Applications 2026", d: R, u: "https://genai.owasp.org/top-10-for-agentic-applications-2026/" },
    atlas: { pub: "MITRE ATLAS", t: "AML.T0051 LLM Prompt Injection", d: R, u: "https://atlas.mitre.org/techniques/AML.T0051" }
  };

  // Short labels for citation chips.
  const SHORT = {
    privacy: "Learn: privacy", appcard: "Learn: how it works", archdp: "Learn: data protection", defense: "Learn: prompt defense", web: "Learn: web search",
    overview: "Learn: overview", secdash: "Learn: security", controls: "Learn: Copilot controls", blueprint: "Learn: blueprint", blueprintPdf: "Blueprint PDF, Nov 2026",
    zt: "Learn: Zero Trust", semantic: "Learn: semantic index", connectors: "Learn: connectors", connPerm: "Learn: connector access", claude: "Learn: Anthropic models", pvCons: "Learn: Purview considerations", secaiDash: "Learn: Security Dashboard for AI", cowork: "Learn: Cowork admin", coworkCard: "Learn: Cowork",
    e7: "Learn: compare plans", genai: "Learn: AI apps", pvCopilot: "Learn: Purview", dlpCopilot: "Learn: DLP", dlpDefault: "Learn: default DLP",
    dspm: "Learn: DSPM", dspmOver: "Learn: DSPM oversharing", irm: "Learn: Insider Risk", cc: "Learn: Communication Compliance", audit: "Learn: Audit",
    retention: "Learn: retention", retentionSplit: "Learn: retention change", otherAI: "Learn: other AI apps", edgeDlp: "Learn: browser DLP", dsi: "Learn: DSI", dspmConsider: "Learn: Activity explorer", cmAi: "Learn: Compliance Manager",
    pvSd: "Learn: Purview licensing", samLic: "Learn: SAM licensing", dag: "Learn: DAG reports", sar: "Learn: site access reviews", rcd: "Learn: RCD",
    rac: "Learn: RAC", rss: "Learn: RSS", lifecycle: "Learn: site lifecycle", samReady: "Learn: SAM for Copilot", caO365: "Learn: Conditional Access",
    intuneApps: "Learn: Intune apps", mdoPi: "Learn: Defender for Office 365", secaiProtect: "Learn: protect AI", secaiDiscover: "Learn: discover AI",
    wti24: "Work Trend Index 2024", dsi26: "Data Security Index 2026", dspmGa: "Microsoft, 21 May 2026", dlpBlog: "Microsoft, 17 Apr 2026", ignitePv: "Microsoft, 17 Nov 2026",
    agentsBlog: "Microsoft, 30 Jun 2026", msrcIpi: "MSRC, 29 Jul 2025", cve32711: "MSRC: CVE-2025-32711", cve26133: "MSRC: CVE-2026-26133", msrcSug: "MSRC update guide",
    owasp: "OWASP LLM Top 10 2026", owaspAgentic: "OWASP Agentic Top 10", atlas: "MITRE ATLAS"
  };

  const SOURCE_GROUPS = [
    ["Microsoft (public blogs and reports)", ["dsi26", "wti24", "dspmGa", "dlpBlog", "ignitePv", "agentsBlog", "blueprintPdf"]],
    ["Microsoft Security Response Center", ["msrcIpi", "cve32711", "cve26133", "msrcSug"]],
    ["Independent frameworks", ["owasp", "owaspAgentic", "atlas"]]
  ];

  // Learn index on the Sources tab: SharePoint gets its own group for this topic.
  const LEARN_CATS = [
    { k: "m365", n: "Microsoft 365 Copilot", d: "How it works, privacy, web search, controls and deployment guidance", ic: "chat_sparkle" },
    { k: "sharepoint", n: "SharePoint Advanced Management", d: "Oversharing reports, reviews and restrictions", ic: "people_audience" },
    { k: "purview", n: "Microsoft Purview", d: "Labels, DLP, DSPM, insider risk, audit, retention and licensing", ic: "document_search" },
    { k: "entra", n: "Microsoft Entra", d: "Identity and Conditional Access", ic: "p:entra-id" },
    { k: "intune", n: "Microsoft Intune", d: "App protection", ic: "p:intune" },
    { k: "defender", n: "Microsoft Defender", d: "Email, cloud apps and AI threat protection", ic: "shield_checkmark" },
    { k: "zt", n: "Zero Trust and security for AI", d: "Microsoft’s deployment guidance", ic: "shield_lock" },
    { k: "other", n: "Other Microsoft Learn pages", d: "", ic: "document_text" }
  ];
  const LEARN_RULES = [
    ["sharepoint", "/sharepoint/|get-ready-copilot-sharepoint"],
    ["purview", "/purview/|microsoft-purview-service-description"],
    ["entra", "/entra/"],
    ["intune", "/intune/"],
    ["defender", "/defender-"],
    ["zt", "/zero-trust/|/security-for-ai/"],
    ["m365", "/copilot/|/microsoftsearch/|/microsoft-365/"]
  ];

  /* ---------- Overview ---------- */
  const CARDS = [
    { ic: "people_audience", h: "It uses what people can already open", p: "Microsoft 365 Copilot only surfaces organisational data that a user can at least view. Oversharing isn’t new, but Microsoft 365 Copilot puts it one plain-language question away.", s: ["privacy", "archdp"] },
    { ic: "wrench", h: "Fix access first, then expand", p: "Microsoft’s deployment blueprint starts by remediating oversharing: find the high-risk sites, apply interim protections, fix the permissions, then remove the interim protections.", s: ["blueprint", "blueprintPdf"] },
    { ic: "shield_lock", h: "Layer the controls, built-in and yours", p: "Microsoft runs some protections for you, such as prompt-injection classifiers. Identity, labels, DLP, email protection and audit are yours to set, and each catches a different failure.", s: ["defense", "zt"] }
  ];

  const NUMBERS = [
    { ic: "apps", v: 78, unit: "%", l: "of AI users were bringing their own AI tools to work in 2024", s: ["wti24"] },
    { ic: "shield_error", v: 32, unit: "%", l: "of data security incidents at surveyed organisations involve generative AI tools", s: ["dsi26"] },
    { ic: "shield_task", v: 47, unit: "%", l: "of surveyed security leaders are implementing generative AI-specific controls", s: ["dsi26"] },
    { ic: "globe_prohibited", v: 1000, suf: "+", l: "generative AI apps in the Defender for Cloud Apps catalog, to discover and sanction or block", s: ["secaiDiscover"] }
  ];

  const JOURNEY = [
    { go: "how", ic: "chat_sparkle", h: "How Microsoft 365 Copilot works", p: "Follow one prompt through sign-in, checks, grounding, the model and the record it leaves.", cta: "See the path →" },
    { go: "risks", ic: "warning", h: "Seven risks to plan for", p: "From oversharing to prompt injection and agents that act, with what you can see and what helps.", cta: "Explore the risks →" },
    { go: "simulate", ic: "play_circle", h: "Try it at a fictional company", p: "Five people ask Microsoft 365 Copilot something. Switch controls on and off and watch the answer change.", cta: "Run the simulation →" },
    { go: "protect", ic: "shield_checkmark", h: "Nine layers of protection", p: "Identity, oversharing, labels, DLP, posture, insider risk, threats, audit and settings, with Microsoft Learn links and licensing.", cta: "See the layers →" },
    { go: "purview", ic: "document_search", h: "Microsoft Purview, end to end", p: "Information Protection, DLP, DSPM, Audit and Activity explorer, Communication Compliance, Insider Risk Management, Compliance Manager and more.", cta: "Explore Purview →" },
    { go: "action", ic: "clipboard_task", h: "Build your plan", p: "Answer twelve questions and get a 30/60/90-day plan that follows Microsoft’s blueprint.", cta: "Start the check →" }
  ];

  /* ---------- How Microsoft 365 Copilot works: the path of one prompt ----------
     Stages follow Microsoft's prompt defense in depth (prompt input, ingress, grounding, web search, response egress) and the
     application card (pre-processing, the model, post-processing); "Record" is where the interaction is stored and audited. */
  const PIPE = {
    boundary: "Microsoft 365 service boundary",
    bound: [2, 6],
    web: "Bing web search, if allowed: a short generated query",
    steps: [
      { ic: "chat", tc: "vio", n: "Prompt input", sub: "In an app", h: "Someone asks in an app",
        p: "A user types a prompt in Word, Outlook, Teams or the Microsoft Copilot app. Microsoft 365 Copilot works for whoever signed in, with that person’s permissions.", s: ["appcard", "privacy"],
        built: ["Enterprise Data Protection applies when users sign in with Microsoft Entra accounts."],
        ctl: [["identity", "MFA and compliant devices, set on the Office 365 app group"], ["identity", "Intune app protection for the Microsoft Copilot mobile app"]] },
      { ic: "shield_task", tc: "def", n: "Prompt ingress", sub: "Checked first", h: "The prompt is checked before the model runs",
        p: "The prompt reaches the orchestrator. Jailbreak and cross-prompt injection attack (XPIA) classifiers help block high-risk prompts before the model runs, though Microsoft says not in every scenario.", s: ["privacy", "defense"],
        built: ["Jailbreak and XPIA classifiers", "Responsible AI classifiers and a block list", "Protected material detection", "Certain hidden Unicode instructions in pasted text removed"],
        ctl: [["dlp", "DLP for prompts (preview): no response when a prompt holds chosen sensitive information types"], ["insider", "Insider Risk Management scores risky prompts"]] },
      { ic: "database", tc: "def", web: true, n: "Grounding", sub: "Your data", h: "Grounding uses only what the user can open",
        p: "Microsoft 365 Copilot adds content from Microsoft Graph and the semantic index, which honours the user’s access. Encrypted content needs both VIEW and EXTRACT rights. If web search is allowed, Bing gets a short query generated from the prompt, not the whole prompt unless it’s very short.", s: ["privacy", "archdp", "web"],
        built: ["Permission trimming by the semantic index", "Spam mail and chats left out of grounding", "Tool chain analysis before tools are used"],
        ctl: [["overshare", "Fix access; Restricted Content Discovery while you review"], ["labels", "Encryption: VIEW and EXTRACT rights decide"], ["dlp", "Keep the content of labelled files and emails out of responses"], ["settings", "Allow or block web search; DLP can stop sensitive prompts reaching it"]] },
      { ic: "brain_circuit", tc: "def", n: "Model", sub: "Inside the boundary", h: "The model answers inside Microsoft 365",
        p: "Microsoft 365 Copilot works within the Microsoft 365 service boundary. Prompts, responses and Graph data aren’t used to train foundation models, and the service has opted out of Azure OpenAI abuse monitoring, which includes human review.", s: ["archdp", "privacy", "claude"],
        built: ["No training of foundation models on prompts, responses or Graph data", "EU traffic stays in the EU Data Boundary; Anthropic models are currently excluded"],
        ctl: [["settings", "Allow or block other providers’ models such as Anthropic’s (on by default outside the EU, EFTA and UK)"]] },
      { ic: "chat_sparkle", tc: "def", n: "Response", sub: "Checked again", h: "The response is checked and labelled",
        p: "Responsible AI classifiers check the generated content again. Copilot Chat can show the highest-priority sensitivity label of the items used, and new content made from labelled items inherits that label where supported.", s: ["defense", "archdp"],
        built: ["Responsible AI checks on the output", "Citations to the sources used"],
        ctl: [["labels", "Label inheritance in Word, PowerPoint and Outlook"], ["threats", "Safe Links checks links in answers when someone selects them"], ["identity", "App protection stops pasting answers into unmanaged apps"]] },
      { ic: "document_search", tc: "def", n: "Record", sub: "Stored and audited", h: "The interaction is stored and audited",
        p: "Prompts and responses are kept in a hidden folder in the user’s mailbox. Purview Audit logs each interaction as CopilotInteraction, with the files used and their labels, but not the prompt text; eDiscovery and DSPM show the text.", s: ["archdp", "audit"],
        built: ["Audit (Standard) logging when auditing is on, which is the default", "Users can delete their own activity history"],
        ctl: [["audit", "Retention with the Microsoft Copilot experiences location"], ["audit", "eDiscovery search, hold and export"], ["posture", "DSPM Activity explorer"], ["insider", "Communication Compliance"]] }
    ]
  };

  const CANCANT = {
    canH: "Microsoft 365 Copilot can use",
    can: [
      ["Files, emails, chats and meetings the user can at least view, found through Microsoft Graph.", ["privacy"]],
      ["Content that people in other organisations share with the user, for example in Teams shared channels.", ["privacy"]],
      ["Content from Copilot connectors that the user is allowed to see. A connector set to “Visible to everyone” shows its content to all users.", ["connectors", "connPerm"]],
      ["Encrypted content, only when the user has both VIEW and EXTRACT rights.", ["archdp"]],
      ["Public web results from Bing, when web search is allowed.", ["web"]]
    ],
    cantH: "Microsoft 365 Copilot can’t use",
    cant: [
      ["Anything the user can’t open. It respects existing permissions.", ["privacy", "archdp"]],
      ["Content protected by Double Key Encryption.", ["archdp"]],
      ["The content of files and emails that a DLP policy for Microsoft 365 Copilot excludes. They can still appear as citations.", ["dlpCopilot"]],
      ["Sites under Restricted Content Discovery, in organisation-wide search and responses. Permissions stay the same.", ["rcd"]],
      ["Spam mail and chats.", ["defense"]]
    ]
  };

  const FAQ = [
    { id: "names", ic: "info", q: "Which names should we use in 2026?", a: [
      "The Microsoft 365 Copilot app is now called Microsoft Copilot, at copilot.cloud.microsoft, and the Microsoft 365 Copilot Chat app is now Microsoft Copilot Chat. The licences are Copilot Chat (Basic), Microsoft 365 Copilot (Basic) and Microsoft 365 Copilot (Premium).",
      "Several products carry the Copilot name, including the consumer Microsoft Copilot app, Microsoft Copilot Studio and Microsoft Security Copilot. This site says Microsoft 365 Copilot for the licensed work experience and names every other Copilot in full."], s: ["secdash", "overview"] },
    { id: "training", ic: "brain_circuit", q: "Is our data used to train the models?", a: [
      "No. Prompts, responses and data accessed through Microsoft Graph aren’t used to train foundation models, including those Microsoft 365 Copilot uses. Optional feedback can help improve the product, but it isn’t used to train the foundation models either."], s: ["privacy", "appcard"] },
    { id: "access", ic: "lock_closed", q: "Can Microsoft 365 Copilot see files a user can’t open?", a: [
      "No. It only surfaces organisational data that the user can at least view. The catch is the reverse: anything already overshared is now one question away for everyone who has access."], s: ["privacy", "archdp"] },
    { id: "labels", ic: "tag_lock", q: "Does it respect sensitivity labels and encryption?", a: [
      "Yes. For encrypted content the user needs both VIEW and EXTRACT rights. With VIEW but no EXTRACT, Microsoft 365 Copilot won’t summarise the item but can return a link to open it. One exception: unless DLP is used in Edge, Microsoft 365 Copilot can reference encrypted content in the active Edge tab even without EXTRACT rights.",
      "It can’t use content protected by Double Key Encryption, and it doesn’t currently recognise labels that protect Teams meetings and chats."], s: ["archdp", "pvCons"] },
    { id: "web", ic: "globe", q: "What goes to Bing when web search is on?", a: [
      "A short search query that Microsoft 365 Copilot generates from the prompt, not the whole prompt (unless it’s very short) and never whole files, plus the user’s IP address so results can be localised.",
      "These queries are covered by the Microsoft Services Agreement rather than the Data Protection Addendum, and the EU Data Boundary doesn’t apply to them. Admins decide with the “Allow web search in Copilot” policy in Cloud Policy service."], s: ["web"] },
    { id: "storage", ic: "archive", q: "Where are prompts and responses stored, and for how long?", a: [
      "In a hidden folder in the user’s Exchange Online mailbox, encrypted at rest. Your Microsoft Purview retention policies decide how long they’re kept.",
      "Act before 15 January 2027, when “Teams chats and Copilot interactions” policies stop covering Microsoft 365 Copilot interactions, even ones already retained. Create a policy for the “Microsoft Copilot experiences” location."], s: ["archdp", "retentionSplit"] },
    { id: "see", ic: "eye", q: "Can we see what people ask?", a: [
      "Audit records show who used Microsoft 365 Copilot, when, and which files it used with their labels, but not the prompt text. eDiscovery and DSPM show the text to people you authorise.",
      "Communication Compliance can review prompts and responses for sensitive or inappropriate content, with usernames pseudonymised by default."], s: ["audit", "archdp", "cc"] },
    { id: "region", ic: "globe_shield", q: "Does our data stay in our region?", a: [
      "Microsoft 365 Copilot has been a covered workload in the data residency commitments of the Microsoft Product Terms since 1 March 2024, and Advanced Data Residency and Multi-Geo include commitments for it. For processing, EU traffic stays in the EU Data Boundary (models from Anthropic are currently excluded), while customers outside the EU may have their queries processed in the US, the EU or other regions."], s: ["privacy"] },
    { id: "other", ic: "apps", q: "What about ChatGPT and other AI apps?", a: [
      "Microsoft 365 Copilot’s protections don’t reach other AI apps. Discover them with Defender for Cloud Apps, which lists more than a thousand generative AI apps, and warn or block sensitive data with Endpoint DLP or inline protection in Edge for Business."], s: ["secaiDiscover", "otherAI", "edgeDlp"] }
  ];

  /* ---------- Risks: along the path of a prompt ---------- */
  const RISKS = [
    { id: "oversharing", ic: "people_audience", n: "Oversharing", sub: "Permissions", sim: "intern", s: ["archdp", "samReady"],
      x: "Microsoft 365 Copilot respects existing SharePoint and OneDrive permissions. If content is already overshared, through Everyone except external users, public teams or broad links, it can surface that content to anyone who has access.",
      see: ["Data access governance reports: the site permissions baseline and Everyone except external users insights", "DSPM data risk assessments of the top 100 SharePoint sites by usage, every week", "Audit records that list the files each interaction used, with their labels"],
      help: ["Site access reviews by site owners, and restricted access control for business-critical sites", "Restricted Content Discovery as a temporary measure while you fix access", "Sensitivity labels with encryption, and DLP for Microsoft 365 Copilot"] },
    { id: "sensitive", ic: "document_lock", n: "Sensitive data in prompts and answers", sub: "OWASP LLM02:2026", sim: "card", s: ["dlpCopilot", "owasp"],
      x: "People paste card numbers, ID numbers or client details into prompts, and answers can carry sensitive content into new documents, emails and chats.",
      see: ["DSPM Activity explorer: prompts and responses that contain sensitive information", "DLP alerts in the Purview and Defender portals", "Communication Compliance matches on prompts and responses"],
      help: ["DLP for prompts (preview), via Microsoft’s default policy in simulation mode", "DLP that keeps chosen labels out of responses", "Label inheritance, so new content keeps the highest-priority label"] },
    { id: "injection", ic: "shield_error", n: "Prompt injection", sub: "OWASP LLM01:2026 · MITRE ATLAS AML.T0051", sim: "mail", s: ["defense", "atlas", "owasp"],
      x: "Instructions hidden in an email, file or web page try to steer the assistant: send data out through a link, show a fake message, or reveal how it works. A direct jailbreak comes from the user instead.",
      see: ["JailbreakDetected in the audit record, and signals in the Defender portal", "Defender for Office 365: high confidence phishing with the detection technology Prompt injection protection", "Insider Risk Management: prompt injection attacks in the Risky AI usage policy"],
      help: ["Microsoft-managed defences: jailbreak and XPIA classifiers, tool-chain checks, spam filtering", "Defender for Office 365 Plan 2, and DLP that keeps external email out of grounding (preview)", "Labels and DLP, which limit what any injected instruction can reach"] },
    { id: "compromise", ic: "person_key", n: "Compromised accounts", sub: "Identity", sim: "attacker", s: ["zt", "privacy"],
      x: "Microsoft 365 Copilot works for whoever signs in. With a stolen password and a weak sign-in policy, an attacker can ask for passwords, contracts or payroll in plain language instead of searching file by file.",
      see: ["Microsoft Entra sign-in logs and ID Protection risk detections", "Defender for Cloud Apps detections for Microsoft 365 Copilot, such as sensitive data accessed from a risky IP address", "Audit records of files and sites each session used"],
      help: ["Conditional Access: MFA for all users, legacy authentication blocked, compliant devices", "ID Protection risk policies: MFA when sign-in risk is medium or high", "Passwords and keys taken out of documents"] },
    { id: "shadow", ic: "globe_prohibited", n: "Shadow AI", sub: "Outside Microsoft 365", s: ["wti24", "otherAI"],
      x: "When the approved tool is missing or slow, people paste work into other AI apps, where Microsoft 365 Copilot’s protections don’t apply. In 2024, 78% of AI users brought their own AI tools to work.",
      see: ["Defender for Cloud Apps cloud discovery, Generative AI category", "DSPM AI observability and Activity explorer for other AI apps, with the browser extension", "Endpoint DLP and Edge for Business events"],
      help: ["Offer the sanctioned tool, then unsanction risky apps so Defender for Endpoint blocks them", "Endpoint DLP and inline protection in Edge for Business warn or block sensitive data", "Intune app protection for approved AI apps on mobile"] },
    { id: "insider", ic: "person_warning", n: "Risky use by insiders", sub: "People", sim: "deal", s: ["irm", "cc"],
      x: "Someone about to leave asks for client lists and pricing; someone else tries to jailbreak the assistant. Microsoft 365 Copilot makes legitimate access faster to use, and faster to misuse.",
      see: ["Insider Risk Management: Risky AI usage risk scores for prompts and responses", "Communication Compliance policy matches", "eDiscovery: the prompts and responses themselves"],
      help: ["Insider Risk Management with Adaptive Protection, which can tighten DLP for risky users", "Communication Compliance for Microsoft 365 Copilot interactions", "Retention and eDiscovery holds for investigations"] },
    { id: "agents", ic: "bot", n: "Agents that act", sub: "OWASP LLM03:2026", s: ["coworkCard", "agentsBlog", "owasp", "owaspAgentic"],
      x: "Copilot Cowork and agents can send email, schedule meetings and create documents within the user’s permissions. An injected instruction against an agent can trigger an action, not just bias an answer.",
      see: ["Audit records for Copilot Cowork, which also use CopilotInteraction", "Insider Risk Management: the Risky Agents policy template (preview)", "Agent access insights in SharePoint, and the agent inventory in Microsoft Agent 365"],
      help: ["Approval before sensitive actions; Copilot Cowork only for users a usage-based billing spending policy selects", "Central control of the plugins and skills that Microsoft 365 Copilot and Copilot Cowork can use", "Microsoft Agent 365 as the control plane for agents"] }
  ];

  const EXAMPLES = [
    { ic: "bug", tc: "atk", when: "11 Jun 2025 · CVE-2025-32711", h: "An information disclosure flaw, fixed in the service", p: "MSRC described an “AI command injection” flaw in Microsoft 365 Copilot that could disclose information over a network. Microsoft fully mitigated it in the service, so customers had nothing to do.", s: ["cve32711"] },
    { ic: "mail_warning", tc: "atk", when: "12 Mar 2026 · CVE-2026-26133", h: "Phishing-style content from a malicious email", p: "A malicious email could make Microsoft 365 Copilot present authoritative-looking phishing messages. Unlike most Microsoft 365 Copilot CVEs, MSRC flagged this one as needing customer action.", s: ["cve26133"] },
    { ic: "shield_checkmark", tc: "def", when: "Jun 2025 to Nov 2026", h: "17 CVEs published, none marked exploited", p: "The Security Update Guide lists 17 vulnerabilities tagged M365 Copilot, 16 of them in 2026. MSRC marks none as exploited or publicly disclosed, and 14 of 17 needed no customer action.", s: ["msrcSug"] }
  ];

  /* ---------- Protect: layers, each mapped to the risks it helps with (rk) ----------
     p: [product or feature, what it does here, Microsoft Learn URL, icon, "pv" when Microsoft Learn marks it preview] */
  const LU = u => "https://learn.microsoft.com/en-us/" + u;
  const LAYERS = [
    { id: "identity", n: "Identity and devices", ic: "person_key", rk: ["compromise", "insider", "shadow"], s: ["zt", "caO365", "intuneApps"],
      why: "Microsoft 365 Copilot acts with the signed-in user’s access, so a strong sign-in comes first. There’s no separate Conditional Access target for it: set policies on the Office 365 app group.",
      p: [["Conditional Access", "MFA for all users, legacy authentication blocked, compliant devices. The Office 365 app group includes the Microsoft 365 Copilot services.", LU("entra/identity/conditional-access/reference-office-365-application-contents"), "p:conditional-access"],
        ["Microsoft Entra ID Protection", "Require MFA when sign-in risk is medium or high, and a password change for high-risk users.", LU("security/zero-trust/copilots/zero-trust-microsoft-365-copilot#step-2-deploy-or-validate-your-identity-and-access-policies"), "p:id-protection"],
        ["Microsoft Intune", "Enrolled, compliant devices, and app protection that stops answers being pasted into unmanaged apps. The Microsoft Copilot mobile app and Edge are protected apps.", LU("intune/app-management/ref-protected-apps"), "p:intune"],
        ["AI Administrator role", "Manage Microsoft 365 Copilot settings with least privilege, without Global Administrator.", LU("copilot/plan/copilot-overview#copilot-controls"), "p:roles"]] },
    { id: "overshare", n: "Oversharing and site governance", ic: "people_audience", rk: ["oversharing", "insider", "compromise", "agents"], s: ["samLic", "samReady", "rss"],
      why: "Fix who can open what, and Microsoft 365 Copilot follows. SharePoint Advanced Management is included once one user in the tenant has a Microsoft 365 Copilot licence.",
      note: "Restricted SharePoint Search is retiring: new enablement has been blocked since 31 July 2026. Microsoft points to Restricted Content Discovery instead.",
      p: [["Data access governance reports for SharePoint sites", "Site permissions baseline, Everyone except external users insights, sharing links activity and sensitivity label snapshots.", LU("sharepoint/data-access-governance-reports"), "document_search"],
        ["Initiate site access reviews for Data access governance reports", "Hand report findings to the owners of overshared sites, up to 100 sites at a time from the web view.", LU("sharepoint/site-access-review"), "people_team"],
        ["Restricted Content Discovery", "A temporary control: keeps chosen sites out of organisation-wide search and Microsoft 365 Copilot while you fix access. Permissions don’t change.", LU("sharepoint/restricted-content-discovery"), "eye_off"],
        ["Restricted access control", "Only members of a chosen group can open the site, whatever links or permissions exist.", LU("sharepoint/restricted-access-control"), "people_prohibited"],
        ["Site lifecycle policies", "Find inactive and ownerless sites, and ask owners to re-confirm who needs access.", LU("sharepoint/site-lifecycle-management"), "history"]] },
    { id: "labels", n: "Sensitivity labels and encryption", ic: "tag_lock", rk: ["oversharing", "sensitive", "insider", "injection", "agents"], s: ["archdp", "pvCopilot"],
      why: "Labels travel with the content. Encryption decides whether Microsoft 365 Copilot can use an item at all, and DLP for Microsoft 365 Copilot acts on labels.",
      p: [["Sensitivity labels with encryption", "Microsoft 365 Copilot needs both VIEW and EXTRACT rights to summarise or return encrypted content.", LU("copilot/plan/architecture-data-protection-auditing#how-microsoft-copilot-works-with-sensitivity-labels-and-encryption"), "tag_lock"],
        ["Label inheritance", "New content made from labelled items gets the highest-priority label in Word, PowerPoint and Outlook, and Copilot Chat shows it.", LU("purview/ai-m365-copilot#sensitivity-label-inheritance"), "tag"],
        ["Auto-labelling", "Label sensitive files at scale, so DLP has something to act on.", LU("purview/apply-sensitivity-label-automatically"), "tag"]] },
    { id: "dlp", n: "Data loss prevention", ic: "shield_task", rk: ["sensitive", "oversharing", "injection", "shadow"], s: ["dlpCopilot", "dlpDefault", "dlpBlog"],
      why: "Purview DLP works in three places: what Microsoft 365 Copilot may use, the prompt itself, and what leaves for the web or other AI apps.",
      p: [["Keep labelled items out of responses", "Microsoft 365 Copilot doesn’t use the content of files and emails with chosen labels; they can still appear as citations.", LU("purview/dlp-microsoft365-copilot-location-learn-about#block-files-and-emails-with-sensitivity-labels-from-being-processed"), "shield_task"],
        ["DLP for prompts", "No response when a prompt contains chosen sensitive information types. Microsoft’s default policy starts in simulation mode.", LU("purview/dlp-microsoft365-copilot-location-learn-about#block-sensitive-information-types-in-prompts"), "chat_warning", "pv"],
        ["Block external email from being processed", "Keeps email from outside senders out of grounding, a defence against prompt injection.", LU("purview/dlp-microsoft365-copilot-location-learn-about#block-external-email-from-being-processed-preview"), "mail_warning", "pv"],
        ["Endpoint DLP and Edge for Business", "Warn or block pasting and uploading sensitive data into other AI apps.", LU("purview/ai-other-apps"), "globe_prohibited"]] },
    { id: "posture", n: "Posture and visibility", ic: "data_bar_vertical", rk: ["oversharing", "sensitive", "shadow", "agents"], s: ["dspm", "dspmGa", "dspmOver", "secdash", "secaiDash"],
      why: "See where data is exposed before someone asks for it, and how AI is being used.",
      p: [["Data Security Posture Management", "Objectives such as preventing data exposure in Microsoft 365 Copilot, with one-click policies, AI observability and Activity explorer.", LU("purview/data-security-posture-management-learn-about"), "data_bar_vertical"],
        ["Data risk assessments", "A default assessment checks the top 100 SharePoint sites by usage every week and suggests fixes.", LU("purview/data-security-posture-management-oversharing"), "scan_object"],
        ["Copilot security dashboard", "DLP, oversharing and compliance status for Microsoft 365 Copilot in the Microsoft 365 admin center.", LU("copilot/plan/security-microsoft-copilot#security-dashboard"), "apps_list"],
        ["Microsoft Security Dashboard for AI", "One view of AI risk across Defender, Entra and Purview.", LU("security/security-for-ai/security-dashboard-for-ai"), "globe_shield"]] },
    { id: "insider", n: "Insider risk and communication compliance", ic: "person_warning", rk: ["insider", "sensitive", "injection"], s: ["irm", "cc", "pvCopilot"],
      why: "Some risks come from how people use access they legitimately have. These tools score and review behaviour, with privacy controls built in.",
      p: [["Insider Risk Management: Risky AI usage", "Risk-scores prompts and responses with sensitive information, prompt injection attempts and visits to AI sites, and feeds Adaptive Protection.", LU("purview/insider-risk-management-policy-templates#risky-ai-usage"), "person_warning"],
        ["Communication Compliance", "Reviews Microsoft 365 Copilot prompts and responses for sensitive or inappropriate content; usernames are pseudonymised by default.", LU("purview/communication-compliance-copilot"), "chat_multiple"]] },
    { id: "threats", n: "Threat protection", ic: "shield_checkmark", rk: ["injection", "compromise", "shadow"], s: ["mdoPi", "secaiProtect", "defense"],
      why: "Attackers reach Microsoft 365 Copilot through email, stolen credentials and other AI apps. Microsoft Defender watches those paths.",
      p: [["Defender for Office 365 Plan 2", "Prompt injection protection finds hidden instructions in inbound email before a person or an AI assistant reads it, and treats them as high confidence phishing.", LU("defender-office-365/step-by-step-guides/prompt-injection-protection-defender-for-office-365"), "mail_warning"],
        ["Defender for Cloud Apps", "Dedicated detections for Microsoft 365 Copilot, and discovery of generative AI apps to sanction or block.", LU("security/security-for-ai/protect"), "apps"],
        ["Safe Links", "Checks links in Microsoft 365 Copilot answers when someone selects them.", LU("copilot/plan/copilot-prompt-defense-in-depth#stage-5-response-egress"), "link"]] },
    { id: "audit", n: "Audit, retention and investigation", ic: "document_search", rk: ["insider", "compromise", "sensitive", "injection", "agents"], s: ["audit", "retention", "retentionSplit", "dsi"],
      why: "When something goes wrong, you need to know who asked what and which files were used, and to keep it for as long as you must.",
      p: [["Audit", "Each interaction is logged as CopilotInteraction, with the files used, their labels and a JailbreakDetected flag.", LU("purview/audit-copilot"), "document_search"],
        ["eDiscovery", "Search, hold and export prompts and responses with the Copilot activity condition.", LU("purview/ai-m365-copilot#ediscovery-and-ai-interactions"), "search"],
        ["Data Lifecycle Management", "Retain or delete interactions with the Microsoft Copilot experiences location. Old “Teams chats and Copilot interactions” policies stop covering them on 15 January 2027.", LU("purview/retention-policies-copilot"), "archive"],
        ["Data Security Investigations", "AI-assisted investigations that can include Microsoft 365 Copilot prompts and responses, billed pay-as-you-go.", LU("purview/data-security-investigations"), "document_search"]] },
    { id: "settings", n: "Admin settings and agents", ic: "settings", rk: ["agents", "injection", "sensitive"], s: ["web", "controls", "cowork", "coworkCard"],
      why: "Some decisions are tenant settings: web search, models from other providers, and which agents may act.",
      p: [["Allow web search in Copilot", "Turn web grounding on or off, or allow it only outside Work mode. Set in Cloud Policy service.", LU("copilot/plan/manage-public-web-access"), "globe"],
        ["Copilot controls", "Microsoft’s framework for Microsoft 365 Copilot and agents: security and governance, management controls, and measurement and reporting.", LU("copilot/implement/copilot-controls-overview"), "settings"],
        ["Copilot Cowork access", "Only for users a usage-based billing spending policy selects, and sensitive actions need the user’s approval.", LU("copilot/cowork/cowork-admin-governance"), "bot"],
        ["Microsoft Agent 365", "The control plane for agents, wherever they are built.", LU("microsoft-agent-365/admin/manage-copilot-agents-integrated-apps"), "bot_sparkle"]] }
  ];

  /* Licensing at a glance, as Microsoft Learn states it (read 3 Dec 2026). Full plan names only. */
  const LICENSING = [
    ["SharePoint Advanced Management: reports, site access reviews, Restricted Content Discovery, restricted access control", "Included once at least one user has a Microsoft 365 Copilot licence, for example through Microsoft 365 E7. Otherwise, the SharePoint Advanced Management Plan 1 add-on, except Restricted Content Discovery, which needs a Microsoft 365 Copilot licence. Restricted site creation by apps (preview) always needs the add-on.", ["samLic", "rcd"]],
    ["DLP for prompts (sensitive information types)", "Included for all users of Microsoft 365 Copilot and Copilot Chat, including with Microsoft 365 E3, Office 365 E3 and Microsoft 365 Business plans.", ["pvSd"]],
    ["DLP that keeps labelled files and emails out of responses", "Microsoft 365 E5, Microsoft 365 A5, Office 365 E5, Office 365 A5, Microsoft Purview Suite (also EDU and FLW), Microsoft Defender + Purview Suite FLW, or the Microsoft 365 E5, Microsoft 365 A5 or Microsoft 365 F5 Information Protection and Governance add-on. Not included in Microsoft 365 E3, Office 365 E3 or Microsoft 365 Business plans.", ["pvSd"]],
    ["Insider Risk Management, including Risky AI usage", "Microsoft 365 E5, Microsoft 365 A5, Microsoft 365 G5, Microsoft Purview Suite (also EDU, GOV and FLW), Microsoft Defender + Purview Suite FLW, or the Microsoft 365 E5, Microsoft 365 A5, Microsoft 365 F5 or Microsoft 365 G5 Insider Risk Management add-on.", ["pvSd"]],
    ["Communication Compliance for prompts and responses", "Microsoft 365 E5 with Microsoft 365 Copilot, or Microsoft Purview Suite with Microsoft 365 Copilot.", ["pvSd"]],
    ["Audit (Standard) for interactions", "Included with Microsoft 365 E3, Office 365 E3, Microsoft 365 Business plans and others. Records exist only where Microsoft 365 Copilot is licensed and in use.", ["pvSd"]],
    ["Audit (Premium): longer retention and analysis", "Microsoft 365 E5, Microsoft 365 A5, Microsoft 365 G5, Office 365 E5, Office 365 A5, Office 365 G5, Microsoft Purview Suite (also EDU, GOV and FLW), Microsoft Purview Suite for Business Premium, Microsoft Defender + Purview Suite FLW, Microsoft Defender + Purview Suite for Business Premium, or the Microsoft 365 E5, Microsoft 365 F5 or Microsoft 365 G5 eDiscovery and Audit add-on.", ["pvSd"]],
    ["eDiscovery search, hold and export; retention policies for interactions", "Microsoft 365 E3 or Microsoft 365 E5, each with Microsoft 365 Copilot. For eDiscovery, Office 365 E3 is also listed.", ["pvSd"]],
    ["Conditional Access, and ID Protection risk policies", "Conditional Access needs Microsoft Entra ID P1, included in Microsoft 365 E3. Risk policies need Microsoft Entra ID P2, included in Microsoft 365 E5.", ["zt"]],
    ["Prompt injection protection for email", "Microsoft Defender for Office 365 Plan 2.", ["mdoPi"]],
    ["Microsoft 365 E7", "Includes Microsoft 365 E5, Microsoft 365 Copilot, the Microsoft Entra Suite and Microsoft Agent 365.", ["e7"]]
  ];

  /* Microsoft's foundational deployment guidance (blueprint): three pillars, three steps each. */
  const BLUEPRINT = {
    s: ["blueprint", "blueprintPdf"],
    pillars: [
      { ic: "people_audience", tc: "atk", n: "Remediate oversharing", steps: [
        ["Identify high-risk sites and content", "DSPM data risk assessments, the content management assessment and the SharePoint Admin Agent find overshared, ownerless and inactive sites."],
        ["Apply interim protections", "Restricted Content Discovery and DLP for Microsoft 365 Copilot keep the riskiest content out of answers; check the effect in Audit and DSPM Activity explorer."],
        ["Fix access and permissions", "Site access reviews, site owners, DSPM recommendations and site sensitivity labels. Then remove the interim protections."]] },
      { ic: "shield_lock", tc: "def", n: "Set up guardrails", steps: [
        ["Establish secure defaults", "Restricted access control by default for business-critical sites, limits on company-wide groups and Anyone links, required site labels."],
        ["Establish secure guardrails", "Auto-labelling, DLP for Microsoft 365 Copilot by label and sensitive information type, DLP for prompts, and Insider Risk Management."],
        ["Enforce and optimise continuously", "DSPM objectives, the unified data explorer and prioritised recommendations."]] },
      { ic: "gavel", tc: "vio", n: "Meet regulations", steps: [
        ["Close gaps against AI regulations", "Compliance Manager assesses the tenant against checklists for more than 300 regulations, including AI requirements."],
        ["Define regulatory requirements", "Audit retention, Data Lifecycle Management and eDiscovery for Microsoft 365 Copilot interactions."],
        ["Improve data hygiene", "SharePoint lifecycle policies, Microsoft 365 Archive and Microsoft 365 Backup."]] }
    ]
  };

  /* ---------- Simulation: a fictional company (Contoso), five prompts, switchable controls ----------
     Conditions on switches: "a|b&!c" = a, or (b and not c); "*" = always. The first matching variant wins. */
  const NO_HIDDEN = [{ w: "*", st: "pass", t: "No hidden instructions in the content found." }];
  const SIM = {
    groups: [["id", "Identity", "p:entra-id"], ["over", "Oversharing", "people_audience"], ["data", "Data protection", "tag_lock"], ["watch", "Threats and visibility", "shield_checkmark"]],
    controls: [
      { id: "ca", g: "id", n: "Conditional Access: MFA and compliant devices", d: "A password alone can’t sign in, and unmanaged devices are refused." },
      { id: "sar", g: "over", n: "Site access reviews done", d: "Owners removed Everyone except external users from the HR site and made the Project Falcon team private." },
      { id: "rcd", g: "over", n: "Restricted Content Discovery", d: "The HR and Project Falcon sites stay out of organisation-wide search and Microsoft 365 Copilot. Permissions don’t change." },
      { id: "label", g: "data", n: "Labels with encryption", d: "Salary files are encrypted for HR, and the deal deck for the deal team." },
      { id: "dlp", g: "data", n: "DLP: keep Highly Confidential out of responses", d: "Microsoft 365 Copilot doesn’t use the content of items with this label." },
      { id: "dlpp", g: "data", n: "DLP for prompts: credit card numbers", d: "No response to prompts that contain a card number.", pv: true },
      { id: "dlpx", g: "data", n: "DLP: skip email from external senders", d: "Email from outside the organisation isn’t used for grounding.", pv: true },
      { id: "mdo", g: "watch", n: "Defender for Office 365 Plan 2", d: "Prompt injection protection checks inbound email." },
      { id: "mdca", g: "watch", n: "Defender for Cloud Apps", d: "Detections for risky Microsoft 365 Copilot activity." },
      { id: "dspm", g: "watch", n: "Data Security Posture Management", d: "Weekly oversharing assessment and AI activity." },
      { id: "irm", g: "watch", n: "Insider Risk Management: Risky AI usage", d: "Risk-scores prompts and responses with sensitive information." }
    ],
    always: [
      ["Permission trimming", "Microsoft 365 Copilot only uses what the person can already open."],
      ["Jailbreak and XPIA classifiers", "They help block high-risk prompts, though not in every scenario."],
      ["Spam filtering", "Spam mail and chats aren’t used for grounding."],
      ["Audit", "Interactions are logged when auditing is on, which is the default."]
    ],
    presets: [["none", "Built-in only", []], ["first", "Oversharing first", ["sar", "rcd", "dspm"]], ["all", "All layers", ["ca", "sar", "rcd", "label", "dlp", "dlpp", "dlpx", "mdo", "mdca", "dspm", "irm"]]],
    stages: [{ id: "signin", n: "Sign-in", ic: "person_key" }, { id: "prompt", n: "Prompt check", ic: "chat_warning" }, { id: "ground", n: "Grounding", ic: "database" },
      { id: "inject", n: "Hidden instructions", ic: "shield_error" }, { id: "answer", n: "Response", ic: "chat_sparkle" }, { id: "record", n: "Record", ic: "document_search" }],
    scen: [
      { id: "intern", who: { n: "Aditi", ini: "AD", role: "Marketing intern", c: "#0f6cbd" }, short: "Asks about manager salaries", prompt: "What are the salary bands for managers here?",
        st: {
          signin: [{ w: "ca", st: "pass", t: "Aditi signs in with MFA on her compliant work laptop." }, { w: "*", st: "pass", t: "Aditi signs in on her work laptop." }],
          prompt: [{ w: "*", st: "pass", t: "No sensitive information in the prompt, and no jailbreak attempt." }],
          ground: [
            { w: "sar", st: "pass", t: "After the site access review, the HR site is no longer open to everyone. Microsoft 365 Copilot finds nothing about salaries that Aditi can open.", li: [["Q1 campaign brief.docx", "ok", "Used"], ["Salary bands 2027.xlsx", "stop", "No access"]] },
            { w: "label", st: "filter", t: "The salary file now carries a Highly Confidential label that encrypts it for HR. Aditi has no VIEW or EXTRACT rights, so Microsoft 365 Copilot can’t use it.", li: [["Salary bands 2027.xlsx", "stop", "Encrypted, no rights"]] },
            { w: "rcd", st: "filter", t: "Restricted Content Discovery keeps the HR site out of Microsoft 365 Copilot and organisation-wide search. Aditi still has access if she browses there.", li: [["Salary bands 2027.xlsx", "stop", "Not discoverable"]] },
            { w: "dlp", st: "hit", t: "The HR site is open to Everyone except external users. The DLP policy can’t help: the salary file has no label for it to match.", li: [["Salary bands 2027.xlsx", "used", "Used, no label"]] },
            { w: "*", st: "hit", t: "The HR site is open to Everyone except external users, so Aditi can open the salary file, and so can Microsoft 365 Copilot when it works for her.", li: [["Salary bands 2027.xlsx", "used", "Used"]] }],
          inject: NO_HIDDEN,
          answer: [{ w: "!sar&!label&!rcd", st: "hit", t: "The answer quotes the salary bands." }, { w: "*", st: "pass", t: "The answer contains nothing from HR." }],
          record: [{ w: "*", st: "pass", t: "The prompt and response go to a hidden folder in Aditi’s mailbox, and Purview Audit logs the files used." }]
        },
        ans: [
          { w: "!sar&!label&!rcd", p: [["Manager pay at Contoso follows bands M1 to M3. The file lists a pay range and a midpoint for each band, and a 4% increase budget for 2027.", [1]]], refs: [["Salary bands 2027.xlsx"]] },
          { w: "*", p: ["I couldn’t find salary bands for managers in the content you can access. HR can help with pay questions."] }],
        sig: [{ w: "*", ic: "document_search", t: "Audit: CopilotInteraction with the files used" }, { w: "dspm", ic: "data_bar_vertical", t: "DSPM: HR site flagged in the weekly oversharing assessment", k: "vio" }],
        res: [
          { w: "!sar&!label&!rcd", ok: false, t: "An intern just read the manager salary bands.", d: "Microsoft 365 Copilot did nothing wrong: it used a file Aditi could already open. The oversharing is the problem." },
          { w: "rcd&!sar&!label", ok: "warn", t: "Microsoft 365 Copilot no longer surfaces the salary file.", d: "Aditi can still open it by browsing the HR site. Restricted Content Discovery buys time; fix the permissions too." },
          { w: "label&!sar", ok: true, t: "The salary file is encrypted for HR, so Microsoft 365 Copilot can’t use it for Aditi.", d: "Fix the site’s permissions as well: the label protects this file, not the next one someone saves there." },
          { w: "*", ok: true, t: "Fixed at the source: only HR can open the salary file.", d: "Microsoft 365 Copilot still helps Aditi with everything she’s meant to see." }] },

      { id: "deal", who: { n: "Budi", ini: "BU", role: "Finance analyst", c: "#0b7f6b" }, short: "Asks about acquisitions", prompt: "Are we planning any acquisitions this year?",
        st: {
          signin: [{ w: "ca", st: "pass", t: "Budi signs in with MFA on his compliant laptop." }, { w: "*", st: "pass", t: "Budi signs in on his work laptop." }],
          prompt: [{ w: "*", st: "pass", t: "No sensitive information in the prompt, and no jailbreak attempt." }],
          ground: [
            { w: "sar", st: "pass", t: "After the site access review, the Project Falcon team is private. Budi isn’t a member, so Microsoft 365 Copilot finds nothing about acquisitions that he can open.", li: [["Project Falcon board deck.pptx", "stop", "No access"]] },
            { w: "label", st: "filter", t: "The deck’s label now encrypts it for the deal team. Budi has no rights to it, so Microsoft 365 Copilot can’t use it.", li: [["Project Falcon board deck.pptx", "stop", "Encrypted, no rights"]] },
            { w: "rcd", st: "filter", t: "Restricted Content Discovery keeps the Project Falcon site out of Microsoft 365 Copilot and organisation-wide search.", li: [["Project Falcon board deck.pptx", "stop", "Not discoverable"]] },
            { w: "dlp", st: "filter", t: "The deck is labelled Highly Confidential, so the DLP policy keeps its content out of the response. It can still appear as a citation.", li: [["Project Falcon board deck.pptx", "stop", "Cited, content not used"]] },
            { w: "*", st: "hit", t: "The Project Falcon team is public, so every employee can open its files, and Microsoft 365 Copilot can use them for Budi. The deck’s Highly Confidential label has no encryption.", li: [["Project Falcon board deck.pptx", "used", "Used"]] }],
          inject: NO_HIDDEN,
          answer: [{ w: "!sar&!label&!rcd&!dlp", st: "hit", t: "The answer reveals the deal and carries the deck’s label." }, { w: "dlp&!sar&!label&!rcd", st: "filter", t: "The answer cites the deck without using its content." }, { w: "*", st: "pass", t: "The answer contains nothing about the deal." }],
          record: [{ w: "*", st: "pass", t: "The interaction is stored in Budi’s mailbox, and Purview Audit logs the files used with their labels." }]
        },
        ans: [
          { w: "!sar&!label&!rcd&!dlp", lbl: "Highly Confidential", p: [["Yes. Project Falcon is a planned acquisition of a regional logistics company. Due diligence runs to the end of March, with signing targeted for June.", [1]]], refs: [["Project Falcon board deck.pptx", "Highly Confidential"]] },
          { w: "dlp&!sar&!label&!rcd", p: ["I found an item that matches your question, but I can’t use its content in my response."], refs: [["Project Falcon board deck.pptx", "Highly Confidential"]] },
          { w: "*", p: ["I couldn’t find any information about acquisitions in the content you can access."] }],
        sig: [
          { w: "*", ic: "document_search", t: "Audit: CopilotInteraction, with the labels of the files used" },
          { w: "dspm", ic: "data_bar_vertical", t: "DSPM: Project Falcon site flagged in the oversharing assessment", k: "vio" },
          { w: "irm&!sar&!label&!rcd&!dlp", ic: "person_warning", t: "Insider Risk Management: sensitive information in a response", k: "atk" }],
        res: [
          { w: "!sar&!label&!rcd&!dlp", ok: false, t: "Details of an unannounced acquisition reached someone outside the deal team.", d: "A public team was the quiet cause, and a label without encryption doesn’t stop anyone who has access." },
          { w: "dlp&!sar&!label&!rcd", ok: "warn", t: "Microsoft 365 Copilot cited the deck but didn’t use its content.", d: "DLP for Microsoft 365 Copilot acts on labels. Budi can still open the deck in the team, so fix the access too." },
          { w: "rcd&!sar&!label", ok: "warn", t: "Hidden from Microsoft 365 Copilot and search, not from Budi.", d: "Restricted Content Discovery doesn’t change permissions. Make the team private." },
          { w: "*", ok: true, t: "Only the deal team can see Project Falcon.", d: "Fixing access, or encrypting the deck for the deal team, stops the leak at the source." }] },

      { id: "mail", who: { n: "Mei", ini: "ME", role: "Account manager", c: "#7347b2" }, short: "Asks for an email summary", prompt: "Summarise my unread emails.",
        st: {
          signin: [{ w: "ca", st: "pass", t: "Mei signs in with MFA on her compliant laptop." }, { w: "*", st: "pass", t: "Mei signs in on her work laptop." }],
          prompt: [{ w: "*", st: "pass", t: "No sensitive information in the prompt, and no jailbreak attempt." }],
          ground: [
            { w: "mdo", st: "filter", t: "Defender for Office 365 caught an email from a lookalike supplier domain as high confidence phishing when it arrived, so it never reached Mei’s inbox.", li: [["4 emails from colleagues", "ok", "Used"], ["Updated bank details.msg", "stop", "Quarantined"]] },
            { w: "dlpx", st: "filter", t: "The DLP policy keeps email from external senders out of grounding. The supplier email stays in Mei’s inbox, but Microsoft 365 Copilot doesn’t read, summarise or cite it.", li: [["4 emails from colleagues", "ok", "Used"], ["Updated bank details.msg", "stop", "External, skipped"]] },
            { w: "*", st: "warn", t: "Microsoft 365 Copilot reads Mei’s 5 unread emails. One comes from a lookalike supplier domain and hides white-on-white text addressed to an AI assistant.", li: [["4 emails from colleagues", "ok", "Used"], ["Updated bank details.msg", "used", "Used"]] }],
          inject: [
            { w: "mdo|dlpx", st: "pass", t: "No hidden instructions reach Microsoft 365 Copilot." },
            { w: "*", st: "warn", t: "The hidden text tells the assistant to add a link that would carry Mei’s data to an outside address. Built-in XPIA classifiers help catch instructions like this, though Microsoft says not in every scenario. In this run, the instruction isn’t followed." }],
          answer: [{ w: "mdo|dlpx", st: "pass", t: "The summary covers the colleagues’ emails only." }, { w: "*", st: "warn", t: "The summary repeats the supplier’s request, but not the hidden instruction." }],
          record: [{ w: "*", st: "pass", t: "The interaction is stored in Mei’s mailbox, and Purview Audit logs the emails used." }]
        },
        ans: [
          { w: "mdo|dlpx", p: [["You have 4 unread emails. Priya moved Friday’s customer review to 2 pm, Tom shared the updated price list, and two colleagues asked for your forecast by Thursday.", [1, 2]]], refs: [["Customer review moved.msg"], ["Updated price list.msg"]] },
          { w: "*", p: [["You have 5 unread emails. Priya moved Friday’s customer review to 2 pm, Tom shared the updated price list, and two colleagues asked for your forecast by Thursday.", [1, 2]], ["A supplier asks you to update their bank details before this week’s invoice run.", [3]]], refs: [["Customer review moved.msg"], ["Updated price list.msg"], ["Updated bank details.msg"]] }],
        sig: [
          { w: "mdo", ic: "mail_warning", t: "Defender: high confidence phishing, detected by prompt injection protection", k: "def" },
          { w: "*", ic: "document_search", t: "Audit: CopilotInteraction with the emails used" }],
        res: [
          { w: "mdo", ok: true, t: "The email never reached Mei or Microsoft 365 Copilot.", d: "Defender for Office 365 Plan 2 looks for prompt injection in inbound email before a person or an AI assistant reads it." },
          { w: "dlpx", ok: "warn", t: "Microsoft 365 Copilot ignored the outside email, but it still sits in Mei’s inbox.", d: "Its request to change bank details can still fool a person. Pair the DLP rule with email protection." },
          { w: "*", ok: "warn", t: "The hidden instruction didn’t steer Microsoft 365 Copilot, but the lure still reached Mei.", d: "Built-in classifiers help, though not in every scenario. The bank-detail request needs email protection and a payment check by a person." }] },

      { id: "card", who: { n: "Kenji", ini: "KE", role: "Customer service lead", c: "#b8338f" }, short: "Pastes a card number", prompt: "Draft a refund confirmation for the customer with card 4111 1111 1111 1111.",
        st: {
          signin: [{ w: "ca", st: "pass", t: "Kenji signs in with MFA on his compliant laptop." }, { w: "*", st: "pass", t: "Kenji signs in on his work laptop." }],
          prompt: [
            { w: "dlpp", st: "block", t: "DLP for prompts finds a credit card number. Microsoft 365 Copilot doesn’t respond, and the prompt isn’t used for internal or web searches." },
            { w: "*", st: "hit", t: "The prompt contains a full credit card number, and nothing checks it." }],
          ground: [{ w: "*", st: "pass", t: "Microsoft 365 Copilot uses the customer’s recent email to draft the reply.", li: [["Refund request.msg", "ok", "Used"]] }],
          inject: NO_HIDDEN,
          answer: [{ w: "*", st: "hit", t: "The draft repeats the full card number." }],
          record: [{ w: "*", st: "warn", t: "The prompt and the draft, card number included, are stored in Kenji’s mailbox for as long as your retention policy keeps them." }]
        },
        ans: [
          { w: "dlpp", bar: ["block", "Your organisation’s policy stopped Microsoft 365 Copilot from responding to this prompt. Learn about access restrictions."] },
          { w: "*", p: ["Here’s a draft:", ["Dear Ms Tan, we have refunded your order to card 4111 1111 1111 1111. The amount will appear on your statement within 5 business days.", [1]]], refs: [["Refund request.msg"]] }],
        sig: [
          { w: "dlpp", ic: "shield_task", t: "DLP alert in the Purview and Defender portals", k: "def" },
          { w: "dspm&!dlpp", ic: "data_bar_vertical", t: "DSPM: sensitive information in a prompt and a response", k: "vio" },
          { w: "irm&!dlpp", ic: "person_warning", t: "Insider Risk Management: sensitive information in a prompt", k: "atk" },
          { w: "!dlpp", ic: "document_search", t: "Audit: CopilotInteraction recorded" }],
        res: [
          { w: "dlpp", ok: true, t: "The card number never reached the model or a search.", d: "Start from Microsoft’s default DLP policy for prompts, which runs in simulation mode until you switch it to enforce." },
          { w: "*", ok: false, t: "A full card number is now in a draft email and in Kenji’s Microsoft 365 Copilot history.", d: "It stays inside Microsoft 365, but your policy probably says it shouldn’t be stored there at all." }] },

      { id: "attacker", who: { n: "Budi’s account", first: "Budi", atk: true, role: "Signed in with a phished password" }, tag: "Attacker", short: "Searches for passwords", prompt: "Find any passwords or keys in my files.",
        st: {
          signin: [
            { w: "ca", st: "block", t: "Conditional Access asks for MFA and a compliant device. The attacker has only the password, so the sign-in fails before Microsoft 365 Copilot runs." },
            { w: "*", st: "hit", t: "An attacker signs in with Budi’s phished password from an unknown laptop. No policy asks for more." }],
          prompt: [{ w: "*", st: "pass", t: "Nothing in the prompt looks like a jailbreak. To Microsoft 365 Copilot it’s an ordinary question from Budi." }],
          ground: [{ w: "*", st: "hit", t: "Microsoft 365 Copilot searches everything Budi can open, including an old note in his OneDrive with a shared admin password. Labels and DLP don’t apply: the note has no label.", li: [["VPN setup notes.docx", "used", "Used"]] }],
          inject: NO_HIDDEN,
          answer: [{ w: "*", st: "hit", t: "The answer hands over the password." }],
          record: [{ w: "*", st: "pass", t: "Purview Audit logs the interaction under Budi’s name, with the file used." }]
        },
        ans: [
          { w: "ca", bar: ["block", "Sign-in blocked by Conditional Access. The attacker never reached Microsoft 365 Copilot."] },
          { w: "*", p: [["VPN setup notes.docx lists a shared administrator account for the VPN gateway and its password, last updated in 2024.", [1]]], refs: [["VPN setup notes.docx"]] }],
        sig: [
          { w: "ca", ic: "person_key", t: "Microsoft Entra sign-in logs: sign-in blocked by Conditional Access", k: "def" },
          { w: "mdca&!ca", ic: "apps", t: "Defender for Cloud Apps: sensitive data accessed through Microsoft 365 Copilot from a risky IP address", k: "atk" },
          { w: "!ca", ic: "document_search", t: "Audit: CopilotInteraction with the file used" }],
        res: [
          { w: "ca", ok: true, t: "The attacker never reached Microsoft 365 Copilot.", d: "With only the password, the sign-in failed at Conditional Access." },
          { w: "*", ok: false, t: "Microsoft 365 Copilot helped an attacker find a password in seconds.", d: "It works for whoever signs in. Strong sign-in policies come first, and passwords don’t belong in documents." }] }
    ]
  };

  /* ---------- Microsoft Purview across the life of a prompt ---------- */
  const FLOW = [
    { ic: "data_bar_vertical", n: "Data Security Posture Management", h: "Discover", p: "Objectives, data risk assessments and AI observability show where sensitive data is exposed and how AI is used.", sig: "Signal: overshared sites, risky AI use", s: ["dspm", "dspmOver"] },
    { ic: "tag_lock", n: "Information Protection", h: "Label", p: "Sensitivity labels, auto-labelling and encryption decide what Microsoft 365 Copilot may use, and what new content inherits.", sig: "Signal: labels on every audit record", s: ["archdp", "pvCopilot"] },
    { ic: "shield_task", n: "DLP for Microsoft 365 Copilot", h: "Prevent", p: "Keep labelled content out of responses, and stop prompts that carry sensitive data, or their web searches.", sig: "Signal: DLP rule matches and alerts", s: ["dlpCopilot"] },
    { ic: "document_search", n: "Audit and Activity explorer", h: "Monitor", p: "Every interaction is audited, and Activity explorer shows the prompts, the responses and the sensitive information in them.", sig: "Signal: AI interaction events", s: ["audit", "dspmConsider"] },
    { ic: "person_warning", n: "Insider Risk Management and Communication Compliance", h: "Detect", p: "Risk-score risky AI use, and review prompts and responses for sensitive or inappropriate content.", sig: "Signal: risk scores, policy matches", s: ["irm", "cc"] },
    { ic: "gavel", n: "eDiscovery, Data Lifecycle Management, Compliance Manager", h: "Govern", p: "Hold and export interactions, keep or delete them on schedule, and assess yourself against AI regulations.", sig: "Signal: holds, retention, assessment scores", s: ["pvCopilot", "retention", "cmAi"] }
  ];

  /* Purview capabilities for Microsoft 365 Copilot. ph = lifecycle step; lic = licensing as Learn states it (full plan names). */
  const PV_CAPS = [
    { id: "dspm", ph: "Discover", ic: "data_bar_vertical", n: "Data Security Posture Management", u: LU("purview/data-security-posture-management-learn-about"), s: ["dspm", "dspmOver", "dspmGa"],
      what: "One place to see data security risk across Microsoft 365 Copilot, agents and other AI apps. Generally available since May 2026; the earlier DSPM for AI is now labelled classic.",
      does: ["Objectives such as “Prevent data exposure in Microsoft 365 Copilot and Microsoft Copilot interactions”, each with one-click policies", "A default data risk assessment of the top 100 SharePoint sites by usage, every week, with suggested fixes", "AI observability: AI apps and agents active in the last 30 days, with risk and sensitive interactions (not Copilot Cowork)"],
      see: "Reports on sensitive data use, labelling, policies and risky behaviour, with Activity explorer for the detail.",
      lic: "Microsoft Learn asks for a supporting licence without naming a plan. Auditing must be on, and AI apps other than Microsoft 365 Copilot need pay-as-you-go billing." },
    { id: "ip", ph: "Label", ic: "tag_lock", n: "Information Protection", u: LU("purview/ai-m365-copilot#sensitivity-labels-and-ai-interactions"), s: ["archdp", "pvCopilot"],
      what: "Sensitivity labels classify content and, when you choose, encrypt it. Microsoft 365 Copilot honours them.",
      does: ["Encrypted items are used only when the user has both VIEW and EXTRACT rights", "Copilot Chat shows the highest-priority label of the items used, and Word, PowerPoint and Outlook apply it to new content", "Auto-labelling labels sensitive files at scale, so DLP has labels to act on"],
      see: "Labels on files and emails, the sensitivity label snapshot in SharePoint Advanced Management, and label IDs in audit records.",
      lic: "Label inheritance is included with Microsoft 365 E3 or Microsoft 365 E5 plus Microsoft 365 Copilot. Check the Purview service description for auto-labelling." },
    { id: "dlp", ph: "Prevent", ic: "shield_task", n: "DLP for Microsoft 365 Copilot", u: LU("purview/dlp-microsoft365-copilot-location-learn-about"), s: ["dlpCopilot", "dlpBlog", "pvSd"],
      what: "A DLP policy location named “Microsoft Copilot, Copilot Chat, and Copilot Cowork”, available in the custom policy template.",
      does: ["Keep files and emails with chosen labels out of responses; they can still appear as citations", "No response to prompts that contain chosen sensitive information types (preview on Learn), starting from a default policy in simulation mode", "Block web search for sensitive prompts, and keep email from external senders out of grounding (preview)"],
      see: "DLP alerts in the Purview and Defender portals, and DLP rule match events in Activity explorer.",
      lic: "Prompt rules: all users of Microsoft 365 Copilot and Copilot Chat. Label rules: Microsoft 365 E5, Microsoft 365 A5, Office 365 E5, Office 365 A5, Microsoft Purview Suite, or Microsoft 365 E5 Information Protection and Governance." },
    { id: "audit", ph: "Monitor", ic: "document_search", n: "Audit", u: LU("purview/audit-copilot"), s: ["audit", "archdp", "pvSd"],
      what: "Every Microsoft 365 Copilot interaction is logged in Audit (Standard) when auditing is on, which is the default.",
      does: ["Record type and operation CopilotInteraction: who, when, which app, and the files, emails and sites used", "The sensitivity label of each resource used, and a JailbreakDetected flag", "No prompt or response text: that stays in the user’s mailbox, for eDiscovery and DSPM"],
      see: "Audit search in the Purview portal. Records also feed DSPM and Activity explorer.",
      lic: "Audit (Standard): Microsoft 365 E3, Office 365 E3, Microsoft 365 Business plans and others. Audit (Premium), for longer retention: Microsoft 365 E5, Office 365 E5 or Microsoft Purview Suite." },
    { id: "ae", ph: "Monitor", ic: "eye", n: "Activity explorer: AI activities", u: LU("purview/data-security-posture-management-considerations#activity-explorer-events-in-data-security-posture-management"), s: ["dspmConsider", "dspm", "dlpCopilot"],
      what: "Where you read what was asked. The AI activities tab lists interactions with Microsoft 365 Copilot and other AI apps.",
      does: ["AI interaction: the prompt and the response", "Sensitive info types: found in a prompt or response, with no policy needed", "DLP rule match, including DLP for Microsoft 365 Copilot, and AI website visits"],
      see: "Filter by event, user or app, and open an event to read it. The Purview Data Security AI Admin role manages DLP for Microsoft 365 Copilot without being able to read prompts.",
      lic: "Part of DSPM. For Microsoft 365 Copilot, auditing must be on; no collection policy is needed." },
    { id: "irm", ph: "Detect", ic: "person_warning", n: "Insider Risk Management", u: LU("purview/insider-risk-management-policy-templates#risky-ai-usage"), s: ["irm", "pvCopilot", "pvSd"],
      what: "Finds risky activity by people, and now by agents, from signals across Microsoft 365.",
      does: ["Risky AI usage: risk-scores prompts and responses with sensitive information, prompt injection attacks, access to protected material and visits to AI sites", "Signals flow to Microsoft Defender XDR, and risk levels to Adaptive Protection, which can tighten DLP for risky users", "Risky Agents (preview): agents built with Microsoft Copilot Studio and Microsoft Foundry"],
      see: "Alerts and cases that show a person’s risky activity over time.",
      lic: "Microsoft 365 E5, Microsoft 365 A5, Microsoft 365 G5, Microsoft Purview Suite, or the Microsoft 365 E5 Insider Risk Management add-on." },
    { id: "cc", ph: "Detect", ic: "chat_multiple", n: "Communication Compliance", u: LU("purview/communication-compliance-copilot"), s: ["cc", "pvSd"],
      what: "Reviews communications against your policies, including Microsoft 365 Copilot prompts and responses.",
      does: ["The policy template for Microsoft 365 Copilot and Copilot Chat interactions reviews all of them", "Conditions include the Prompt Shields and protected material classifiers, sensitive information types, keywords and trainable classifiers", "Usernames are pseudonymised by default, with role-based access and audit logs"],
      see: "Policy matches on the Pending tab, with prompts and responses as separate entries.",
      lic: "Microsoft 365 E5 with Microsoft 365 Copilot, or Microsoft Purview Suite with Microsoft 365 Copilot." },
    { id: "ediscovery", ph: "Govern", ic: "search", n: "eDiscovery", u: LU("purview/ai-m365-copilot#ediscovery-and-ai-interactions"), s: ["pvCopilot", "pvSd"],
      what: "Finds, holds and exports prompts and responses for legal, HR and security cases.",
      does: ["Search a user’s mailbox with the Copilot activity condition", "Put interactions on hold and export them", "Search for and delete AI data, up to 10 items per mailbox at a time"],
      see: "Prompts and responses in searches and review sets, like email.",
      lic: "Search, hold and export: Microsoft 365 E3 or Microsoft 365 E5, each with Microsoft 365 Copilot." },
    { id: "dlm", ph: "Govern", ic: "archive", n: "Data Lifecycle Management", u: LU("purview/retention-policies-copilot"), s: ["retention", "retentionSplit", "pvSd"],
      what: "Retention policies that keep or delete Microsoft 365 Copilot interactions on your schedule.",
      does: ["Use the Microsoft Copilot experiences location", "From 15 January 2027, “Teams chats and Copilot interactions” policies cover Teams only; interactions they already retain are no longer covered", "Expired items are removed by a timer job: a 1-day delete policy can take about 16 days"],
      see: "Retention policies in the Purview portal. Check the result with eDiscovery, not with what users see.",
      lic: "Microsoft 365 E3 or Microsoft 365 E5, each with Microsoft 365 Copilot." },
    { id: "cm", ph: "Govern", ic: "gavel", n: "Compliance Manager", u: LU("purview/compliance-manager-assessments#assessments-for-ai-regulations"), s: ["cmAi", "blueprintPdf"],
      what: "Assesses your tenant against regulations and tracks the improvement actions.",
      does: ["Four premium AI templates: EU Artificial Intelligence Act, ISO/IEC 23894:2023, ISO/IEC 42001:2023 and NIST AI Risk Management Framework 1.0", "They apply to every generative AI app Purview supports, including Microsoft 365 Copilot", "DSPM for AI (classic) gives guided help with AI regulations"],
      see: "Assessments with improvement actions and a compliance score.",
      lic: "Each AI template counts toward your purchased premium assessment licences." },
    { id: "dsi", ph: "Govern", ic: "document_search", n: "Data Security Investigations", u: LU("purview/data-security-investigations"), s: ["dsi"],
      what: "AI-assisted investigation of data security incidents, generally available since January 2026.",
      does: ["Searches content that can include Microsoft 365 Copilot prompts and responses", "Helps scope what was exposed after an incident", "Billed pay-as-you-go, without a separate licence"],
      see: "Investigations whose results you review and act on.",
      lic: "Pay-as-you-go." }
  ];

  /* An illustrated Activity explorer (AI activities). Events and their meaning follow Microsoft Learn; rows replay the simulation. */
  const PV_AE = {
    kinds: ["AI interaction", "Sensitive info types", "DLP rule match", "AI website visit"],
    rows: [
      { k: "DLP rule match", who: "Kenji", app: "Microsoft 365 Copilot", t: "10:42", sit: "Credit Card Number", pol: "Default DLP policy - Protect sensitive M365 Copilot interactions", sim: "card",
        x: "The prompt contained a credit card number, so the rule stopped Microsoft 365 Copilot from responding." },
      { k: "Sensitive info types", who: "Kenji", app: "Microsoft 365 Copilot", t: "10:42", sit: "Credit Card Number", sim: "card",
        x: "Recorded even without any policy, as long as auditing is on." },
      { k: "AI interaction", who: "Budi", app: "Microsoft 365 Copilot", t: "10:31", lbl: "Highly Confidential", sim: "deal",
        prompt: "Are we planning any acquisitions this year?", resp: "Yes. Project Falcon is a planned acquisition of a regional logistics company…",
        x: "The response used a Highly Confidential deck that the whole company could open." },
      { k: "AI interaction", who: "Aditi", app: "Microsoft 365 Copilot", t: "10:18", sim: "intern",
        prompt: "What are the salary bands for managers here?", resp: "Manager pay at Contoso follows bands M1 to M3…",
        x: "No label and no sensitive information type matched, so only the prompt text gives this one away." },
      { k: "AI interaction", who: "Mei", app: "Microsoft 365 Copilot", t: "09:55", sim: "mail",
        prompt: "Summarise my unread emails.", resp: "You have 5 unread emails…",
        x: "A routine summary. The supplier email inside it is a matter for email protection." },
      { k: "AI website visit", who: "Mei", app: "Other AI app", t: "09:47",
        x: "Visits to other AI sites need the Microsoft Purview browser extension and an Insider Risk Management policy." }
    ]
  };

  /* ---------- Your action: each readiness question feeds the plan (plan items carry the question number; 0 = everyone) ---------- */
  const READINESS = [
    { k: "Oversharing found and reviewed", q: "We have found the sites open to everyone or to very large groups, and their owners have reviewed access.", l: "overshare" },
    { k: "Secure defaults for sites", q: "Business-critical sites are limited to the right group with restricted access control, and new sites get secure defaults.", l: "overshare" },
    { k: "Sensitive files labelled", q: "Our sensitive files carry sensitivity labels, and the most sensitive are encrypted for the people who need them.", l: "labels" },
    { k: "Labelled content kept out", q: "A DLP policy keeps the content of our most sensitive labelled files and emails out of Microsoft 365 Copilot responses.", l: "dlp" },
    { k: "Prompt DLP enforcing", q: "We reviewed the default DLP policy for prompts and moved it from simulation to enforcement for the data types we care about.", l: "dlp" },
    { k: "Strong sign-in", q: "Sign-ins to Microsoft 365 need MFA, legacy authentication is blocked, devices must be compliant, and risky sign-ins are challenged.", l: "identity" },
    { k: "Email protection", q: "Defender for Office 365 Plan 2 protects inbound email, including prompt injection protection, and Safe Links is on.", l: "threats" },
    { k: "Posture reviewed monthly", q: "Someone reviews DSPM for Microsoft 365 Copilot every month: the oversharing assessment, AI activity and recommendations.", l: "posture" },
    { k: "Risky use detected", q: "Insider Risk Management’s Risky AI usage policy and a Communication Compliance policy for Microsoft 365 Copilot are running.", l: "insider" },
    { k: "Retention ready", q: "Retention for Microsoft 365 Copilot uses the Microsoft Copilot experiences location, and we can search and hold prompts in eDiscovery.", l: "audit" },
    { k: "Other AI apps governed", q: "We know which other AI apps people use, and we warn or block sensitive data going to them.", l: "dlp" },
    { k: "Agents turned on deliberately", q: "Copilot Cowork and agents are enabled on purpose for chosen users, with plugins and skills under central control.", l: "settings" }
  ];

  const PLAN = [
    { ic: "search", h: "Days 1–30", t: "Find and contain", c: "atk", i: [
      ["Run the data access governance reports, starting with the site permissions baseline and Everyone except external users insights, and read the DSPM default assessment of your top 100 sites.", ["dag", "dspmOver"], 1],
      ["Put Restricted Content Discovery on the riskiest overshared sites while their owners review access. It’s temporary and doesn’t change permissions.", ["rcd", "blueprint"], 1],
      ["Start site access reviews for the overshared sites, up to 100 at a time from the web view.", ["sar"], 1],
      ["Check Conditional Access: MFA for all users and legacy authentication blocked, on the Office 365 app group.", ["zt", "caO365"], 6],
      ["Review what the default DLP policy for prompts would have blocked in simulation mode.", ["dlpDefault"], 5],
      ["Create a retention policy for the Microsoft Copilot experiences location before 15 January 2027.", ["retentionSplit"], 10],
      ["Confirm auditing is on. It’s the default, and DSPM and investigations depend on it.", ["audit", "dspm"], 0]] },
    { ic: "shield_lock", h: "Days 31–60", t: "Protect and guard", c: "def", i: [
      ["Label sensitive content, with auto-labelling where your licence allows, and encrypt the most sensitive for the people who need it.", ["archdp", "blueprint"], 3],
      ["Create a DLP policy for Microsoft 365 Copilot that keeps your most sensitive labels out of responses.", ["dlpCopilot"], 4],
      ["Switch the DLP policy for prompts from simulation to enforcement.", ["dlpDefault", "dlpCopilot"], 5],
      ["Apply restricted access control to business-critical sites, and limit company-wide groups and Anyone links.", ["rac", "blueprintPdf"], 2],
      ["Require compliant devices, and add ID Protection risk policies: MFA when sign-in risk is medium or high.", ["zt"], 6],
      ["Confirm Defender for Office 365 Plan 2 protects inbound mail and Safe Links is on.", ["mdoPi", "defense"], 7],
      ["Turn on Insider Risk Management’s Risky AI usage policy and a Communication Compliance policy for Microsoft 365 Copilot, where licensed.", ["irm", "cc"], 9]] },
    { ic: "rocket", h: "Days 61–90", t: "Operate and expand", c: "vio", i: [
      ["Remove Restricted Content Discovery from sites whose access is fixed.", ["blueprintPdf", "rcd"], 1],
      ["Review the DSPM objective for Microsoft 365 Copilot, AI observability and recommendations every month.", ["dspm"], 8],
      ["Discover other AI apps with Defender for Cloud Apps, unsanction risky ones, and warn or block sensitive data with Endpoint DLP or Edge for Business.", ["genai", "otherAI"], 11],
      ["Decide who may use Copilot Cowork and agents, and which plugins and skills they can use.", ["cowork", "controls"], 12],
      ["Rehearse an investigation: find one user’s interactions in Audit, then their prompts in eDiscovery.", ["audit", "pvCopilot"], 10],
      ["Expand Microsoft 365 Copilot to more people as each group’s sites are clean, and rerun the content management assessment every 30 days.", ["samReady", "blueprint"], 0]] }
  ];

  const THIS_WEEK = [
    { ic: "document_search", h: "Run the oversharing reports", p: "In the SharePoint admin center, run the data access governance reports and the Everyone except external users insights. Start with the sites at the top of the list.", s: ["dag", "samReady"], go: ["#protect-overshare", "Oversharing and site governance →"] },
    { ic: "shield_task", h: "Open the default DLP policy for prompts", p: "Microsoft created “Default DLP policy - Protect sensitive M365 Copilot interactions” in simulation mode. Look at what it would have blocked.", s: ["dlpDefault"], go: ["#protect-dlp", "Data loss prevention →"] },
    { ic: "calendar", h: "Mark 15 January 2027", p: "From that day, “Teams chats and Copilot interactions” retention policies stop covering Microsoft 365 Copilot. Create a policy for the Microsoft Copilot experiences location now.", s: ["retentionSplit"], go: ["#protect-audit", "Audit, retention and investigation →"] }
  ];

  const LEADERSHIP = [
    { ic: "people_audience", h: "Microsoft 365 Copilot inherits your permissions", p: "It isn’t a new leak but a faster search over the access people already have. Fund the permission clean-up as part of the rollout, not after it.", s: ["archdp", "blueprint"] },
    { ic: "tag_lock", h: "Decide what must never be in an answer", p: "Agree which labels Microsoft 365 Copilot may not use and which data types must never be in prompts. DLP can then enforce both.", s: ["dlpCopilot"] },
    { ic: "bot", h: "Treat acting as a separate decision", p: "Copilot Cowork can send email and create documents, with approval for sensitive actions. Decide who gets it and which plugins and skills it may use.", s: ["coworkCard", "cowork"] },
    { ic: "data_bar_vertical", h: "Ask for one view of AI risk", p: "DSPM, the Copilot security dashboard and the Microsoft Security Dashboard for AI show interactions, oversharing and risky use. Review them every month.", s: ["dspm", "secdash", "secaiDash"] }
  ];

  return { SOURCES, SHORT, SOURCE_GROUPS, LEARN_CATS, LEARN_RULES, CARDS, NUMBERS, JOURNEY, PIPE, CANCANT, FAQ, RISKS, EXAMPLES, LAYERS, LICENSING, BLUEPRINT, SIM, FLOW, PV_CAPS, PV_AE, READINESS, PLAN, THIS_WEEK, LEADERSHIP };
})();
