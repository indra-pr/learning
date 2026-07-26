---
title: Defender for AI Services
description: >-
  Microsoft Defender for AI Services — AI threat protection for generative AI
  workloads, with AI security posture management, the AI Bill of Materials,
  user prompt evidence, end-user context, and jailbreak and data-leakage alerts.
---

# Microsoft Defender for AI Services

*Discover every generative AI workload you run, see the prompts behind an alert, and detect jailbreak, data-leakage, wallet-abuse and credential-theft attempts in real time — configured, validated, and rolled out, all on this page.*

## Lab details

| Level | Audience | Estimated time | What you'll build |
|---|---|---|---|
| 300 · Advanced | Cloud security engineer / AI platform owner / SOC analyst | ~3 hrs (all 5 surfaces) | A protected generative AI estate: the AI services plan enabled, an AI Bill of Materials discovered through Defender CSPM, user prompt evidence and end-user context flowing into alerts, a triaged AI alert surface in the Defender portal, and an automated response that can block or limit the offending identity |

!!! info "Complexity: High · Est. time: ~3 hrs total (all 5 surfaces) · ~20 min for the first protected subscription"
    The plan toggle takes minutes. The real work is **instrumenting your application** to pass end-user and application context, because without it an AI alert tells you a resource was attacked but not *who* did it — and blocking or correlating by user becomes impossible.

!!! warning "Plan cost, billing unit, and preview capabilities"
    Defender for Cloud plans are enabled **per subscription** and billed on **consumption**. **AI threat protection is generally available (GA)**; Defender for AI Services billing is shown on the [Defender for Cloud pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/) and the billing unit is **tokens scanned** — the plan includes a **30-day free trial capped at 75 billion tokens scanned**, and **billing begins if the cap is reached within the 30-day period**. Only **text tokens** are scanned; image and audio tokens aren't. **Preview:** Defender CSPM secures generative AI applications and **AI agents (Preview)**, and **AI agent discovery** is marked Preview — note also that *"effective July 1, 2026, AI agent discovery and security posture for Microsoft Foundry agents and third-party cloud agents require a [Microsoft Agent 365](https://learn.microsoft.com/microsoft-agent-365/overview) license"*. **Data security for AI interactions** requires a separate **Microsoft Purview** license and is **not** included in the Defender for AI Services plan. Cloud availability: commercial clouds **yes**; Azure Government, 21Vianet, and connected AWS accounts **no**.

## Why this matters

A generative AI application is an internet-reachable endpoint that accepts free-form natural language, holds credentials to your data, and can be talked into misbehaving. None of your existing controls read prompts. Defender for Cloud's threat protection for AI services **identifies threats to generative AI applications and agents in real time**, working with [Azure AI Content Safety Prompt Shields](https://learn.microsoft.com/azure/ai-services/content-safety/concepts/jailbreak-detection) and Microsoft threat intelligence to alert on **data leakage, data poisoning, jailbreak, credential theft, and more**.

## Overview video

<div class="video-embed">
<iframe src="https://www.youtube-nocookie.com/embed/8CXaXG_LgRQ" title="Microsoft Mechanics: Microsoft Defender for AI apps and agents" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p class="video-caption"><strong>▶ Watch — Microsoft Defender for AI apps and agents</strong><br>Microsoft Mechanics · 15:00 — Prompt injection and jailbreak attempts against a real AI application, the AI bill of materials that posture management builds, and how AI alerts land in the Defender portal as full-scope incidents — the whole shape of this lab.</p>

## Introduction

The plan has two halves. **AI threat protection** (the *AI services* plan) provides runtime detection over prompts and model responses. **AI security posture management** (part of **Defender CSPM**) discovers your generative AI Bill of Materials and reduces risk before an attack. Threat protection for AI services integrates with **Defender XDR**, so security teams can centralize AI workload alerts in the Defender portal and correlate them into full-scope incidents.

```mermaid
flowchart LR
    EU[End user] --> APP["Your generative AI application<br/>web app · compute · AI gateway"]
    APP -->|"API call + UserSecurityContext"| AOAI["Azure OpenAI / Microsoft Foundry<br/>model deployment"]
    AOAI --> RESP[Model response]
    APP -.- CTX["End-user and application context<br/>EndUserId · SourceIP · applicationName"]
    AOAI --> TP["AI threat protection<br/>prompt and response analysis"]
    PS["Azure AI Content Safety<br/>Prompt Shields"] --> TP
    TI[Microsoft threat intelligence] --> TP
    TP --> ALR["AI security alerts<br/>jailbreak · data leakage · wallet abuse · credential theft"]
    CTX --> ALR
    CSPM["Defender CSPM<br/>AI security posture"] --> BOM["AI Bill of Materials<br/>components · data · AI artifacts"]
    CSPM --> AP[Attack paths and recommendations]
    ALR --> XDR["Defender XDR portal<br/>incidents · prompt evidence"]
    AP --> XDR
```

!!! tip "Posture and protection are two different plans"
    The **AI services** plan gives you alerts. **Defender CSPM** gives you the AI BOM, AI workload recommendations, and attack paths. Use case 2 needs Defender CSPM; use cases 1, 3, 4, and 5 need the AI services plan.

## Core concepts

