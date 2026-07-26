---
title: Defender for Containers
description: >-
  Microsoft Defender for Containers — posture management, registry and runtime
  vulnerability assessment, Kubernetes runtime threat protection, hardening and
  admission control, and multicloud coverage for AKS, EKS, GKE, and Arc.
---

# Microsoft Defender for Containers

*Secure Kubernetes clusters, nodes, workloads, registries, and images across Azure, AWS, GCP, and on-premises — enabled, scanned, hardened, and hunted, all on this page.*

## Lab details

| Level | Audience | Estimated time | What you'll build |
|---|---|---|---|
| 300 · Advanced | Cloud security engineer / Platform engineer | ~4 hrs (all 6 surfaces) | A complete Defender for Containers deployment: the right components enabled per environment, registry and running-container vulnerability assessment, runtime threat protection, Azure Policy hardening and admission control, EKS/GKE/Arc coverage, and an investigate-and-automate loop |

!!! info "Complexity: High · Est. time: ~4 hrs total (all 6 surfaces) · ~40 min for the first protected cluster"
    Toggling the plan on takes minutes. The time goes into **deploying the Defender sensor and Azure Policy extension**, waiting for image scans and the first runtime telemetry, and getting admission control into audit mode without blocking a deployment pipeline.

!!! warning "Plan-specific licensing and consumption billing"
    Defender for Containers has **no user licence** — it is billed on consumption: **per vCore** for the Kubernetes clusters you protect, plus a separate charge for **container image vulnerability assessment** in connected registries. Cost therefore follows cluster size and image-push volume, not headcount. Individual components (Defender sensor, agentless scanning, registry access) can be toggled independently, so you can shape both coverage and spend. Confirm current pricing on the [Defender for Cloud pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/) and estimate with the [cost calculator](https://learn.microsoft.com/azure/defender-for-cloud/cost-calculator).

## Why this matters

A container estate fails differently from a VM estate. The vulnerable thing is an **image** that may be running in fifty places and rebuilt tomorrow. The compromised thing is a **pod** that lives for four minutes and leaves no disk to forensicate. The privilege escalation happens through the **Kubernetes API**, not through a local admin account. Defender for Containers is built for that shape: agentless scanning of images and nodes, agentless analysis of control-plane audit logs, an in-cluster sensor for runtime detection, and admission control to stop the next bad deployment before it schedules.

## Overview video

<div class="video-embed">
<iframe src="https://www.youtube-nocookie.com/embed/CnqmC-CQs48" title="Microsoft Mechanics: Secure containers from code to runtime with Microsoft Defender" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<p class="video-caption"><strong>▶ Watch — Secure containers from code to runtime</strong><br>Microsoft Mechanics · 9:34 — Registry and image vulnerability scanning, Kubernetes control-plane detections, runtime threat protection from the in-cluster sensor, and closing the loop back to the developer who owns the image — the full arc of this lab.</p>

## Introduction

**Microsoft Defender for Containers** is a cloud-native solution that enhances, monitors, and maintains the security of containerized assets — Kubernetes clusters, nodes, workloads, registries, and images — across multicloud and on-premises environments. It covers five core domains:

1. **Security posture management** — continuous monitoring of cloud APIs, Kubernetes APIs, and Kubernetes workloads; resource discovery, inventory, misconfiguration detection, contextual risk assessment, and risk hunting through the cloud security explorer.
2. **Vulnerability assessment** — agentless assessment of container registry images, running containers, and supported Kubernetes nodes, with remediation guidance, daily re-scans, coverage for OS and language packages, and exploitability insights.
3. **Run-time threat protection** — Kubernetes-aware detection for clusters, nodes, and workloads, mapped to the **MITRE ATT&CK framework for Containers**.
4. **Software supply chain protection** — scanning images and associating findings with the image in the registry, which other capabilities such as gated deployments then consume.
5. **Deployment and monitoring** — at-scale deployment and visibility into clusters that are missing sensors or are not fully protected.

```mermaid
flowchart LR
    REG["Container registry<br/>ACR · ECR · GCR / Artifact Registry"] -->|image push| VA["Agentless image<br/>vulnerability assessment"]
    K8S["Kubernetes cluster<br/>AKS · EKS · GKE · Arc"] --> API["Kubernetes API access<br/>agentless discovery & posture"]
    K8S --> AUD["Control-plane audit logs<br/>agentless collection"]
    K8S --> SENS["Defender sensor<br/>DaemonSet · eBPF"]
    K8S --> POL["Azure Policy for Kubernetes<br/>Gatekeeper v3 admission webhook"]
    VA --> GRAPH["Cloud security graph<br/>attack paths · security explorer"]
    API --> GRAPH
    AUD --> ALERT[Security alerts]
    SENS --> ALERT
    POL --> REC[Hardening recommendations]
    ALERT --> XDR["Microsoft Defender portal<br/>incidents · hunting"]
    ALERT --> WFA["Workflow automation<br/>Logic Apps"]
```

!!! tip "Agentless for posture, in-cluster for runtime"
    Image vulnerability assessment, Kubernetes posture assessment, and **control-plane** threat detection are all **agentless**. Only **runtime threat detection** requires in-cluster components. Knowing which is which tells you exactly what a cluster loses if the sensor can't be deployed there.

## Core concepts

| Term | What it means |
|---|---|
| **Defender sensor** | A lightweight **DaemonSet** on each node that collects runtime telemetry — Kubernetes events, process, and network data — using **eBPF**, for runtime threat protection. Deployed as an Arc-enabled Kubernetes extension outside AKS |
| **Defender Security Gating** | An admission control layer, enabled with the sensor, that evaluates deployments against security policies **before workloads run** in the cluster |
| **Defender Runtime Anti Malware** | Runtime malware detection for Kubernetes hosts and containers, with an option to block malicious file execution in real time |
| **Azure Policy for Kubernetes** | A pod extending open-source **Gatekeeper v3**, registered as a web hook to Kubernetes **admission control**, enabling at-scale enforcement and safeguards; needs to be installed on only one node |
| **Kubernetes API access** | Lets Defender for Cloud read the Kubernetes API for cluster inventory, configuration analysis, and anything that depends on Kubernetes metadata |
| **Registry access** | Enables **agentless vulnerability assessment** of container images in connected registries |
| **Security findings** | The sub-component that generates findings and links them to images when new images are pushed or existing images are updated — **cannot be enabled through Azure Policy** |
| **Agentless discovery for Kubernetes** | Zero-footprint, API-based discovery of clusters, configurations, and deployments |
| **Agentless scanning for machines** | Vulnerability and secret scanning of Kubernetes **nodes** |
| **Control plane hardening** | Continuous assessment of cluster configuration against the initiatives applied to your subscriptions, producing recommendations |
| **Cloud security graph** | The graph that combines inventory, configuration, and vulnerability data to compute **attack paths** and power the **security explorer** |

## Prerequisites

=== "Licensing"

    - An **Azure subscription** with **Microsoft Defender for Cloud** available.
    - **Defender for Containers** enabled — billed per vCore for cluster protection, plus a separate charge for **container image vulnerability assessment** in connected registries.
    - Some vulnerability-assessment views also work with **Defender CSPM** enabled instead of Defender for Containers — check the component combination required for the specific capability.
    - Review pricing on the [Defender for Cloud pricing page](https://azure.microsoft.com/pricing/details/defender-for-cloud/).

=== "Roles"

    - **Security Admin** or **Owner** on the subscription — to enable the plan and configure components.
    - **Owner** or **Contributor** on the cluster resources — to deploy the Defender sensor and Azure Policy extension.
    - **Security Reader** — read-only review of recommendations, alerts, and findings.
    - **Subscription Contributor** — required to generate **sample alerts** for validation.
    - Connecting **EKS** and **GKE** clusters requires the corresponding AWS or GCP permissions to create the connector's roles and log sinks.

=== "Scope & limits"

    - Enable the plan at **subscription**, **AWS connector**, or **GCP connector** scope, then toggle components per environment — the component list differs between Azure, AWS, and GCP.
    - **Runtime threat detection requires in-cluster components.** Image vulnerability assessment, Kubernetes posture assessment, and control-plane threat detection do **not**.
    - Non-AKS clusters — **EKS, GKE, and on-premises** — are connected through **Azure Arc-enabled Kubernetes**, and the Defender sensor and Azure Policy extension are deployed as **Arc extensions**.
    - Kubernetes **audit log data is not stored in the Log Analytics workspace** even though the sensor registers with one and acts as a data pipeline.
    - The **Security findings** component can't be enabled through Azure Policy — toggle it on the plan **Settings** page.
    - When automatic provisioning is enabled on a GCP connector, the Defender sensor is installed **after the cluster is discovered** and can take **several hours** to complete.
    - Review [network access and permissions requirements](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-containers-network-access) before deploying into a restricted-egress cluster.

=== "Before you start"

    - Inventory clusters and registries: AKS clusters, EKS/GKE clusters, Arc-connected on-premises clusters, and every registry that feeds them.
    - Confirm **egress connectivity** from cluster nodes to the Defender for Cloud endpoints, especially in air-gapped or proxy-only networks.
    - Identify a **non-production cluster** for the sensor and admission-control pilot.
    - Agree with the platform team which **Azure Policy for Kubernetes** initiative you will assign, and confirm everything starts in **audit** mode.
    - Nominate the owner of image remediation — findings that no one owns are findings that never get fixed.

## What you'll accomplish

By the end of this lab you will:

- [x] Enable **Defender for Containers** and choose the right **components** per environment
- [x] Turn on **registry access** and review **image vulnerability assessment** findings for ACR and multicloud registries
- [x] Deploy the **Defender sensor** and see **runtime threat protection** alerts for control plane and workloads
- [x] Harden clusters with **Azure Policy for Kubernetes** and add **admission control**
- [x] Extend coverage to **EKS, GKE, and Arc-enabled** Kubernetes
- [x] Investigate container alerts in the **Defender portal**, explore **attack paths**, and wire up **workflow automation**

## Use cases covered

Each use case is one way to implement Defender for Containers, walked through as **preconfig → configure → validate**:

| # | Surface | What you configure | Time |
|---|---|---|---|
| 1 | **Plan and components** | Sensor, Azure Policy, agentless discovery, agentless VA, registry access | ~40 min |
| 2 | **Registry & image VA** | ACR and multicloud registry scanning, running-container findings | ~40 min |
| 3 | **Runtime threat protection** | Control-plane and workload alerts | ~35 min |
| 4 | **Hardening & admission control** | Azure Policy for Kubernetes, Gatekeeper, security gating | ~40 min |
| 5 | **Multicloud & Arc** | EKS, GKE, and on-premises/Arc clusters | ~45 min |
| 6 | **Investigate, hunt & automate** | Defender portal, attack paths, workflow automation | ~40 min |

## Generate lab data

"Lab data" for this module is one AKS cluster, one Azure Container Registry, and a deliberately outdated image so the vulnerability assessment has something real to report.

```azurecli
# Variables — the registry name must be globally unique and lowercase.
RG=rg-mdc-containers-lab
LOC=eastus
ACR=acrmdclab$RANDOM
AKS=aks-mdc-lab

az group create --name $RG --location $LOC

# 1. Azure Container Registry — the source of images for the cluster.
az acr create \
  --resource-group $RG \
  --name $ACR \
  --sku Standard

# 2. AKS cluster attached to the registry.
az aks create \
  --resource-group $RG \
  --name $AKS \
  --node-count 2 \
  --node-vm-size Standard_D2s_v5 \
  --attach-acr $ACR \
  --generate-ssh-keys

az aks get-credentials --resource-group $RG --name $AKS --overwrite-existing

# 3. Import a deliberately old public image so vulnerability assessment has findings.
az acr import \
  --name $ACR \
  --source mcr.microsoft.com/dotnet/aspnet:6.0 \
  --image lab/aspnet:6.0

# 4. Run it in the cluster so it also appears as a *running* container finding.
kubectl create deployment lab-web --image=$ACR.azurecr.io/lab/aspnet:6.0
kubectl get pods -o wide
```

Add a workload with a hardening problem, so the Azure Policy recommendations in use case 4 have a target:

```yaml
# privileged-pod.yaml — deliberately non-compliant. Deploy to the LAB cluster only.
apiVersion: v1
kind: Pod
metadata:
  name: lab-privileged
spec:
  containers:
    - name: busybox
      image: mcr.microsoft.com/azurelinux/busybox:1.36
      command: ["sh", "-c", "sleep 3600"]
      securityContext:
        privileged: true
```

```bash
kubectl apply -f privileged-pod.yaml
```

!!! warning "Lab cluster only, and delete it afterwards"
    The privileged pod above exists to trigger a hardening recommendation — never apply it to a shared or production cluster. The cluster and registry are billed as normal Azure resources **and** against the Defender plan's vCore and image-scan meters. Run `az group delete --name $RG --yes --no-wait` when the lab is finished.

## Recommended policy setup

!!! tip "Turn components on in the order you can absorb them"
    The plan is a set of independent components, not a single switch. Start with the **agentless** ones — they have no cluster footprint and no deployment risk — then add the **Defender sensor** for runtime detection, and only then turn admission control from audit to enforce.

| Setting | Recommended start |
|---|---|
| Kubernetes API access | **On** — zero footprint, and most posture capabilities depend on it |
| Registry access (+ Security findings) | **On** — image findings are the highest-value, lowest-risk output |
| Agentless scanning for machines | **On** — node vulnerability and secret scanning, excluded by tag where required |
| Defender sensor | **On** for production clusters; pilot on one non-production cluster first |
| Defender Security Gating | **Audit** first; enforce only after the pipeline has been quiet for a full release cycle |
| Defender Runtime Anti Malware | **On** in detect mode; enable real-time blocking after tuning |
| Azure Policy for Kubernetes | **On**, with the initiative assigned in **audit** mode |
| Non-AKS clusters | Connect through **Azure Arc-enabled Kubernetes** and deploy the sensor and policy extension as Arc extensions |
| Alert routing | Workflow automation for High severity, plus Defender XDR incident review |

## Use case 1 — Enable Defender for Containers and its components

*Your AKS cluster runs production traffic and the platform team is protective of what gets deployed into it. Turn on the agentless components immediately, and introduce the in-cluster sensor as a deliberate, reviewed change.*

### Preconfig

**Security Admin** or **Owner** on the subscription, the AKS cluster and registry from [lab data](#generate-lab-data), and confirmed egress connectivity from the cluster nodes. Decide which components go on now and which wait for the pilot.

### Configure

=== "Azure portal"

    1. Sign in to the **[Azure portal](https://portal.azure.com)**.
    2. Go to **Microsoft Defender for Cloud → Environment settings**.
    3. Select the **subscription** where your AKS clusters are located.
    4. On the **Defender plans** page, find the **Containers** row and toggle the status to **On**.
    5. Select **Settings** in the Containers plan row.
    6. Toggle the components **On** or **Off**:
        - **Agentless scanning for machines** — agentless vulnerability and secret scanning on Kubernetes nodes. Add an **exclusion tag name and value** to exclude machines.
        - **Defender sensor** — deploys the sensor to cluster nodes to collect runtime security telemetry used for threat detection.
            - **Enable Defender Security Gating** — adds an admission control layer that evaluates deployments against security policies before workloads run.
            - **Enable Defender Runtime Anti Malware** — runtime malware detection for Kubernetes hosts and containers, optionally blocking malicious file execution in real time.
        - **Azure Policy** — deploys the Azure Policy for Kubernetes add-on for posture assessments and related recommendations.
        - **Kubernetes API access** — lets Defender for Cloud read the Kubernetes API for inventory, configuration analysis, and metadata-dependent capabilities.
        - **Registry access** — enables agentless vulnerability assessment for images in connected registries.
            - **Security findings** — generates findings and links them to images when new images are pushed or existing images are updated.
    7. Select **Save**.

    !!! note "Security findings is portal-only"
        The **Security findings** component **can't be enabled through Azure Policy**. Toggle it on the plan **Settings** page.

=== "Azure CLI"

    ```azurecli
    # Check the current state of the Containers plan.
    az security pricing show --name Containers

    # Enable Defender for Containers on the current subscription.
    az security pricing create --name Containers --tier standard

    az security pricing show --name Containers
    ```

    Component-level configuration (sensor, Azure Policy, registry access, and so on) is done on the plan **Settings** page in the portal or through the Pricings API extensions.

=== "What each component gives you"

    | Capability | Agentless | Requires in-cluster components |
    |---|---|---|
    | Image vulnerability assessment | Yes | No |
    | Kubernetes posture assessment | Yes | No |
    | Runtime threat detection | No | **Yes** |
    | Control plane threat detection | Yes | No |

### Validate

1. Go to **Microsoft Defender for Cloud → Environment settings**, select the subscription, and verify **Containers** is set to **On**.
2. Select **Settings** next to Containers and confirm the required components are enabled.
3. Confirm the cluster appears in **Inventory** with the plan applied.
4. Run `kubectl get pods --all-namespaces` and confirm the Defender sensor DaemonSet pods are running on every node (if you enabled the sensor).
5. Use the plan's deployment and monitoring view to confirm no cluster is reported as **missing a sensor** or **not fully protected**.

!!! success "What 'good' looks like"
    Agentless components are on across the subscription, the sensor is running on the pilot cluster's nodes, and the plan reports no unprotected clusters that you didn't deliberately exclude.

---

## Use case 2 — Registry and image vulnerability assessment

*A base image three versions out of date is running in eleven namespaces. Scan the registry, connect findings to what is actually running, and give the platform team a list ordered by exploitability rather than by CVE count.*

### Preconfig

**Registry access** and **Security findings** enabled from use case 1, the ACR and the imported image from [lab data](#generate-lab-data), and a named owner for image remediation.

### Configure

=== "Azure portal"

    1. Open **Microsoft Defender for Cloud → Recommendations**.
    2. Review the **container registry image** vulnerability recommendation — findings are generated when new images are pushed to supported registries and refreshed periodically based on registry configuration.
    3. Open a finding for **remediation guidance**, **exploitability insights**, and the affected OS and language packages.
    4. Switch to the **running containers** vulnerability recommendation to see which findings are actually in production. Use the **Flat list** recommendations view to see recommendations at the affected-resource level.
    5. Prioritize by exploitability and by whether the image is running, not by raw CVE counts.

=== "Multicloud registries"

    Registry access covers connected registries in other clouds too. On a **GCP connector**, **Registry access** enables agentless vulnerability assessment for images stored in **Google Container Registry (GCR)** and **Artifact Registry**, with the same **Security findings** sub-component generating and linking findings on push or update. Configure it on the connector's Containers plan **Settings** page, exactly as you did for the Azure subscription.

=== "Component combinations"

    To see vulnerabilities for **running containers**, **Defender for Containers** or **Defender CSPM** must be enabled with one of these combinations:

    | Combination | What it gives you |
    |---|---|
    | **Registry access** + (**Kubernetes API access** or **Defender sensor**) | Maps registry-scanned images to running workloads |
    | **Agentless scanning for machines** + (**Kubernetes API access** or **Defender sensor**) | Registry-agnostic runtime vulnerability assessment |

!!! tip "Findings come back signed"
    The vulnerability findings artifact is **signed with a Microsoft certificate** for integrity and authenticity and is associated with the container image in the registry — which is what makes gated deployment decisions trustworthy.

### Validate

1. Push or re-import an image to the lab registry and confirm a **quick scan** produces findings for it.
2. Confirm findings for the deployed `lab-web` workload appear under the **running containers** recommendation.
3. Confirm results **refresh daily** — re-check a finding you remediated and confirm it clears.
4. Open **Cloud security explorer**, query for container images with high-severity vulnerabilities, and confirm the findings reached the security graph.
5. Confirm the remediation owner receives the list in a form they can act on — a recommendation nobody exports is a recommendation nobody fixes.

---

## Use case 3 — Runtime threat protection for Kubernetes clusters

*Someone execs into a running pod at 02:00 and starts enumerating service account tokens. There is no disk to image and the pod will be gone in ten minutes — the sensor and the control-plane audit stream are the only witnesses.*

### Preconfig

The **Defender sensor** enabled from use case 1 and running as a DaemonSet on the cluster nodes, plus **Kubernetes API access** so alerts carry cluster context. Confirm your SOC knows what a container alert looks like before you generate one.

### Configure

=== "Where detections come from"

    | Layer | Source | Component required |
    |---|---|---|
    | **Control plane** | Kubernetes audit logs, collected agentlessly | None in-cluster |
    | **Node and workload runtime** | Defender sensor — Kubernetes events, process, and network data via **eBPF** | **Defender sensor** |
    | **Runtime malware** | Defender Runtime Anti Malware | **Defender sensor** |

=== "Azure portal"

    1. Confirm the **Defender sensor** is **On** for the environment in **Environment settings → Containers → Settings**.
    2. Optionally enable **Defender Runtime Anti Malware** — start in detection mode, and enable real-time blocking of malicious file execution only after tuning.
    3. Open **Defender for Cloud → Security alerts** and filter by the cluster resource.
    4. Open an alert and read the **MITRE ATT&CK for Containers** tactic mapping, the affected pod, node, and namespace, and the recommended response.
    5. Confirm the alert also appears in the **[Microsoft Defender portal](https://security.microsoft.com)** under **Incidents & alerts**.

=== "Sample alerts"

    1. As a **Subscription Contributor**, open the **Security alerts** page in Defender for Cloud.
    2. From the toolbar, select **Sample alerts**.
    3. Select the **subscription** and the **Defender for Containers** plan.
    4. Select **Create sample alerts**. Alerts appear after a few minutes, and in every destination you have configured.

!!! note "The sensor registers with a workspace, but audit logs don't go there"
    The Defender sensor registers with a **Log Analytics workspace** and acts as a data pipeline — but the **Kubernetes audit log data isn't stored** in that workspace. Don't plan your retention strategy around finding it there.

### Validate

1. Confirm the sensor DaemonSet is running on every node: `kubectl get daemonset --all-namespaces`.
2. Generate **sample alerts** for the Containers plan and confirm they arrive in **Security alerts**, in your SIEM, and in email.
3. Confirm one alert opens in the **Microsoft Defender portal** as an incident with the cluster, node, and pod attached — see [investigate and respond to container threats](https://learn.microsoft.com/defender-xdr/investigate-respond-container-threats).
4. Confirm the alert's MITRE mapping is visible to your analysts, and that your runbook says what to do for each tactic.

---

## Use case 4 — Kubernetes hardening and admission control

*Half the pods in your cluster run as root because nothing has ever stopped them. Assign a policy initiative in audit mode, fix what it finds, then turn on admission control so the next non-compliant deployment is rejected at the API server instead of discovered in a review.*

### Preconfig

The **Azure Policy** component enabled from use case 1 so the **Azure Policy for Kubernetes** add-on is deployed, and the deliberately privileged pod from [lab data](#generate-lab-data). Agree with the platform team that everything starts in **audit** mode.

### Configure

=== "Azure Policy for Kubernetes"

    1. Confirm the **Azure Policy** component is **On** in **Environment settings → Containers → Settings** — it deploys the Azure Policy for Kubernetes add-on that enables Kubernetes security posture assessments and related security recommendations.
    2. The add-on is a pod extending open-source **Gatekeeper v3**, registered as a **web hook to Kubernetes admission control**. On Arc-connected clusters it is deployed as an **Arc-enabled Kubernetes extension** and only needs to be installed on **one node**.
    3. In the **Azure Policy** dashboard, assign a Kubernetes policy initiative to the subscription or resource group, with the effect set to **audit**.
    4. In Defender for Cloud, open **Recommendations** and work through the Kubernetes hardening items — control plane hardening continuously assesses cluster configuration against the initiatives applied to your subscriptions and raises a recommendation for each misconfiguration.
    5. Once the audit findings are clean, change the effect on selected policies to **deny** so admission control enforces them.

=== "Defender Security Gating"

    **Defender Security Gating** is enabled alongside the **Defender sensor** and adds an admission control layer that evaluates deployments against **security policies** — including vulnerability findings associated with the image — **before workloads run in the cluster**. This is what turns the image scanning in use case 2 into a preventive control rather than a report.

    1. In **Environment settings → Containers → Settings**, expand **Defender sensor**.
    2. Enable **Defender Security Gating**.
    3. Start with the gate in a non-blocking posture, review what it *would* have stopped over a full release cycle, then enforce.

=== "Verify with kubectl"

    ```bash
    # Confirm the Azure Policy / Gatekeeper components are running.
    kubectl get pods --all-namespaces | grep -i -E "gatekeeper|azure-policy"

    # After switching a policy to deny, confirm a non-compliant workload is rejected.
    kubectl apply -f privileged-pod.yaml
    ```

!!! warning "Audit before you deny"
    Admission control rejects workloads at the API server. A `deny` effect assigned before you have cleaned up existing non-compliance will fail deployments — including rollbacks during an incident. Run in **audit** for at least one full release cycle and review what would have been blocked.

### Validate

1. Confirm the Gatekeeper / Azure Policy pods are running in the cluster.
2. Confirm the privileged lab pod appears in a Kubernetes hardening **recommendation** while the policy is in audit mode.
3. Switch the relevant policy to **deny**, re-apply `privileged-pod.yaml`, and confirm the API server **rejects** it with a policy message.
4. Confirm a compliant workload still deploys successfully — an admission controller that blocks everything is an outage, not a control.
5. Confirm the hardening recommendations turn healthy as you remediate, and that the cluster's posture is reflected in the security graph.

---

## Use case 5 — Multicloud: EKS, GKE, and Arc-enabled Kubernetes

*Your Kubernetes estate is not all AKS. Bring EKS and GKE clusters, plus the on-premises clusters in the factory datacentre, into the same recommendations, findings, and alert queue.*

### Preconfig

An **AWS connector** and/or **GCP connector** in Defender for Cloud, permissions in those clouds to create the connector's roles and log sinks, and network connectivity for **Azure Arc-enabled Kubernetes** from each cluster. Review the [network access and permissions reference](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-containers-network-access) first.

### Configure

=== "Amazon EKS"

    Defender for Cloud collects **Kubernetes audit log data without an agent** from EKS. Full protection needs:

    1. **Kubernetes audit logs** — the AWS account's **CloudWatch** enables and collects audit log data through an agentless collector and sends it to the Defender for Cloud backend for analysis.
    2. **Azure Arc-enabled Kubernetes** — connects your EKS clusters to Azure so Defender for Cloud can deploy security components as **Arc extensions**.
    3. **Defender sensor** — a lightweight DaemonSet on each node collecting runtime telemetry via **eBPF**, deployed as an Arc-enabled Kubernetes extension.
    4. **Azure Policy for Kubernetes** — the Gatekeeper v3 admission web hook, deployed as an Arc-enabled Kubernetes extension.

    Enable them from **Environment settings →** the **AWS connector → Containers → Settings**.

=== "Google GKE"

    1. Go to **Environment settings** and select the relevant **GCP connector**.
    2. On the **Defender plans** page, find the **Containers** row and toggle the status to **On**.
    3. Select **Settings** in the Containers plan row and toggle on:
        - **Agentless threat protection** — collects Kubernetes control plane audit logs and analyses them for control-plane detections. Logs are exported from GKE to your Google Cloud project via **GCP Cloud Logging**.
        - **Auto provision Defender's sensor for Azure Arc** — deploys the sensor as an Azure Arc Kubernetes extension, running as a DaemonSet on cluster nodes.
            - **Enable Defender Security Gating** — admission control evaluating deployments before workloads run.
        - **Auto provision Azure Policy extension for Azure Arc** — deploys the Azure Policy extension for posture assessments and recommendations.
        - **Kubernetes API access** — cluster inventory, configuration analysis, and metadata-dependent capabilities.
        - **Registry access** — agentless vulnerability assessment for images in **Google Container Registry (GCR)** and **Artifact Registry**, with **Security findings** generating and linking findings on push or update.
    4. Select **Save**.

    !!! note "Auto-provisioning takes time"
        When automatic provisioning is enabled, the Defender sensor is installed **after the cluster is discovered** and can take **several hours** to complete.

=== "On-premises and Arc"

    1. Connect the cluster as an **Azure Arc-enabled Kubernetes** cluster.
    2. In **Environment settings**, select the **Azure subscription** that contains the Azure Arc-enabled Kubernetes cluster resource.
    3. On the **Defender plans** page, find the **Containers** row and toggle the status to **On**.
    4. Select **Settings** and toggle on **Agentless scanning for machines**, **Defender sensor**, **Azure Policy**, **Kubernetes API access**, and **Registry access**.
    5. Select **Save**.

### Validate

1. Confirm each connected cluster appears in Defender for Cloud's **Inventory** with the Containers plan applied.
2. Confirm the **Defender sensor** and **Azure Policy** Arc extensions are installed on the non-AKS clusters.
3. Confirm control-plane alerts are flowing for EKS (via CloudWatch) and GKE (via Cloud Logging) by generating sample alerts and reviewing the alert queue.
4. Confirm images in ECR/GCR/Artifact Registry produce vulnerability findings alongside your ACR images.
5. Confirm the plan's deployment and monitoring view reports **no clusters missing sensors** other than deliberate exclusions.

---

## Use case 6 — Investigate, hunt, and automate

*A container alert is only useful if it lands next to the identity that created the pod and the image that carried the vulnerability. Wire the alerts into the Defender portal, use attack paths to see which clusters are actually reachable, and automate the first response step.*

### Preconfig

At least one protected cluster with alerts, **Defender CSPM** enabled if you want the full attack-path experience, **Subscription Contributor** for sample alerts, and a Logic App for automation.

### Configure

=== "Defender portal"

    1. Open the **[Microsoft Defender portal](https://security.microsoft.com)** → **Incidents & alerts**.
    2. Open a container incident and confirm the cluster, node, pod, image, and the identity involved are all present in the same story.
    3. Follow the guidance in [investigate and respond to container threats](https://learn.microsoft.com/defender-xdr/investigate-respond-container-threats) for containment steps appropriate to a running workload.
    4. Use **Advanced hunting** to pivot from the alert to related activity across the rest of your estate.

=== "Attack paths & security explorer"

    1. In Defender for Cloud, open **Attack paths** and filter for container-related paths — a vulnerable, internet-exposed image on a cluster with an over-permissioned service account is a very different risk from the same image in an isolated namespace.
    2. Open **Cloud security explorer** to build queries across **resources, pods, services, repositories, images, and configurations**.
    3. Use the built-in queries first, then save your own — for example, running containers with a high-severity vulnerability that are exposed to the internet.
    4. Remediate along the path, not per finding. The [CSPM lab](../cspm.md) covers attack-path prioritization in depth.

=== "Workflow automation"

    1. **Defender for Cloud → Workflow automation → Add workflow automation**.
    2. Scope to the **subscription** (or connector), trigger on **Security alert**, and filter to container alerts by severity or name.
    3. Select the **Logic App** to run — notify the platform team's channel, open a ticket, or start a containment playbook.
    4. Add a second automation triggered on **Recommendation** so image-vulnerability drift reaches the remediation owner automatically.
    5. Save. Community playbooks are published in the [Microsoft Defender for Cloud GitHub repository](https://github.com/Azure/Microsoft-Defender-for-Cloud).

### Validate

1. Confirm **sample alerts** for the Containers plan appear in **Security alerts**, in your **SIEM**, and in email.
2. Confirm the alert appears as an **incident in the Microsoft Defender portal** with the container assets attached.
3. Confirm at least one **container attack path** is visible and that its remediation step is actionable by a named owner.
4. Confirm the **workflow automation** fired — check the Logic App run history for one successful run per alert.
5. Save a security explorer query as a recurring review item so posture drift is caught between incidents.

## Extensibility

- **Microsoft Defender XDR** — container alerts appear as incidents in the Defender portal, correlated with identity and endpoint signals, with advanced hunting over the same data.
- **Microsoft Sentinel / SIEM** — export container alerts and recommendations for long-term retention and correlation.
- **Defender CSPM** — the cloud security graph turns image vulnerabilities and cluster configuration into **attack paths**; see the [CSPM lab](../cspm.md).
- **Azure Arc-enabled Kubernetes** — the delivery mechanism for the Defender sensor and Azure Policy extension on EKS, GKE, and on-premises clusters.
- **Azure Policy / Gatekeeper v3** — admission control and at-scale enforcement of Kubernetes safeguards, consistent across every connected cluster.
- **Azure Container Registry and multicloud registries** — image vulnerability assessment results can be published back to the registry **without modifying the original container image**.
- **Azure Logic Apps** — the automation runtime behind workflow automation; community playbooks are published in the Defender for Cloud GitHub repository.

### Integration requirements

| Integration | Requirement |
|---|---|
| Image vulnerability assessment | **Registry access** component; **Security findings** enabled on the plan Settings page (not via Azure Policy) |
| Running-container vulnerability findings | Registry access **+** Kubernetes API access or Defender sensor; **or** agentless scanning for machines **+** Kubernetes API access or Defender sensor |
| Runtime threat detection | **Defender sensor** deployed in-cluster (DaemonSet, eBPF) |
| Control-plane threat detection | Agentless audit-log collection — CloudWatch for EKS, Cloud Logging for GKE |
| Admission control | **Azure Policy for Kubernetes** (Gatekeeper v3 web hook) and/or **Defender Security Gating** with the sensor |
| EKS / GKE / on-premises coverage | AWS or GCP connector, plus **Azure Arc-enabled Kubernetes** for extension delivery |
| Attack paths and security explorer for containers | Defender for Containers, with Defender CSPM for the full graph experience |
| Workflow automation | Logic App in the same tenant, plus permission to trigger it |
| Sample alerts | **Subscription Contributor** role |

## Industry use cases

=== "Financial services"

    Use **Defender Security Gating** and Azure Policy `deny` effects so that images with critical vulnerabilities cannot reach a production namespace at all — a preventive control you can evidence, rather than a report you have to reconcile.

=== "Telecommunication"

    Protect large, elastic clusters running network functions with **agentless discovery and vulnerability assessment**, which impose no per-node deployment work, and reserve the in-cluster sensor for the clusters where runtime detection matters most.

=== "Public sector & SOE"

    Assign a Kubernetes policy initiative that maps to your national or sector baseline, run it in **audit** first for evidence of the current state, and export container findings to a sovereign workspace for retention.

=== "Energy & resources"

    Bring **on-premises clusters at plant sites** in through **Azure Arc-enabled Kubernetes**, where new agents are hard to justify, and use agentless control-plane detection as the minimum viable coverage where the sensor can't be deployed.

=== "Manufacturing & conglomerates"

    Standardize component settings across many business-unit subscriptions and connectors, then use the plan's **deployment and monitoring** view to find the BU clusters that are missing sensors — one central view instead of a survey.

## Change management & rollout

Defender for Containers touches the thing platform teams guard most: what runs inside the cluster. The agentless half is invisible to them; the sensor is a DaemonSet on every node, and admission control can reject a deployment. Sequence the rollout so each of those lands as an expected change, not a surprise at 17:00 on a release day.

| Phase | What you do | Who's affected | Move on when… |
|---|---|---|---|
| **1. Pilot** | Enable the plan on one non-production subscription with **agentless components only** — Kubernetes API access, registry access, agentless scanning. Review image findings with the platform team. | Pilot cluster owners | Findings are understood, ownership is agreed, and there is no cluster impact |
| **2. Expand** | Deploy the **Defender sensor** to the pilot cluster, then to production clusters in waves. Assign the Azure Policy initiative in **audit** mode. Connect EKS/GKE/Arc clusters. | Platform and application teams | Sensor is stable on every node, audit findings are being remediated, and alerts route correctly |
| **3. Tenant-wide** | Enable the plan on all remaining subscriptions and connectors; switch selected policies to **deny** and enable **Defender Security Gating** enforcement; retire manual image-scanning steps. | Everyone deploying to Kubernetes | No cluster reports as missing a sensor, and no legitimate deployment is blocked |
| **4. Operate** | Review image findings and attack paths weekly; re-review policy effects after each platform upgrade; re-verify sensor coverage after node-pool changes. | Ongoing | — |

!!! tip "Least-disruption levers"
    - **Start in a safe mode:** assign every Kubernetes policy in **audit** and run **Defender Security Gating** non-blocking for a full release cycle before enforcing.
    - **Communicate first:** tell platform teams that a DaemonSet will run on their nodes, what it collects, its resource profile, and who to contact if a deployment is rejected.
    - **Keep a rollback path:** each component can be toggled off independently, the sensor and policy extensions can be removed, and a `deny` policy effect can be reverted to `audit` in one change.
    - **Log the change:** record the subscription or connector, the components enabled, the policy initiative and effect, and the date in your change-management system.

## Summary & golden rules

- **Agentless first.** Image and node vulnerability assessment, Kubernetes posture, and control-plane detection need nothing in the cluster — turn them on before you negotiate about the sensor.
- **Runtime detection needs the sensor.** If a cluster can't run the DaemonSet, be explicit that it has posture coverage but no runtime coverage.
- **Audit before deny.** Admission control is the most valuable and most disruptive part of this plan; enforce only after a full release cycle of clean audit results.
- **Prioritize by attack path, not CVE count.** A vulnerable image that is internet-exposed and over-permissioned is the one to fix first.

## Sources

- [Introduction to Microsoft Defender for Containers](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-containers-introduction)
- [Enable Defender for Containers in Microsoft Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-containers-enable-plan)
- [Defender for Containers architecture](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-containers-architecture)
- [Network access and permissions reference for Defender for Containers](https://learn.microsoft.com/azure/defender-for-cloud/defender-for-containers-network-access)
- [Defender for Containers support matrix](https://learn.microsoft.com/azure/defender-for-cloud/support-matrix-defender-for-containers)
- [Agentless container vulnerability assessment in Azure](https://learn.microsoft.com/azure/defender-for-cloud/agentless-vulnerability-assessment-azure)
- [Vulnerability assessment for Kubernetes nodes](https://learn.microsoft.com/azure/defender-for-cloud/kubernetes-nodes-va)
- [View and remediate vulnerabilities for running containers](https://learn.microsoft.com/azure/defender-for-cloud/view-and-remediate-vulnerabilities-containers)
- [Review security recommendations](https://learn.microsoft.com/azure/defender-for-cloud/review-security-recommendations)
- [Investigate and respond to container threats in Microsoft Defender XDR](https://learn.microsoft.com/defender-xdr/investigate-respond-container-threats)
- [Build queries with cloud security explorer](https://learn.microsoft.com/azure/defender-for-cloud/how-to-manage-cloud-security-explorer)
- [Identify and remediate attack paths](https://learn.microsoft.com/azure/defender-for-cloud/how-to-manage-attack-path)
- [What is the cloud security graph?](https://learn.microsoft.com/azure/defender-for-cloud/concept-attack-path)
- [Validate alerts in Microsoft Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud/alert-validation)
- [az security pricing (Azure CLI reference)](https://learn.microsoft.com/cli/azure/security/pricing)