| Term | What it means |
|---|---|
| **AI threat protection** | Real-time identification of threats to generative AI applications and agents, delivered as security alerts |
| **AI Bill of Materials (AI BOM)** | The discovered inventory of AI application components, data, and AI artifacts, from code to cloud |
| **AI security posture management** | The Defender CSPM capability that discovers AI workloads and issues recommendations and attack paths |
| **Suspicious prompt evidence** | Suspicious segments of user prompts and model responses attached to alerts, with sensitive data automatically redacted |
| **`UserSecurityContext`** | Optional parameters added to Azure OpenAI API calls so alerts carry end-user and application context |
| **`EndUserId`** | The Microsoft Entra user object ID used to authenticate end users in the generative AI application |
| **`SourceIP`** | The end user's source IP, passed by the application so the SOC can investigate and block |
| **Prompt Shields** | Azure AI Content Safety jailbreak detection that Defender's alerts reference as blocked or detected |
| **Wallet attack** | Excessive engagement with an AI resource intended to cause large financial damage |
| **AI model security** | Scanning of models registered in Azure Machine Learning Registries for serialization vulnerabilities, malware, and missing scans |

## Prerequisites

=== "Licensing"

    - An Azure subscription with **[Defender for Cloud enabled](https://learn.microsoft.com/azure/defender-for-cloud/get-started)**.
    - The **AI services** plan enabled on the subscription. Billing is per the [pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/); a **30-day free trial capped at 75 billion tokens scanned** is included, and billing begins if the cap is reached within that period. Estimate with the [cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator).
    - **Defender CSPM** for use case 2 (AI BOM, AI workload recommendations, attack paths).
    - **Microsoft Purview** license (separate, not included) if you enable *Data security for AI interactions*.
    - **Microsoft Agent 365** license for AI agent discovery and security posture for Microsoft Foundry agents and third-party cloud agents, effective **July 1, 2026**.

=== "Roles"

    - To enable threat detection at **subscription level**, Learn states you need the **Owner** role at subscription scope, or specific roles with the corresponding data actions; the onboarding guide states **Owner or Contributor** level.
    - **Security Admin** — to work recommendations, create suppression rules, and configure automation.
    - **Cognitive Services Contributor** (or equivalent) on the AI resource — to configure content filters and Prompt Shields.
    - **Security Reader** — read-only review of AI alerts, the AI inventory, and recommendations.
    - Application developers need write access to the app code to add `UserSecurityContext` (use case 3).

=== "Scope & limits"

    - Supported AI services: **Azure OpenAI supported models** and **Azure AI Model Inference service supported models**.
    - Defender for Cloud currently supports **text tokens only** — image and audio tokens aren't scanned.
    - **End-user context is not supported** for models consumed through the **Azure AI model inference API**; the feature requires threat protection enabled on an AI application with an **Azure OpenAI underlying model, directly through the Azure OpenAI Service**.
    - Clouds: commercial clouds **yes**; **Azure Government no**, **21Vianet no**, **connected AWS accounts no**.
    - If **user prompt evidence is disabled**, Defender for Cloud continues analysing prompts and responses for threat detection, but **prompt content is masked in alerts**.
    - Microsoft Purview integration does **not** include data or context from Foundry agents.

=== "Before you start"

    - Read the [AI threat protection overview](https://learn.microsoft.com/azure/defender-for-cloud/ai-threat-protection) and [AI security posture management overview](https://learn.microsoft.com/azure/defender-for-cloud/ai-security-posture).
    - Inventory the generative AI applications you already run and who owns each one.
    - Get a **privacy and legal decision** on enabling prompt evidence before you turn it on — prompts and model responses are your data and will appear in alerts.
    - Identify one application whose code you can change, so use case 3 is a real instrumentation exercise and not a theory session.

## What you'll accomplish

By the end of this lab you will:

- [x] Enable **AI threat protection** (the *AI services* plan) on a subscription and choose its components
- [x] Use **AI security posture management** to discover the **AI BOM**, review AI workload recommendations, and explore attack paths (Defender CSPM)
- [x] Enable **user prompt evidence** and add **end-user context** so alerts carry the prompt, user, and IP
- [x] Triage the **AI alert surface** — jailbreak, data leakage, wallet abuse, and credential theft — in the Defender portal
- [x] **Respond and automate** — Prompt Shields integration, workflow automation, and blocking or limiting the offending identity

## Use cases covered

Each use case is one way to implement Microsoft Defender for AI Services, walked through as **preconfig → configure → validate**:

| # | Surface | What you configure | Time |
|---|---|---|---|
| 1 | **Plan enablement** | AI services plan and its components | ~20 min |
| 2 | **AI security posture** | AI BOM discovery, recommendations, attack paths | ~45 min |
| 3 | **Prompt evidence & context** | User prompt evidence, `UserSecurityContext` | ~40 min |
| 4 | **Alert surface** | Jailbreak, leakage, wallet abuse, credential theft | ~40 min |
| 5 | **Respond & automate** | Prompt Shields, automation, blocking the identity | ~35 min |

## Generate lab data

"Lab data" here is a **disposable Azure OpenAI resource with a text model deployment and a small application that calls it**, because every detection in this plan reads prompts and responses. Run this in a lab subscription only.

```bash
# Azure CLI — lab generative AI workload for Defender for AI Services.
LOC="southeastasia"
RG="rg-mdc-ai-lab"
AOAI="aoai-mdc-lab-$RANDOM"
DEPLOY="gpt-lab"

az group create --name "$RG" --location "$LOC"

# 1. Azure OpenAI resource — the AI service the plan protects.
az cognitiveservices account create --name "$AOAI" --resource-group "$RG" \
    --location "$LOC" --kind OpenAI --sku S0 \
    --custom-domain "$AOAI" --yes

# 2. A text model deployment. Only text tokens are scanned by the plan.
az cognitiveservices account deployment create --name "$AOAI" --resource-group "$RG" \
    --deployment-name "$DEPLOY" \
    --model-name "gpt-4o-mini" --model-version "2024-07-18" --model-format OpenAI \
    --sku-name "Standard" --sku-capacity 10

AOAI_ID=$(az cognitiveservices account show --name "$AOAI" --resource-group "$RG" --query id -o tsv)
echo "AI resource id: $AOAI_ID"
```

```bash
# 3. Prefer identity-based access over keys — this is also an AI posture recommendation.
ME=$(az ad signed-in-user show --query id -o tsv)

az role assignment create --assignee-object-id "$ME" \
    --assignee-principal-type User \
    --role "Cognitive Services OpenAI User" --scope "$AOAI_ID"

# 4. Drive a small amount of normal traffic so the resource has a usage baseline.
#    Use your own client application; it becomes the app you instrument in use case 3.
az cognitiveservices account deployment list --name "$AOAI" --resource-group "$RG" -o table
```

!!! warning "Do not craft attacks to generate alerts"
    Do not write jailbreak or exfiltration prompts to "test" the plan, even in a lab — you will train bad habits and may violate your organization's acceptable-use policy. Learn the surface from the [alerts for AI services reference](https://learn.microsoft.com/azure/defender-for-cloud/alerts-ai-workloads) and validate your **response path** with a tabletop exercise instead.

## Recommended policy setup

!!! tip "Context first, detections second"
    An AI alert without `EndUserId` and `SourceIP` names a *resource*, not a *person*. Adding end-user context is what turns "someone attempted a jailbreak" into "this user, from this IP, attempted a jailbreak — block them." Instrument the application before you tune anything else.

| Setting | Recommended start |
|---|---|
| Plan scope | Every subscription hosting generative AI workloads, starting with one non-production subscription |
| Suspicious prompt evidence | **On**, after a documented privacy and legal review |
| Data security for AI interactions | On **only** if you hold a Microsoft Purview license and want SIT classification, audit, insider risk, communication compliance, and eDiscovery over AI interactions |
| AI model security | **On** where you register models in Azure Machine Learning Registries |
| End-user context | `EndUserId` and `SourceIP` at minimum on every Azure OpenAI call; `applicationName` for application context |
| Defender CSPM | **On**, for AI BOM, AI workload recommendations, and attack paths |
| Externally reachable AI endpoints | Strong authentication and **least-privilege managed identities**; prioritise those recommendations first |
| Alert routing | **Defender XDR portal** for triage; continuous export to Sentinel for retention |

## Use case 1 — Enable AI threat protection on the subscription

*Three product teams have shipped generative AI features in the last quarter and security has zero visibility into any of them — turn the plan on for the subscription and decide which components you are ready to enable.*

### Preconfig

An Azure subscription with [Defender for Cloud enabled](https://learn.microsoft.com/azure/defender-for-cloud/get-started), **Owner** or **Contributor** on it, and the [AI threat protection overview](https://learn.microsoft.com/azure/defender-for-cloud/ai-threat-protection) read by whoever signs off the change.

### Configure

=== "Azure portal"

    1. Sign in to the [Azure portal](https://portal.azure.com).
    2. Search for and select **Microsoft Defender for Cloud**.
    3. In the Defender for Cloud menu, select **Environment settings**.
    4. Select the relevant Azure subscription.
    5. On the **Defender plans** page, toggle **AI services** to **On**.
    6. Select **Save**.

=== "Choose the components"

    With the plan enabled, locate **AI services** and select **Settings** to control its components:

    | Component | What it does | Enable when |
    |---|---|---|
    | **Suspicious prompt evidence** | Alerts include suspicious segments of user prompts and model responses, with sensitive data automatically redacted | You have privacy sign-off — see use case 3 |
    | **Data security for AI interactions** | Lets **Microsoft Purview** access and analyse prompts, responses, and metadata for SIT classification, auditing, insider risk, communication compliance, and eDiscovery | You hold a **Microsoft Purview** license (paid separately, **not** included in this plan) |
    | **AI model security** | Scans models registered in Azure Machine Learning Registries for serialization vulnerabilities, malware, and missing scans | You register models in Azure ML Registries — see [AI model security](https://learn.microsoft.com/azure/defender-for-cloud/ai-model-security) |

    Toggle each component and select **Continue**.

=== "Verify with CLI"

    ```bash
    # Confirm which Defender plans are active on the subscription.
    az security pricing list --query "value[].{plan:name, tier:pricingTier}" -o table

    # Confirm the AI resources that are now in scope on this subscription.
    az cognitiveservices account list \
        --query "[?kind=='OpenAI'].{name:name, rg:resourceGroup, kind:kind, loc:location}" -o table
    ```

### Validate

1. Reopen **Environment settings → &lt;subscription&gt; → Defender plans** and confirm **AI services** shows as **On**.
2. Open **AI services → Settings** and confirm each component reflects the decision you made.
3. Confirm the subscription is in a **commercial cloud** — the plan is not available in Azure Government, 21Vianet, or for connected AWS accounts.
4. Confirm your AI workloads use **text** models; image and audio tokens aren't scanned.
5. Confirm coverage across subscriptions with the [coverage workbook](https://learn.microsoft.com/azure/defender-for-cloud/custom-dashboards-azure-workbooks).

!!! success "What 'good' looks like"
    The AI services plan is **On**, the component choices are documented with the reasoning, and the token-scanning trial cap is being tracked against expected usage.

---

## Use case 2 — AI security posture management

*Nobody can tell you how many generative AI workloads the company actually runs, let alone which of them are internet-reachable with weak authentication — build the AI Bill of Materials and fix the exposed ones first.*

### Preconfig

The **[Defender CSPM](https://learn.microsoft.com/azure/defender-for-cloud/concept-cloud-security-posture-management)** plan enabled on the subscription (see the [Defender CSPM lab](../cspm.md)). Without it there is no AI BOM, no AI workload recommendations, and no attack path analysis.

### Configure

=== "Discover the AI BOM"

    Defender for Cloud **automatically and continuously discovers** deployed AI workloads across:

    - **Azure OpenAI Service**
    - **Azure AI Foundry**
    - **Azure Machine Learning**
    - **Amazon Bedrock**
    - **Google Vertex AI**

    It also discovers vulnerabilities within generative AI **library dependencies** such as **TensorFlow**, **PyTorch**, and **Langchain**, by scanning source code for Infrastructure as Code (IaC) misconfigurations and container images for vulnerabilities — giving full visibility of AI workloads **from code to cloud**.

    1. Open **Defender for Cloud** and review the discovered AI workloads in your inventory.
    2. Reconcile the discovered list against what your product teams told you existed. The delta is the point of this exercise.
    3. Regularly update or patch the discovered AI libraries to prevent exploits.

    !!! warning "AI agents are a separate license now"
        Defender CSPM secures generative AI applications and **AI agents (Preview)**, but *effective July 1, 2026, AI agent discovery and security posture for Microsoft Foundry agents and third-party cloud agents require a **Microsoft Agent 365** license*. Defender CSPM continues to discover **Microsoft Foundry accounts and projects**; agent-level capabilities now require Agent 365. The [AI agent inventory](https://learn.microsoft.com/defender-xdr/security-for-ai/ai-agent-inventory) lives in the Microsoft Defender portal.

=== "Explore risks with recommendations"

    1. Defender for Cloud assesses AI workloads and issues recommendations on **identity**, **data security**, and **internet exposure**.
    2. **Prioritise internet-exposed AI endpoints** — strengthen authentication and limit identity permissions to least privilege on those first.
    3. Remediate IaC misconfigurations early in the development cycle. Current IaC AI security checks include:
        - Use Azure AI Service **Private Endpoints**
        - **Restrict** Azure AI Service Endpoints
        - Use **Managed Identity** for Azure AI Service Accounts
        - Use **identity-based authentication** for Azure AI Service Accounts
    4. Wire those checks into DevOps security so a pull request that exposes an AI service publicly is caught before deployment.

=== "Explore risks with attack paths"

    1. Open **Defender for Cloud → Attack path analysis** and filter to paths involving AI workloads.
    2. Attack path analysis detects and mitigates risks to AI workloads — including data exposed during **grounding** a model on specific data and **fine-tuning** a pretrained model on a specific dataset.
    3. Note that when an AI endpoint is **externally reachable**, weak or missing authentication increases the attack path impact and makes follow-on access easier.
    4. Remediate at the chokepoint — private endpoint plus managed identity usually collapses several paths at once.
    5. Attack path analysis extends to data and compute distributed across **Azure, AWS, and GCP**.

### Validate

1. Produce the AI BOM and confirm every discovered workload has a named owner.
2. Confirm every workload your product teams named is discovered — and investigate anything discovered that nobody claimed.
3. Confirm no AI endpoint is internet-reachable with weak or missing authentication; where one is, confirm a remediation ticket exists.
4. Remediate one AI attack path end-to-end and confirm it no longer resolves after the next assessment.
5. Confirm the IaC AI checks run in your pipeline and fail a test pull request that removes the private endpoint.

---

## Use case 3 — Enable user prompt evidence and end-user context

*An alert fires on your customer-facing assistant. All you can see is the AI resource — the call came from your web tier, so every request looks the same. Instrument the application so the next alert names the user, the IP, and the application.*

### Preconfig

Use case 1 complete. For end-user context, threat protection must be enabled on an AI application with an **Azure OpenAI underlying model, directly through the Azure OpenAI Service** — this feature is **not supported** for models consumed through the [Azure AI model inference API](https://learn.microsoft.com/azure/ai-studio/ai-services/model-inference). You also need developer access to the application code, and a completed privacy review.

### Configure

=== "Azure portal — prompt evidence"

    1. Sign in to the [Azure portal](https://portal.azure.com).
    2. Search for and select **Microsoft Defender for Cloud**.
    3. In the Defender for Cloud menu, select **Environment settings**.
    4. Select the relevant Azure subscription.
    5. Locate **AI services** and select **Settings**.
    6. Toggle **Enable user prompt evidence** to **On**.
    7. Select **Continue**.

    !!! warning "Prompts and model responses are your data"
        Enabling this attaches suspicious prompt segments and model responses to alerts, with sensitive data automatically redacted. Evidence is available through the **Azure portal**, the **Defender portal**, and **any attached partner integrations**. If the setting is **off**, Defender for Cloud still analyses prompts and responses for threat detection, but the **prompt content is masked** in alerts. Get privacy and legal sign-off before enabling.

=== "Instrument the application"

    Add the `UserSecurityContext` parameters to your [Azure OpenAI API](https://learn.microsoft.com/azure/ai-services/openai/reference) calls so Defender for Cloud can capture end-user and application context in AI alerts:

    | Field | Purpose | Recommendation |
    |---|---|---|
    | `EndUserId` | The **Microsoft Entra ID user object ID** used to authenticate end users in the application | Pass at minimum. Do **not** include sensitive personal information in this field |
    | `SourceIP` | The end user's source IP | Pass at minimum |
    | `applicationName` | Application context, as a simple string | Pass to prioritise or judge whether suspicious behaviour is standard for that app |

    - **All fields in `UserSecurityContext` are optional.**
    - If a field's name is **misspelled**, the Azure OpenAI API call still succeeds — so a typo fails silently. Validate by checking the alert, not the HTTP status.
    - The exact schema is in the [Azure OpenAI REST API reference](https://learn.microsoft.com/azure/ai-services/openai/reference-preview); the user security context object is part of the request body of the chat completion API.

=== "SDK support"

    Learn documents the minimum versions and links working code examples:

    | Source | Version support | Notes |
    |---|---|---|
    | **Azure OpenAI REST API** | 2025-01-01 version | — |
    | **Azure .NET SDK** | v2.2.0-beta.1 (2025-02-07) or higher | [Code example](https://github.com/Azure-Samples/signalr-ai-streaming/blob/main/src/AIStreaming/MsDefenderExtension.cs) |
    | **Azure Python SDK** | v1.61.1 or higher | Support is provided by appending to the `extra_body` object — [code example](https://github.com/microsoft/sample-app-aoai-chatGPT/blob/main/backend/security/ms_defender_utils.py) |
    | **Azure JS/Node SDK** | v4.83.0 or higher | Support is provided by appending to the `extra_body` object — [code example](https://github.com/Azure-Samples/openai-secure-ui-js/blob/main/packages/api/src/functions/security/ms-defender-utils.ts) |
    | **Azure Go SDK** | v0.7.2 or higher | — |

    Follow the linked sample for your language rather than hand-writing the payload — that is the safest way to get the field names exactly right.

### Validate

1. Confirm **Enable user prompt evidence** is **On** in **AI services → Settings**.
2. Make an instrumented call from the application, then confirm a resulting alert carries the **end-user** and **application** context — not just the resource.
3. Deliberately test a **misspelled** field in a lab app and confirm the call still succeeds but the context is missing from the alert; this is the failure mode to watch for.
4. Confirm the `EndUserId` you pass is the Entra **user object ID** and contains **no sensitive personal information**.
5. Confirm your SDK version meets or exceeds the documented minimum for your language.

!!! success "What 'good' looks like"
    An analyst opens an AI alert and sees the suspicious prompt segment, the Entra user object ID, the source IP, and the application name — enough to correlate incidents by user and to act in use case 5.

---

## Use case 4 — Triage the AI alert surface

*Someone is systematically probing your assistant with hidden instructions, another identity is hammering it with thousands of identical requests, and a third has coaxed a credential out of a model response — you need to recognise each pattern instantly.*

### Preconfig

Use cases 1 and 3 complete, alerts flowing to the [Microsoft Defender portal](https://security.microsoft.com), and a named triage owner for AI alerts.

### Configure

=== "Prompt injection and jailbreak"

    | Alert | Identifier | Severity |
    |---|---|---|
    | *A Jailbreak attempt on an Azure AI model deployment was **blocked** by Azure AI Content Safety Prompt Shields* | `AI.Azure_Jailbreak.ContentFiltering.BlockedAttempt` | Medium |
    | *A Jailbreak attempt on an Azure AI model deployment was **detected** by Azure AI Content Safety Prompt Shields* | `AI.Azure_Jailbreak.ContentFiltering.DetectedAttempt` | Medium |
    | *ASCII Smuggling prompt injection detected* | `AI.Azure_ASCIISmuggling` | High |

    Jailbreak alerts use a **direct prompt injection** technique and map to **Privilege Escalation** and **Defense Evasion**. The *detected* variant means Prompt Shields saw the attempt but did **not** block it, due to content filtering settings or low confidence — treat that as a configuration finding, not just an alert. **ASCII smuggling** sends *invisible* instructions to the model and is commonly attributed to **indirect** prompt injection, so the user may be unaware; it maps to **Impact**.

=== "Data leakage and credential theft"

    | Alert | Identifier | Severity |
    |---|---|---|
    | *Detected credential theft attempts on an Azure AI model deployment* | `AI.Azure_CredentialTheftAttempt` | Medium |
    | *Corrupted AI application\model\data directed a phishing attempt at a user* | `AI.Azure_MaliciousUrl.ModelResponse` | High |
    | *Phishing URL shared in an AI application* | `AI.Azure_MaliciousUrl.UnknownSource` | High |
    | *Phishing attempt detected in an AI application* | `AI.Azure_MaliciousUrl.UserPrompt` | High |

    The credential theft alert fires when **credentials are detected within GenAI model responses** to a user prompt — a leak pattern unique to generative AI, mapping to **Credential Access, Lateral Movement, Exfiltration**. The malicious-URL family distinguishes a URL that came **from the model** (application or data corruption) from one that came **from the user** (attempted poisoning or onward phishing). More broadly, the plan alerts on **data leakage** and **data poisoning** as documented in the [AI threat protection overview](https://learn.microsoft.com/azure/defender-for-cloud/ai-threat-protection).

=== "Wallet abuse and access anomalies"

    | Alert | Identifier | Severity |
    |---|---|---|
    | *Suspected wallet attack - recurring requests* | `AI.Azure_DOWDuplicateRequests` | Medium |
    | *Suspected wallet attack - volume anomaly* | `AI.Azure_DOWVolumeAnomaly` | Medium |
    | *Access from a Tor IP* | `AI.Azure_AccessFromAnonymizedIP` | High |
    | *Access from suspicious IP* | `AI.Azure_AccessFromSuspiciousIP` | High |
    | *Suspicious user agent detected* | `AI.Azure_AccessFromSuspiciousUserAgent` | Medium |
    | *Access anomaly in AI resource* | `AI.Azure_AccessAnomaly` | Medium |

    **Wallet attacks** are threat actors engaging excessively with an AI resource — directly or through an application — to cause large financial damage; both variants map to **Impact**. Note the honest caveat in the documentation for `AI.Azure_AccessAnomaly`: *this alert may trigger when requests are valid if they represent significant changes in the pattern of previous access*. Check the full, current list in [Alerts for AI services](https://learn.microsoft.com/azure/defender-for-cloud/alerts-ai-workloads).

=== "Triage in the Defender portal"

    1. Work AI alerts in the [Microsoft Defender portal](https://security.microsoft.com) — threat protection for AI services [integrates with Defender XDR](https://learn.microsoft.com/azure/defender-for-cloud/concept-integration-365) so you can **correlate AI workload alerts and incidents** to understand the full scope of an attack.
    2. Open the alert's **evidence** and read the suspicious prompt segments (available because you completed use case 3).
    3. Pivot on the **end-user identity** and **source IP** to find every other alert from the same actor.
    4. Note that some AI workload risk signals come from **infrastructure protection plans** such as Defender for Containers when AI applications run on Kubernetes — for example *Exposed Kubernetes service detected*, which flags a `LoadBalancer` service that can publicly expose an AI workload.
    5. For confirmed benign patterns, use a scoped **[suppression rule](https://learn.microsoft.com/azure/defender-for-cloud/alerts-suppression-rules)** with an owner and an expiry date.

### Validate

1. Confirm AI alerts appear in the **Defender portal** incident queue and are correlated with other signals for the same identity.
2. Confirm the alert evidence contains prompt segments, `EndUserId`, `SourceIP`, and `applicationName`.
3. Build a one-page triage card mapping each alert family to its **MITRE tactic** and first three questions; test it with an analyst who has never seen the plan.
4. Confirm that a **detected-but-not-blocked** jailbreak alert opens a review of your Prompt Shields and content-filtering configuration (use case 5).
5. Confirm no suppression rule covers credential-theft or data-leakage alerts.

---

## Use case 5 — Respond and automate

*A jailbreak alert names a specific Entra user object ID and IP. You want Prompt Shields tightened so the next attempt is blocked rather than merely detected, the AI owner paged, and that identity limited within minutes.*

### Preconfig

Use cases 1–4 complete, end-user context flowing (use case 3), permission to change content filters on the AI resource, and permission to create automation resources.

### Configure

=== "Tighten Prompt Shields"

    1. Defender's jailbreak alerts are raised in cooperation with **[Azure AI Content Safety Prompt Shields](https://learn.microsoft.com/azure/ai-services/content-safety/concepts/jailbreak-detection)** — the alert tells you whether the attempt was **blocked** or only **detected**.
    2. A *detected* alert means the attempt was **not blocked** due to content filtering settings or low confidence. Treat every one as a signal to review the content filter configuration on that model deployment.
    3. Raise the filter strictness for the deployment, re-test with your own benign prompts to confirm you haven't broken the product experience, then confirm subsequent attempts produce the **blocked** variant.
    4. Apply the same configuration to every deployment of that model, not just the one that alerted.

=== "Block or limit the offending identity"

    Because the alert carries end-user context, you can act on the **person**, not just the resource — Learn is explicit that when you add end-user IP or identity, *"you can block that user or correlate incidents and alerts by that user."*

    1. Disable or restrict the **Microsoft Entra** account behind the `EndUserId`, and revoke its refresh tokens.
    2. Apply Conditional Access or an application-level block so the identity can no longer reach the AI application — see the [Microsoft Entra lab](../../../entra/index.md).
    3. Rate-limit or block the `SourceIP` at your gateway or WAF for volumetric and wallet-abuse patterns.
    4. For a credential-theft alert, treat any credential found in a model response as **compromised** and rotate it, then fix the grounding data or system prompt that exposed it.
    5. For data-poisoning indicators, quarantine and review the data source the application grounds on.

=== "Automate and export"

    1. In **Defender for Cloud**, use **workflow automation** to trigger a Logic App when an AI alert is created — page the AI application owner, open a ticket, and attach the alert evidence, `EndUserId`, `SourceIP`, and `applicationName`.
    2. Keep automation **notification-first**. Automatically disabling a customer account on a Medium-severity anomaly is a support incident you created; put the block behind a one-click approved runbook instead.
    3. Configure **[continuous export](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export)** from **Environment settings → &lt;subscription&gt;** to your Sentinel Log Analytics workspace, or **Event Hubs** for a third-party SIEM — see [Stream alerts to a SIEM, SOAR, or IT Service Management solution](https://learn.microsoft.com/azure/defender-for-cloud/export-to-siem).
    4. In Sentinel, join AI alerts to Entra sign-in logs on the end-user object ID so one incident shows sign-in, prompt, and impact.
    5. If you enabled **Data security for AI interactions**, use [Microsoft Purview DSPM for AI](https://learn.microsoft.com/purview/ai-microsoft-purview) for SIT classification, audit, insider risk, communication compliance, and eDiscovery over AI interactions. Note that data security policies for Microsoft Foundry interactions are supported only for API calls using **Microsoft Entra ID authentication with a user-context token**, or calls that explicitly include user context; for other authentication scenarios, interactions appear only in **Purview Audit** and **DSPM for AI Activity Explorer**.

### Validate

1. Confirm a previously *detected* jailbreak pattern now produces the **blocked** variant after the content-filter change, and that legitimate prompts still work.
2. Run the block runbook against a **lab** identity and confirm it can no longer reach the AI application, and that its tokens are revoked.
3. Trigger the workflow automation on a test alert and confirm the AI owner receives the evidence and the end-user context.
4. Query the Sentinel workspace and confirm AI alerts and Entra sign-in logs can be joined on the end-user object ID.
5. Rehearse a credential-theft response end-to-end: identify the credential, rotate it, and fix the grounding source.

## Extensibility

- **Microsoft Defender XDR** — AI workload alerts are [centralized in the Defender portal](https://learn.microsoft.com/azure/defender-for-cloud/concept-integration-365) and correlated into incidents that show the full scope of an attack.
- **Azure AI Content Safety Prompt Shields** — the [jailbreak detection](https://learn.microsoft.com/azure/ai-services/content-safety/concepts/jailbreak-detection) engine behind the blocked/detected jailbreak alerts, and the control you tune in use case 5.
- **Defender CSPM** — AI BOM discovery, AI workload recommendations, and [attack path analysis](https://learn.microsoft.com/azure/defender-for-cloud/concept-attack-path). See the [Defender CSPM lab](../cspm.md).
- **Microsoft Purview** — [DSPM for AI](https://learn.microsoft.com/purview/ai-microsoft-purview) adds SIT classification, audit, insider risk, communication compliance, and eDiscovery over AI interactions (separate license). See the [Purview DSPM lab](../../../purview/data-security/dspm.md).
- **Microsoft Entra ID** — the identity behind `EndUserId` is where you actually block or restrict the actor. See the [Microsoft Entra lab](../../../entra/index.md).
- **Microsoft Sentinel** — [continuous export](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export) and [stream to SIEM](https://learn.microsoft.com/azure/defender-for-cloud/export-to-siem) for retention and cross-source correlation. See the [Microsoft Sentinel lab](../../../sentinel/index.md).
- **Other CWPP plans** — AI workloads running on Kubernetes also produce risk signals from infrastructure plans such as Defender for Containers. See the [CWPP overview](index.md).
- **Microsoft Agent 365** — required from **July 1, 2026** for AI agent discovery and security posture; the [AI agent inventory](https://learn.microsoft.com/defender-xdr/security-for-ai/ai-agent-inventory) lives in the Defender portal.

### Integration requirements

| Integration | Requirement |
|---|---|
| AI security alerts | AI services plan enabled on the subscription (commercial clouds only) |
| Prompt content in alerts | **Suspicious prompt evidence** enabled; otherwise prompt content is masked |
| End-user and application context | `UserSecurityContext` added to Azure OpenAI API calls; **not** supported via the Azure AI model inference API |
| AI BOM, recommendations, attack paths | **Defender CSPM** plan enabled |
| Purview classification, audit, eDiscovery over AI | Separate **Microsoft Purview** license + *Data security for AI interactions* enabled |
| AI model scanning | **AI model security** component enabled; models registered in Azure ML Registries |
| AI agent discovery and posture | **Microsoft Agent 365** license (effective July 1, 2026) |
| Defender XDR incident correlation | Defender for Cloud connected to Defender XDR |
| Sentinel streaming | Continuous export configured to a Log Analytics workspace |

## Industry use cases

=== "Financial services"

    Customer-facing advisors and internal research assistants ground on regulated data. Enable prompt evidence with legal sign-off, prioritise the credential-theft and data-leakage alerts, and add Purview DSPM for AI so interactions carry classification and eDiscovery coverage.

=== "Telecommunication"

    High-volume customer assistants are the natural target for **wallet attacks**. Instrument every call with `SourceIP`, alert on both wallet-attack variants, and pair rate limiting at the gateway with the identity block runbook.

=== "Public sector & SOE"

    Citizen-facing assistants must never be internet-reachable with weak authentication. Lead with the AI posture recommendations — private endpoints, restricted endpoints, managed identity, identity-based authentication — and keep exported alerts for the statutory retention period.

=== "Energy & resources"

    Assistants grounded on engineering and operational documentation are a data-poisoning target. Watch the malicious-URL family closely, quarantine grounding sources on any poisoning indicator, and keep AI endpoints behind private endpoints.

=== "Manufacturing & conglomerates"

    Business units ship AI features independently, so the **AI BOM** is the highest-value artifact here. Enable Defender CSPM across every subscription, reconcile discovered workloads against declared ones, and give each BU its own recommendations while a central SOC triages alerts.

## Change management & rollout

Enabling the plan is technically non-disruptive, but this is the one CWPP lab where the **privacy conversation must happen before the technical one**. Prompt evidence attaches your users' prompts and model responses to alerts, and end-user context adds an identity to every call. Get sign-off, tell your users what is being collected, and only then instrument. Watch the **token-scanning trial cap** as you expand.

| Phase | What you do | Who's affected | Move on when… |
|---|---|---|---|
| **1. Pilot** | Enable the plan on one non-production subscription; enable Defender CSPM and build the AI BOM; instrument **one** application with `UserSecurityContext`; keep prompt evidence off until legal signs off. | AI platform + security team | AI BOM is reconciled and the pilot app's alerts carry end-user context |
| **2. Expand** | Enable prompt evidence after sign-off; instrument the remaining Azure OpenAI applications; remediate internet-exposed AI endpoints and IaC checks; triage the first real alerts. | AI application owners | Every Azure OpenAI app passes `EndUserId` and `SourceIP`, and exposure recommendations trend healthy |
| **3. Tenant-wide** | Enable on every subscription with AI workloads; enforce private endpoints and managed identity via policy; add Purview DSPM for AI if licensed; confirm coverage in the workbook. | All AI teams | No uncovered subscription and no uninstrumented Azure OpenAI application |
| **4. Operate** | Triage AI alerts in the Defender portal, review Prompt Shields configuration after every *detected* jailbreak, re-run the AI BOM reconciliation quarterly, track token consumption against the plan. | Ongoing | — |

!!! tip "Least-disruption levers"
    - **Start in a safe mode:** enable the plan with **prompt evidence off** (detection still runs, content is masked), and keep response automation **notification-only** until the signal is trusted.
    - **Communicate first:** tell application owners, privacy, and legal exactly what prompt evidence captures and where it can be viewed — Azure portal, Defender portal, and any attached partner integrations.
    - **Keep a rollback path:** prompt evidence and each component can be toggled off in **AI services → Settings** without disabling detection, and the plan itself can be turned off per subscription in **Environment settings**.
    - **Log the change:** record the subscription, components enabled, privacy sign-off reference, instrumented applications, and expected token volume in your change-management system.

## Summary & golden rules

- **Posture and protection are separate plans.** The AI services plan gives you alerts; **Defender CSPM** gives you the AI BOM, AI workload recommendations, and attack paths.
- **Context is the whole game.** Without `EndUserId` and `SourceIP` you can see that an AI resource was attacked but cannot block, correlate, or attribute — instrument the application first.
- **A "detected" jailbreak is a configuration finding.** It means Prompt Shields saw the attempt and did not block it; fix the content filter rather than just closing the alert.
- **Watch the scope limits:** text tokens only, commercial clouds only, no end-user context via the Azure AI model inference API, and agent-level capabilities now require Microsoft Agent 365.

## Sources

- [AI threat protection in Microsoft Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/ai-threat-protection)
- [Enable threat protection for AI services](https://learn.microsoft.com/azure/defender-for-cloud/ai-onboarding)
- [Overview - AI security posture management](https://learn.microsoft.com/azure/defender-for-cloud/ai-security-posture)
- [Gain application and end-user context for AI alerts](https://learn.microsoft.com/azure/defender-for-cloud/gain-end-user-context-ai)
- [Alerts for AI services](https://learn.microsoft.com/azure/defender-for-cloud/alerts-ai-workloads)
- [AI model security](https://learn.microsoft.com/azure/defender-for-cloud/ai-model-security)
- [Azure AI Content Safety Prompt Shields (jailbreak detection)](https://learn.microsoft.com/azure/ai-services/content-safety/concepts/jailbreak-detection)
- [Azure OpenAI Service REST API reference](https://learn.microsoft.com/azure/ai-services/openai/reference)
- [Azure OpenAI Service REST API preview reference (UserSecurityContext)](https://learn.microsoft.com/azure/ai-services/openai/reference-preview)
- [Azure AI model inference](https://learn.microsoft.com/azure/ai-studio/ai-services/model-inference)
- [Discover AI agents and assess security posture using the AI agent inventory](https://learn.microsoft.com/defender-xdr/security-for-ai/ai-agent-inventory)
- [Transition AI agent security capabilities to Microsoft Agent 365](https://learn.microsoft.com/defender-xdr/security-for-ai/transition-agent-security-to-agent-365)
- [Set up Microsoft Purview DSPM for AI](https://learn.microsoft.com/purview/ai-microsoft-purview)
- [Cloud Security Posture Management (CSPM)](https://learn.microsoft.com/azure/defender-for-cloud/concept-cloud-security-posture-management)
- [Identify and remediate attack paths](https://learn.microsoft.com/azure/defender-for-cloud/concept-attack-path)
- [Enable Defender for Cloud on your Azure subscription](https://learn.microsoft.com/azure/defender-for-cloud/get-started)
- [Estimate costs with the Defender for Cloud cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator)
- [Suppress security alerts](https://learn.microsoft.com/azure/defender-for-cloud/alerts-suppression-rules)
- [Continuous export](https://learn.microsoft.com/azure/defender-for-cloud/continuous-export)
- [Stream alerts to a SIEM, SOAR, or IT Service Management solution](https://learn.microsoft.com/azure/defender-for-cloud/export-to-siem)
- [Defender for Cloud and Microsoft Defender XDR integration](https://learn.microsoft.com/azure/defender-for-cloud/concept-integration-365)
- [Azure workbooks in Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/custom-dashboards-azure-workbooks)
