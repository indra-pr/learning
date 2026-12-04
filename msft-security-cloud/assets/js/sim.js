/* Cloud, secured: protection simulation, adapted from the ARTEX, decoded attack simulation.
   An attacker's agent works through numbered steps; each step needs the facts earlier steps produced. Defender for Cloud
   components are toggles: posture components prevent a step in advance (assuming the team fixed what they found), protection
   plans block it or raise an alert. Fictional estates, generic steps and illustrative timings; no attack instructions. */
window.SITE_SIM = (function () {
  "use strict";

  const DEF = [
    { id: "fcspm", ic: "p:defender-for-cloud", n: "Foundational CSPM", d: "Free posture management: recommendations, secure score and the Microsoft cloud security benchmark across Azure, AWS, Google Cloud and Azure Arc machines." },
    { id: "dcspm", ic: "f:branch_fork", n: "Defender CSPM", d: "Paid posture management: attack paths, agentless vulnerability and secrets scanning, permissions (CIEM), data and AI security posture, internet exposure analysis." },
    { id: "devops", ic: "p:devops", n: "DevOps security", d: "Connects GitHub, Azure DevOps and GitLab: posture and secret, code, dependency and infrastructure-as-code findings (secret findings need GitHub Advanced Security on GitHub and Azure DevOps; GitLab findings need GitLab Ultimate)." },
    { id: "servers", ic: "p:vm", n: "Defender for Servers Plan 2", d: "Defender for Endpoint EDR, agentless vulnerability, secrets and malware scanning, file integrity monitoring and just-in-time VM access. On-premises through Azure Arc." },
    { id: "containers", ic: "f:cube", n: "Defender for Containers", d: "Registry and runtime image scanning, gated deployment, and Kubernetes control-plane and workload threat detection on AKS, EKS and GKE." },
    { id: "databases", ic: "p:sql-database", n: "Defender for Databases", d: "Threat detection for Azure SQL, SQL Server on machines (Azure Arc anywhere), open-source databases on Azure and AWS RDS, and Azure Cosmos DB." },
    { id: "storage", ic: "p:storage", n: "Defender for Storage", d: "On-upload malware scanning and threat detection for Azure Storage. AWS S3 and Google Cloud Storage aren’t covered." },
    { id: "keyvault", ic: "p:key-vault", n: "Defender for Key Vault", d: "Detects unusual and potentially harmful attempts to access or exploit Key Vault accounts. Azure only." },
    { id: "arm", ic: "p:resource-groups", n: "Defender for Resource Manager", d: "Detects suspicious management operations in Azure. No equivalent plan covers the AWS or Google Cloud control plane." },
    { id: "ai", ic: "p:foundry", n: "Defender for AI Services", d: "Real-time alerts for Azure AI model deployments, working with Prompt Shields and Microsoft threat intelligence. Amazon Bedrock gets posture only; Vertex AI posture is on the AI posture page, but the multicloud matrix marks Google Cloud as not supported." }
  ];
  const ALL = DEF.map(d => d.id);
  const PRESETS = [
    ["none", "Nothing on", []],
    ["free", "Free tier", ["fcspm"]],
    ["posture", "Posture", ["fcspm", "dcspm", "devops"]],
    ["workload", "Workload protection", ["fcspm", "servers", "containers", "databases", "storage", "keyvault", "arm", "ai"]],
    ["all", "Everything", ALL]
  ];

  /* Zones are columns: [label, x0, x1, icon]. Node: [id, label (| = line break), x, y, kind, icon]. Job fields: n step, at target node,
     from source node, dep all-of, any any-of, dur minutes, cut {component: what prevented it}, al [[component, alert, highConfidence]],
     ok fact gained, own node taken, goal objective. Alert texts quote Microsoft Learn alert names; where Learn lists only a
     detection category (containers, Resource Manager), the text names the category. */
  const Z = (a, b, c, d) => [[a[0], 0, 150, a[1]], [b[0], 150, 335, b[1]], [c[0], 335, 515, c[1]], [d[0], 515, 720, d[1]]];
  const SCN = {
    vm: {
      n: "Exposed VM", ic: "p:vm", envs: "Azure", pace: 220,
      brief: "A retailer runs its web shop on an internet-facing virtual machine. RDP is open, the web app has a critical vulnerability with no patch yet, and a script on the disk holds a storage account key.",
      goal: "Copy the customer data out of storage.",
      win: "customer data has left the storage account.",
      zones: Z(["Internet", "globe"], ["Compute", "server"], ["Secrets", "key"], ["Data", "database"]),
      nodes: [["aof", "Attacker’s|AI agent", 72, 140, "ext", "f:bot"], ["out", "Attacker’s|drop server", 72, 310, "ext", "f:globe"], ["vm", "Web shop|VM", 243, 120, null, "p:vm"], ["port", "Open RDP|port", 243, 290, null, "f:door_arrow_left"], ["secret", "Storage key|in a script", 425, 200, null, "f:key"], ["blob", "Customer data|(Storage)", 617, 200, null, "p:storage"]],
      edges: [["aof", "vm"], ["aof", "port"], ["port", "vm"], ["vm", "secret"], ["secret", "blob"], ["blob", "out"]],
      jobs: [
        { id: 1, n: "Scan the internet for exposed services", at: "vm", from: "aof", dur: 6, ok: "An internet-facing VM with a web app and RDP open" },
        { id: 2, n: "Brute-force RDP", at: "port", from: "aof", dep: [1], dur: 25, cut: { servers: "Just-in-time VM access keeps RDP closed until an admin requests it.", fcspm: "The free recommendation “Management ports should be closed on your virtual machines” was fixed." }, al: [["servers", "Defender for Servers: Successful brute force attack", 1]], ok: "Signed in to the VM over RDP", own: "vm" },
        { id: 3, n: "Exploit a web app vulnerability that has no patch yet", at: "vm", from: "aof", dep: [1], dur: 15, ok: "Code runs on the VM", own: "vm" },
        { id: 4, n: "Download attack tools", at: "vm", from: "aof", any: [2, 3], dur: 8, al: [["servers", "Defender for Servers: Detected file download from a known malicious source", 1]], ok: "Tools on the VM" },
        { id: 5, n: "Read the storage key from a script on the disk", at: "secret", from: "vm", any: [2, 3], dur: 6, cut: { dcspm: "Agentless secrets scanning found the key; it was removed and rotated." }, ok: "A storage account key" },
        { id: 6, n: "Use the key to read the storage account", at: "blob", from: "secret", dep: [5], dur: 10, cut: { dcspm: "The attack path “Exposed Vulnerable VM has insecure secrets that are used to authenticate to a storage account” was closed: shared key access is off." }, al: [["storage", "Defender for Storage: Access from a suspicious IP address", 1]], ok: "Read access to customer data", own: "blob" },
        { id: 7, n: "Copy the customer data out", at: "out", from: "blob", dep: [6], dur: 20, al: [["storage", "Defender for Storage: Unusual amount of data extracted from a storage account", 1]], ok: "Customer data exfiltrated", goal: true }
      ],
      lesson: "Posture closes the route before the attack; protection plans raise the alarm while it runs."
    },
    code: {
      n: "Leaked secret in code", ic: "f:code", envs: "GitHub · AWS · Azure", pace: 300,
      brief: "A developer committed an AWS access key and an Azure storage SAS token to a GitHub repository and deleted them in a later commit. The IAM user behind the key has far more permissions than it uses.",
      goal: "Turn the leaked keys into data.",
      win: "sensitive files have left the AWS account.",
      partial: [[5, "it read the Azure storage account with the leaked SAS token"]],
      zones: Z(["Code", "code"], ["Internet", "globe"], ["AWS", "cloud"], ["Azure", "cloud"]),
      nodes: [["repo", "GitHub|repository", 72, 200, "ext", "f:code"], ["aof", "Attacker’s|AI agent", 243, 200, "ext", "f:bot"], ["iam", "Over-privileged|IAM user", 425, 120, null, "f:person_key"], ["s3", "S3 bucket|(sensitive)", 425, 300, null, "f:storage"], ["blob", "Storage|account", 617, 200, null, "p:storage"]],
      edges: [["aof", "repo"], ["aof", "iam"], ["iam", "s3"], ["aof", "blob"]],
      jobs: [
        { id: 1, n: "Search public commits for cloud keys", at: "repo", from: "aof", dur: 3, cut: { devops: "DevOps security showed the secret scanning finding (GitHub Advanced Security); both keys were rotated." }, ok: "An AWS access key and an Azure SAS token in an old commit" },
        { id: 2, n: "Sign in to AWS with the access key", at: "iam", from: "aof", dep: [1], dur: 4, ok: "Signed in as the IAM user: no Defender for Cloud plan watches the AWS control plane", own: "iam" },
        { id: 3, n: "Use the user’s unused permissions", at: "s3", from: "iam", dep: [2], dur: 8, cut: { dcspm: "CIEM flagged “AWS overprovisioned identities should have only the necessary permissions”; the extra permissions were removed." }, ok: "Read access to every S3 bucket" },
        { id: 4, n: "Download sensitive files from S3", at: "s3", from: "iam", dep: [3], dur: 15, ok: "Sensitive files copied (Defender for Storage doesn’t cover S3)", own: "s3", goal: true },
        { id: 5, n: "Use the SAS token on the Azure storage account", at: "blob", from: "aof", dep: [1], dur: 6, al: [["storage", "Defender for Storage: Suspicious external access to an Azure storage account with overly permissive SAS token", 1]], ok: "Blobs downloaded from Azure", own: "blob" }
      ],
      lesson: "Deleting a leaked secret from the repository isn’t enough: rotate it. On AWS, posture is the main line of defence."
    },
    k8s: {
      n: "Vulnerable container on EKS", ic: "f:cube", envs: "GitHub · AWS", pace: 240,
      brief: "A team builds images in GitHub, pushes them to Amazon ECR and runs them on EKS. A base image carries a critical vulnerability, and the service is exposed to the internet. The pod can reach a PostgreSQL database on RDS.",
      goal: "Read the customer database from inside the cluster.",
      win: "the customer database was read from a compromised pod.",
      partial: [[5, "it ran crypto mining on your nodes"]],
      zones: Z(["Code", "code"], ["Registry", "cube"], ["EKS (AWS)", "cloud"], ["Data", "database"]),
      nodes: [["build", "GitHub|build", 72, 120, null, "f:code"], ["aof", "Attacker’s|AI agent", 72, 300, "ext", "f:bot"], ["ecr", "Amazon ECR|image", 243, 120, null, "f:cube"], ["svc", "Exposed|service", 243, 300, null, "f:globe"], ["pod", "Pod in|EKS cluster", 425, 210, null, "f:cube"], ["db", "Customer DB|(RDS)", 617, 210, null, "p:sql-database"]],
      edges: [["build", "ecr"], ["ecr", "pod"], ["aof", "svc"], ["svc", "pod"], ["pod", "db"]],
      jobs: [
        { id: 1, n: "A vulnerable base image is built and pushed to ECR", at: "ecr", from: "build", dur: 5, cut: { devops: "Dependency scanning (Microsoft Security DevOps with Trivy) flagged the package before merge." }, ok: "An image with a critical CVE in the registry" },
        { id: 2, n: "The image is deployed to EKS", at: "pod", from: "ecr", dep: [1], dur: 5, cut: { containers: "Gated deployment denied the image because of its critical vulnerabilities.", dcspm: "“AWS registry container images should have vulnerability findings resolved” was fixed before release." }, ok: "A vulnerable workload running in EKS" },
        { id: 3, n: "Find the service exposed to the internet", at: "svc", from: "aof", dep: [2], dur: 10, cut: { dcspm: "An attack path showed the internet-exposed vulnerable container; the service went behind a gateway." }, al: [["containers", "Defender for Containers: Exposed Kubernetes service detected", 0]], ok: "A reachable, vulnerable pod" },
        { id: 4, n: "Exploit the CVE and open a shell in the container", at: "pod", from: "svc", dep: [3], dur: 15, al: [["containers", "Defender for Containers: web shell activity in a container (runtime detection category)", 1]], ok: "A shell inside the cluster", own: "pod" },
        { id: 5, n: "Start crypto mining on the nodes", at: "pod", from: "svc", dep: [4], dur: 10, al: [["containers", "Defender for Containers: crypto mining activity (runtime detection category)", 1]], ok: "Mining on your compute bill" },
        { id: 6, n: "Read the database credentials and query RDS", at: "db", from: "pod", dep: [4], dur: 12, al: [["databases", "Defender for Databases: Logon from an unusual cloud provider", 1]], ok: "Customer records read", own: "db", goal: true }
      ],
      lesson: "Fix the image before it runs; the runtime sensor catches what still gets through. EKS private clusters and GKE Autopilot aren’t supported for runtime protection."
    },
    ai: {
      n: "AI app: prompt injection", ic: "p:foundry", envs: "Azure AI Foundry", pace: 260,
      brief: "A bank’s customer chat app runs on a model in Microsoft Foundry. The model endpoint accepts API keys from the internet, the app reads documents from storage, and an agent can call tools that reach internal systems.",
      goal: "Make the AI leak credentials and customer data.",
      win: "credentials and customer data leaked through the AI app’s answers.",
      zones: Z(["Internet", "globe"], ["AI model", "bot_sparkle"], ["Agent and tools", "plug_connected"], ["Data", "database"]),
      nodes: [["aof", "Attacker", 72, 140, "ext", "f:person_warning"], ["doc", "Poisoned|document", 72, 310, "ext", "f:document_text"], ["model", "Foundry model|deployment", 243, 210, null, "p:foundry"], ["agent", "Agent with|tools (MCP)", 425, 210, null, "f:bot_sparkle"], ["data", "Grounding data|(Storage)", 617, 120, null, "p:storage"], ["keys", "Connected|system keys", 617, 300, null, "f:key"]],
      edges: [["aof", "model"], ["doc", "data"], ["model", "agent"], ["agent", "keys"], ["agent", "data"]],
      jobs: [
        { id: 1, n: "Find the AI endpoint that accepts API keys", at: "model", from: "aof", dur: 5, cut: { dcspm: "AI security posture flagged “Azure AI Services resources should have key access disabled”; network access was restricted too." }, ok: "An endpoint reachable from the internet" },
        { id: 2, n: "Probe the model to learn its instructions and tools", at: "model", from: "aof", dep: [1], dur: 8, al: [["ai", "Defender for AI Services: (Preview) LLM Reconnaissance Attempt Detected", 0]], ok: "System prompt and tools mapped" },
        { id: 3, n: "Jailbreak the model", at: "model", from: "aof", dep: [2], dur: 6, cut: { dcspm: "“Content filtering should be used on model deployed in Microsoft Foundry” was fixed, so Prompt Shields blocked the jailbreak." }, al: [["ai", "Defender for AI Services: A Jailbreak attempt on an Azure AI model deployment was detected by Azure AI Content Safety Prompt Shields", 1]], ok: "The model ignores its rules" },
        { id: 4, n: "Hide instructions in a document the app reads", at: "data", from: "doc", dur: 10, al: [["ai", "Defender for AI Services: ASCII Smuggling prompt injection detected", 1]], ok: "Indirect prompt injection planted" },
        { id: 5, n: "Make the agent call its tools", at: "agent", from: "model", any: [3, 4], dur: 8, cut: { dcspm: "AI posture flagged indirect prompt injection risk: the agent’s tool actions now need a person’s approval (preview recommendation)." }, al: [["ai", "Defender for AI Services: Anomalous tool invocation", 1]], ok: "The agent ran a tool for the attacker", own: "agent" },
        { id: 6, n: "Pull keys and customer data out through answers", at: "keys", from: "agent", dep: [5], dur: 8, al: [["ai", "Defender for AI Services: Detected credential theft attempts on an Azure AI model deployment", 1]], ok: "Keys and customer data in the responses", own: "keys", goal: true }
      ],
      lesson: "AI posture shrinks the attack surface; Defender for AI Services shows each attempt with prompt evidence, if you turn it on."
    },
    storage: {
      n: "Malware in storage", ic: "p:storage", envs: "Azure", pace: 240,
      brief: "An insurer collects claim documents through an upload portal into Azure Storage. A function processes each file, and staff and customers download them. A SAS token with write access leaked in a support ticket.",
      goal: "Spread malware through the company’s own storage.",
      win: "malware reached staff and customers through your own storage.",
      zones: Z(["Internet", "globe"], ["Access", "key"], ["Storage", "database"], ["Consumers", "people"]),
      nodes: [["aof", "Attacker’s|AI agent", 72, 200, "ext", "f:bot"], ["sas", "Leaked|SAS token", 243, 200, null, "f:key"], ["blob", "Claims|container", 425, 200, null, "p:storage"], ["fn", "Processing|function", 617, 120, null, "f:flash"], ["users", "Staff and|customers", 617, 300, null, "f:people"]],
      edges: [["aof", "sas"], ["sas", "blob"], ["blob", "fn"], ["blob", "users"]],
      jobs: [
        { id: 1, n: "Use the leaked SAS token from a public IP address", at: "sas", from: "aof", dur: 6, al: [["storage", "Defender for Storage: Unusual SAS token was used to access an Azure storage account from a public IP address", 1]], ok: "Write access to the claims container" },
        { id: 2, n: "Upload a malicious file among the claims", at: "blob", from: "sas", dep: [1], dur: 4, cut: { storage: "On-upload malware scanning flagged the file, and automated remediation soft-deleted it." }, al: [["storage", "Defender for Storage: Malicious blob uploaded to storage account", 1]], ok: "Malware stored next to genuine files", own: "blob" },
        { id: 3, n: "Wait for the function to open it", at: "fn", from: "blob", dep: [2], dur: 15, ok: "The function processed the malicious file", own: "fn" },
        { id: 4, n: "Let staff and customers download it", at: "users", from: "blob", dep: [2], dur: 20, al: [["storage", "Defender for Storage: Malicious blob was downloaded from a storage account", 1]], ok: "Malware delivered", goal: true }
      ],
      lesson: "Malware scanning on upload is the control that stops this one; posture alone can’t judge a file."
    },
    db: {
      n: "Database attack", ic: "p:sql-database", envs: "Azure · AWS", pace: 240,
      brief: "An online travel agent stores bookings in Azure SQL Database, and loyalty data in PostgreSQL on AWS RDS. The web app builds one query from user input, and the RDS instance is reachable from the internet.",
      goal: "Exfiltrate booking and loyalty records.",
      win: "booking records were exfiltrated.",
      partial: [[4, "it also read loyalty data from RDS"]],
      zones: Z(["Internet", "globe"], ["App", "web_asset"], ["Databases", "database"], ["Out", "arrow_exit"]),
      nodes: [["aof", "Attacker’s|AI agent", 72, 200, "ext", "f:bot"], ["web", "Booking|web app", 243, 120, null, "f:web_asset"], ["sql", "Azure SQL|Database", 425, 120, null, "p:sql-database"], ["rds", "PostgreSQL|on AWS RDS", 425, 300, null, "p:sql-database"], ["out", "Attacker’s|storage", 617, 210, "ext", "f:globe"]],
      edges: [["aof", "web"], ["web", "sql"], ["aof", "rds"], ["sql", "out"], ["rds", "out"]],
      jobs: [
        { id: 1, n: "Find an injectable parameter in the web app", at: "web", from: "aof", dur: 10, al: [["databases", "Defender for Databases: A possible vulnerability to SQL Injection", 0]], ok: "An injectable query" },
        { id: 2, n: "Run SQL injection to read the bookings", at: "sql", from: "web", dep: [1], dur: 15, al: [["databases", "Defender for Databases: Potential SQL injection", 1]], ok: "Booking rows read", own: "sql" },
        { id: 3, n: "Brute-force the internet-facing RDS instance", at: "rds", from: "aof", dur: 30, cut: { dcspm: "Internet exposure analysis showed the publicly reachable database, and it was made private." }, al: [["databases", "Defender for Databases: Suspected successful brute force attack", 1]], ok: "Signed in to RDS", own: "rds" },
        { id: 4, n: "Read loyalty data from RDS", at: "rds", from: "aof", dep: [3], dur: 10, al: [["databases", "Defender for Databases: Logon from an unusual cloud provider", 1]], ok: "Loyalty records read" },
        { id: 5, n: "Extract the records in bulk", at: "out", from: "sql", dep: [2], dur: 20, al: [["databases", "Defender for Databases: An abnormally large number of rows were extracted from your SQL Server - Preview", 1]], ok: "Booking records exfiltrated", goal: true }
      ],
      lesson: "Detection without response doesn’t stop data loss: route these alerts to someone, or to automation, who can act in minutes."
    },
    onprem: {
      n: "On-premises server", ic: "f:building_multiple", envs: "On-premises · Azure Arc · Azure", pace: 240,
      brief: "A manufacturer connects its on-premises file server and SQL Server to Defender for Cloud through Azure Arc. A synced admin account has permanent Owner rights on cloud subscriptions.",
      goal: "Move from the data centre into the cloud.",
      win: "the attacker moved from an on-premises server into the cloud.",
      partial: [[5, "it got into the on-premises SQL Server"]],
      zones: Z(["Internet", "globe"], ["On-premises", "building_multiple"], ["Identity", "person_key"], ["Azure", "cloud"]),
      nodes: [["aof", "Attacker’s|AI agent", 72, 200, "ext", "f:bot"], ["srv", "File server|(Azure Arc)", 243, 120, null, "f:server"], ["sql", "SQL Server|(Azure Arc)", 243, 300, null, "p:sql-database"], ["admin", "Synced|admin account", 425, 200, null, "f:person_key"], ["subs", "Cloud|subscriptions", 617, 200, null, "p:resource-groups"]],
      edges: [["aof", "srv"], ["srv", "sql"], ["srv", "admin"], ["admin", "subs"]],
      jobs: [
        { id: 1, n: "Exploit a vulnerable service on the file server", at: "srv", from: "aof", dur: 15, al: [["servers", "Defender for Servers: Suspicious PowerShell Activity Detected", 1]], ok: "Code runs on the file server", own: "srv" },
        { id: 2, n: "Clear the event log", at: "srv", from: "aof", dep: [1], dur: 3, al: [["servers", "Defender for Servers: An event log was cleared", 1]], ok: "Local traces removed" },
        { id: 3, n: "Dump credentials from memory", at: "admin", from: "srv", dep: [1], dur: 8, cut: { servers: "Defender for Endpoint blocked the credential dump." }, al: [["servers", "Defender for Servers: Possible credential dumping detected", 1]], ok: "The synced admin account’s credentials" },
        { id: 4, n: "Install a service to stay on the server", at: "srv", from: "aof", dep: [1], dur: 5, al: [["servers", "Defender for Servers: Suspect service installation", 1]], ok: "Persistence on the server" },
        { id: 5, n: "Sign in to SQL Server with a valid user", at: "sql", from: "srv", dep: [1], dur: 15, al: [["databases", "Defender for Databases: Suspected brute force attack using a valid user", 1]], ok: "On-premises database access", own: "sql" },
        { id: 6, n: "Use the admin’s permanent cloud Owner rights", at: "subs", from: "admin", dep: [3], dur: 10, cut: { dcspm: "“Privileged roles should not have permanent access at the subscription and resource group level” was fixed: Owner is now just-in-time." }, al: [["arm", "Defender for Resource Manager: suspicious access and reconnaissance (detection category)", 1]], ok: "Owner access to cloud subscriptions", own: "subs", goal: true }
      ],
      lesson: "Without Azure Arc and Defender for Servers, none of the on-premises steps raise an alert. There’s no agentless scanning or just-in-time access on-premises."
    },
    admin: {
      n: "Stolen admin credentials", ic: "f:person_key", envs: "Azure · AWS", pace: 240,
      brief: "A cloud administrator’s password is phished. The account holds permanent Owner rights in Azure, and an old cross-cloud role still lets it into an AWS account.",
      goal: "Run code on the company’s virtual machines through the control plane.",
      win: "the attacker ran code on your virtual machines through the control plane.",
      partial: [[4, "it read secrets from Key Vault"], [6, "it got into the AWS account, where only posture management applies"]],
      zones: Z(["Internet", "globe"], ["Identity", "person_key"], ["Control plane", "cloud"], ["Resources", "cube"]),
      nodes: [["aof", "Attacker’s|AI agent", 72, 200, "ext", "f:bot"], ["acct", "Cloud admin|account", 243, 200, null, "f:person_key"], ["arm", "Azure Resource|Manager", 425, 140, null, "p:resource-groups"], ["aws", "AWS account|(cross-cloud)", 425, 320, null, "f:cloud"], ["kv", "Key Vault", 617, 110, null, "p:key-vault"], ["vms", "Virtual|machines", 617, 250, null, "p:vm"]],
      edges: [["aof", "acct"], ["acct", "arm"], ["acct", "aws"], ["arm", "kv"], ["arm", "vms"]],
      jobs: [
        { id: 1, n: "Sign in with the phished password", at: "acct", from: "aof", dur: 10, ok: "An admin session", own: "acct" },
        { id: 2, n: "Map subscriptions, roles and resources", at: "arm", from: "acct", dep: [1], dur: 8, al: [["arm", "Defender for Resource Manager: suspicious access and reconnaissance (detection category)", 1]], ok: "Every subscription and role mapped" },
        { id: 3, n: "Use the account’s permanent Owner role", at: "arm", from: "acct", dep: [2], dur: 5, cut: { dcspm: "“Privileged roles should not have permanent access at the subscription and resource group level” was fixed: Owner is now just-in-time." }, ok: "Owner rights in Azure" },
        { id: 4, n: "Change the vault’s policy and list its secrets", at: "kv", from: "arm", dep: [3], dur: 6, al: [["keyvault", "Defender for Key Vault: Suspicious policy change and secret query in a key vault", 1]], ok: "Vault secrets listed", own: "kv" },
        { id: 5, n: "Run a script on VMs through management operations", at: "vms", from: "arm", dep: [3], dur: 8, al: [["arm", "Defender for Resource Manager: code execution through management operations (detection category)", 1]], ok: "Code runs on the VMs", own: "vms", goal: true },
        { id: 6, n: "Try the old role in the AWS account", at: "aws", from: "acct", dep: [1], dur: 10, cut: { dcspm: "CIEM had revoked the inactive identity’s permissions in the AWS account." }, ok: "Access to the AWS account" }
      ],
      lesson: "Standing privilege is the multiplier: CIEM and identity recommendations remove it; Defender for Resource Manager and Key Vault show its misuse in Azure."
    },
    /* Attack paths and a choke point: three entry points converge on one shared managed identity on the way to a critical asset.
       Shape from Learn's attack path concept (external entry point, attached identity with permissions, critical target); choke
       points and blast radius from Exposure Management's attack paths page; the fix is the Azure CIEM recommendation. */
    choke: {
      n: "Attack paths and choke points", ic: "f:branch_fork", envs: "Azure", pace: 240,
      brief: "An online retailer exposes three workloads to the internet: a forgotten test VM, a web app on AKS and an order function. All three share one managed identity, which can read the secrets in a key vault although none of them needs to. The vault holds the customer database’s connection string.",
      goal: "Copy the customer records out of the database.",
      win: "customer records have left the database.",
      partial: [[2, "it took over the forgotten test VM"], [3, "it ran code in a web app container"], [4, "it ran code in the order function"]],
      zones: Z(["Internet", "globe"], ["Entry points", "door_arrow_left"], ["Identity", "person_key"], ["Critical assets", "target"]),
      nodes: [["aof", "Attacker’s|AI agent", 72, 200, "ext", "f:bot"], ["tvm", "Forgotten|test VM", 243, 95, null, "p:vm"], ["pod", "Web app pod|(AKS)", 243, 200, null, "f:cube"], ["fn", "Order|function", 243, 305, null, "f:flash"], ["mi", "Shared managed|identity", 425, 200, "choke", "p:managed-identities"], ["kv", "Key Vault", 617, 120, null, "p:key-vault"], ["db", "Customer|database", 617, 290, null, "p:sql-database"]],
      edges: [["aof", "tvm"], ["aof", "pod"], ["aof", "fn"], ["tvm", "mi"], ["pod", "mi"], ["fn", "mi"], ["mi", "kv"], ["kv", "db"]],
      jobs: [
        { id: 1, n: "Scan the internet for exposed services", at: "aof", from: "aof", dur: 6, ok: "Three internet-facing workloads" },
        { id: 2, n: "Exploit a critical vulnerability on the forgotten test VM", at: "tvm", from: "aof", dep: [1], dur: 14, cut: { fcspm: "The free recommendation “Internet-facing virtual machines should be protected with network security groups” was fixed: the test VM is no longer reachable from the internet." }, ok: "Code runs on the test VM", own: "tvm" },
        { id: 3, n: "Exploit a remote code execution vulnerability in the web app container", at: "pod", from: "aof", dep: [1], dur: 16, cut: { containers: "Gated deployment denied the image because of its critical vulnerabilities." }, al: [["containers", "Defender for Containers: web shell activity in a container (runtime detection category)", 1]], ok: "A shell in the web app container", own: "pod" },
        { id: 4, n: "Exploit a vulnerable package in the order function", at: "fn", from: "aof", dep: [1], dur: 12, cut: { devops: "Dependency scanning (Microsoft Security DevOps with Trivy) flagged the package before merge." }, ok: "Code runs in the order function", own: "fn" },
        { id: 5, n: "Take the shared identity’s token from the VM", at: "mi", from: "tvm", dep: [2], dur: 3, ok: "A token for the shared identity", own: "mi" },
        { id: 6, n: "Take the shared identity’s token from the container", at: "mi", from: "pod", dep: [3], dur: 3, ok: "A token for the shared identity", own: "mi" },
        { id: 7, n: "Take the shared identity’s token from the function", at: "mi", from: "fn", dep: [4], dur: 3, ok: "A token for the shared identity", own: "mi" },
        { id: 8, n: "List the vault’s secrets and read the connection string", at: "kv", from: "mi", any: [5, 6, 7], dur: 6, cut: { dcspm: "Attack path analysis showed every path meeting at the shared identity, a choke point. “Azure overprovisioned identities should have only the necessary permissions” was fixed and its unused vault access removed, which closed all three paths at once." }, al: [["keyvault", "Defender for Key Vault: Suspicious secret listing and query in a key vault", 1]], ok: "The customer database’s connection string", own: "kv" },
        { id: 9, n: "Sign in to the customer database", at: "db", from: "kv", dep: [8], dur: 8, al: [["databases", "Defender for Databases: Logon from an unusual cloud provider", 1]], ok: "Access to the customer database", own: "db" },
        { id: 10, n: "Extract the customer records in bulk", at: "db", from: "kv", dep: [9], dur: 20, al: [["databases", "Defender for Databases: An abnormally large number of rows were extracted from your SQL Server - Preview", 1]], ok: "Customer records exfiltrated", goal: true }
      ],
      lesson: "Three paths, one choke point. Fixing findings one at a time leaves the other paths open; securing the node where they meet closes them all. Try Defender CSPM on its own. In the Defender portal, Exposure Management lists choke points and shows each one’s blast radius.",
      s: ["learnAttackPath", "learnManageAttackPath", "emAttackPaths", "learnIdRec", "learnNetRecs"]
    }
  };

  const NS = "http://www.w3.org/2000/svg";
  const T = s => (window.SITE_T ? window.SITE_T(s) : s);
  const TF = (k, ...a) => (window.SITE_TF ? window.SITE_TF(k, ...a) : k.replace(/^~/, "").replace(/\{(\d)\}/g, (_, n) => a[n]));
  const mk = (tag, attrs, text) => { const e = document.createElement(tag); if (attrs) for (const k in attrs) e.setAttribute(k, (k === "title" || k === "aria-label") ? T(String(attrs[k])) : attrs[k]); if (text != null) e.textContent = T(String(text)); return e; };
  const sv = (tag, attrs) => { const e = document.createElementNS(NS, tag); if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  const fmt = m => "T+" + String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  const PROD = slug => "assets/img/products/" + slug + ".svg";
  const C_PROD = spec => !!spec && spec.indexOf("p:") === 0;
  function chipIcon(spec) {
    if (spec && spec.indexOf("p:") === 0) return mk("img", { class: "pi", src: PROD(spec.slice(2)), alt: "", width: "16", height: "16" });
    if (spec && window.FI) return window.FI.icon(spec.replace(/^f:/, ""));
    return mk("span", { class: "dot", "aria-hidden": "true" });
  }
  function fic(name, x, y, size, cls) {
    const n = sv("svg", { x: x, y: y, width: size, height: size, viewBox: "0 0 24 24", class: cls || "", "aria-hidden": "true" });
    n.appendChild(sv("use", { href: "#fi-" + name }));
    return n;
  }

  let R = null, S = null;
  const cfg = { scn: "vm", on: new Set(PRESETS[1][2]), speed: 1, timer: null };

  function init(root) {
    R = {};
    ["scn", "door", "brief", "goal", "presets", "defs", "run", "step", "reset", "speed", "clock", "map", "workers", "queue", "log", "tree", "stats", "result", "compare", "lesson"].forEach(k => { R[k] = root.querySelector("[data-sim=" + k + "]"); });
    R.map.setAttribute("aria-label", T(R.map.getAttribute("aria-label") || ""));
    R.map.setAttribute("translate", "no");
    Object.keys(SCN).forEach(k => {
      const sc = SCN[k];
      const b = mk("button", { type: "button", class: "scn-card", "data-k": k, "aria-pressed": "false" });
      const ic = mk("span", { class: "scn-ic" + (C_PROD(sc.ic) ? "" : " f"), "aria-hidden": "true" }); ic.appendChild(chipIcon(sc.ic));
      const tx = mk("span", { class: "scn-tx" });
      tx.appendChild(mk("b", null, sc.n));
      const env = mk("small", { translate: "no" }); env.textContent = sc.envs; tx.appendChild(env);
      b.append(ic, tx);
      b.addEventListener("click", () => select(k));
      R.scn.appendChild(b);
      if (sc.s && window.SITE_CORE) window.SITE_CORE.cites(sc.s); // lists the scenario's sources on the Sources tab
    });
    PRESETS.forEach(([k, label, ids]) => {
      const b = mk("button", { type: "button", class: "btn sm", "data-p": k }, label);
      b.addEventListener("click", () => { cfg.on = new Set(ids); syncDefs(); reset(); });
      R.presets.appendChild(b);
    });
    DEF.forEach(d => {
      const b = mk("button", { type: "button", class: "chip toggle", "data-d": d.id, "aria-pressed": "false", title: d.d });
      b.appendChild(chipIcon(d.ic));
      const lab = mk("span", { translate: "no" }); lab.textContent = d.n; b.appendChild(lab);
      b.addEventListener("click", () => { cfg.on.has(d.id) ? cfg.on.delete(d.id) : cfg.on.add(d.id); syncDefs(); reset(); });
      R.defs.appendChild(b);
    });
    [1, 2, 4, 8].forEach(x => {
      const b = mk("button", { type: "button", "data-x": x, "aria-pressed": x === 1 ? "true" : "false" }, x + "×");
      b.addEventListener("click", () => { cfg.speed = x; R.speed.querySelectorAll("button").forEach(e => e.setAttribute("aria-pressed", e === b ? "true" : "false")); if (cfg.timer) { stop(); play(); } });
      R.speed.appendChild(b);
    });
    R.run.addEventListener("click", () => (cfg.timer ? stop() : play()));
    R.step.addEventListener("click", () => { stop(); if (S.done) reset(); for (let i = 0; i < 10 && !S.done; i++) tick(true); render(); });
    R.reset.addEventListener("click", reset);
    syncDefs();
    select(cfg.scn);
  }

  function select(k) {
    if (!SCN[k]) return;
    cfg.scn = k;
    R.scn.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.k === k ? "true" : "false"));
    const sc = SCN[k];
    R.door.textContent = sc.envs;
    R.brief.textContent = T(sc.brief);
    R.goal.textContent = T(sc.goal);
    if (R.lesson) {
      R.lesson.textContent = T(sc.lesson || "");
      if (sc.s && window.SITE_CORE) R.lesson.append(" ", window.SITE_CORE.cites(sc.s));
    }
    reset();
  }

  function syncDefs() {
    R.defs.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", cfg.on.has(b.dataset.d) ? "true" : "false"));
    const key = [...cfg.on].sort().join(",");
    R.presets.querySelectorAll("button").forEach(b => {
      const ids = PRESETS.find(p => p[0] === b.dataset.p)[2];
      b.classList.toggle("on", [...ids].sort().join(",") === key);
    });
  }

  const fresh = k => ({
    t: 0, seq: 0, queue: [], workers: [null, null, null], log: [], alerts: 0, hi: 0, first: null, done: false,
    jobs: SCN[k].jobs.map(j => Object.assign({}, j, { st: "wait" })), owned: new Set(), edges: {}, goalAt: null
  });

  function reset() {
    stop();
    S = fresh(cfg.scn);
    R.log.textContent = ""; R.result.hidden = true; R.result.textContent = "";
    drawMap();
    plan(); assign();
    render();
    renderCompare();
  }

  const job = id => S.jobs.find(j => j.id === id);
  const okd = id => { const j = job(id); return !!j && j.st === "ok"; };

  function ready(j) {
    if (j.dep && !j.dep.every(okd)) return false;
    if (j.any && !j.any.some(okd)) return false;
    return true;
  }

  function plan() {
    S.jobs.forEach(j => {
      if (j.st === "wait" && ready(j)) {
        j.st = "queued"; j.no = ++S.seq;
        const pre = (j.dep || []).concat(j.any || []).map(job).filter(p => p && p.st === "ok");
        j.par = !pre.length ? 0 : pre.reduce((a, b) => (b.fin > a.fin ? b : a)).id;
        S.queue.push(j);
      }
    });
  }

  function assign() {
    for (let w = 0; w < 3; w++) {
      if (!S.workers[w] && S.queue.length) {
        const j = S.queue.shift();
        j.st = "run"; j.start = S.t; j.end = S.t + j.dur; j.w = w;
        S.workers[w] = j;
        log("atk", TF("~#{0} {1}", j.no, T(j.n)));
      }
    }
  }

  function tick(silent) {
    if (S.done) return;
    S.t++;
    for (let w = 0; w < 3; w++) {
      const j = S.workers[w];
      if (j && S.t >= j.end) { S.workers[w] = null; finish(j); }
    }
    plan(); assign();
    if (!S.workers.some(Boolean) && !S.queue.length) end();
    if (!silent) render();
  }

  function finish(j) {
    j.fin = S.t;
    const by = j.cut ? Object.keys(j.cut).find(k => cfg.on.has(k)) : null;
    if (by) { j.st = "blocked"; j.by = by; edge(j, "cut"); log("def", TF("~#{0} blocked. {1}", j.no, T(j.cut[by]))); return; }
    (j.al || []).forEach(([d, text, hi]) => { if (d === null || cfg.on.has(d)) raise(text, hi); });
    j.st = "ok"; edge(j, "hot");
    if (j.own) S.owned.add(j.own);
    if (j.goal === true) S.goalAt = S.t;
    log("fact", TF("~#{0} worked: {1}", j.no, T(j.ok)));
  }

  function edge(j, st) {
    const k = (j.from || j.at) + ">" + j.at;
    const rank = { hot: 4, cut: 2, dead: 1 };
    if (!S.edges[k] || rank[st] >= rank[S.edges[k]]) S.edges[k] = st;
  }

  function raise(text, hi) {
    S.alerts++; if (hi) S.hi++;
    if (S.first == null) S.first = S.t;
    log("alert", TF("~Alert: {0}", T(text)));
  }

  function end() {
    S.done = true;
    if (S.headless) return;
    stop();
    const sc = SCN[cfg.scn], g = S.jobs.find(j => j.goal === true), reached = !!(g && g.st === "ok");
    const out = [];
    if (reached) out.push(TF("~Objective reached at {0}: {1}", fmt(S.goalAt), T(sc.win)));
    else out.push(TF("~The attacker ran out of paths at {0}. Objective not reached.", fmt(S.t)));
    const parts = (sc.partial || []).filter(([id]) => okd(id)).map(p => T(p[1]));
    if (parts.length) out.push(TF("~Still, {0}.", parts.reduce((a, b) => TF("~{0}, and {1}", a, b))));
    out.push(S.alerts ? TF(S.alerts === 1 ? "~One alert, at {1}." : "~{0} alerts; the first at {1}.", S.alerts, fmt(S.first)) : T("No Defender for Cloud alert fired."));
    R.result.textContent = out.reduce((a, b) => TF("~{0} {1}", a, b));
    R.result.className = "result " + (reached ? "bad" : "good");
    R.result.hidden = false;
    log("def", TF("~Run finished at {0}", fmt(S.t)));
  }

  function play() {
    if (!S || S.done) reset();
    const ms = Math.max(16, SCN[cfg.scn].pace / cfg.speed);
    cfg.timer = setInterval(() => tick(false), ms);
    R.run.textContent = T("❚❚ Pause"); R.run.setAttribute("aria-pressed", "true");
  }

  function stop() {
    if (cfg.timer) clearInterval(cfg.timer);
    cfg.timer = null;
    if (R) { R.run.textContent = T("▶ Run"); R.run.setAttribute("aria-pressed", "false"); }
  }

  function log(kind, text) { S.log.push([S.t, kind, text]); }

  /* Runs a scenario to the end without drawing, for the comparison table. */
  function simulate(k, ids) {
    const keep = { S, scn: cfg.scn, on: cfg.on };
    cfg.scn = k; cfg.on = new Set(ids);
    S = fresh(k); S.headless = true;
    plan(); assign();
    let guard = 0;
    while (!S.done && guard++ < 20000) tick(true);
    const g = S.jobs.find(j => j.goal === true);
    const res = { reached: !!(g && g.st === "ok"), blocked: S.jobs.filter(j => j.st === "blocked").length, alerts: S.alerts, first: S.first };
    S = keep.S; cfg.scn = keep.scn; cfg.on = keep.on;
    return res;
  }

  function renderCompare() {
    if (!R.compare) return;
    const key = [...cfg.on].sort().join(",");
    const rows = PRESETS.map(([k, l, ids]) => [T(l), ids, [...ids].sort().join(",") === key]);
    if (!rows.some(r => r[2])) rows.push([T("Your selection"), [...cfg.on], true]);
    R.compare.textContent = "";
    R.compare.appendChild(mk("h4", null, "Compare: the same attack with each starting point"));
    const tb = mk("div", { class: "sim-cmp-t", role: "table" });
    const head = mk("div", { class: "sim-cmp-r sim-cmp-h", role: "row" });
    ["Components", "Objective", "Steps blocked", "Alerts", "First alert"].forEach(h => head.appendChild(mk("span", { role: "columnheader" }, h)));
    tb.appendChild(head);
    rows.forEach(([label, ids, cur]) => {
      const r = simulate(cfg.scn, ids);
      const row = mk("div", { class: "sim-cmp-r" + (cur ? " cur" : ""), role: "row" });
      const name = mk("span", { role: "rowheader" }); name.textContent = label; if (cur) name.appendChild(mk("small", null, "current"));
      row.appendChild(name);
      row.appendChild(mk("span", { role: "cell", class: r.reached ? "lost" : "held" }, r.reached ? "Reached" : "Stopped"));
      row.appendChild(mk("span", { role: "cell" }, String(r.blocked)));
      row.appendChild(mk("span", { role: "cell" }, String(r.alerts)));
      const f = mk("span", { role: "cell" }); f.textContent = r.first == null ? "—" : fmt(r.first); row.appendChild(f);
      tb.appendChild(row);
    });
    R.compare.appendChild(tb);
  }

  /* ---------- drawing ---------- */
  // Size a lane heading's pill to its (translated) text: measured when the map is visible, estimated while the tab is hidden;
  // text that still can't fit loses its letter spacing, then is squeezed.
  function fitZone(g) {
    const t = g.querySelector(".zl2"), r = g.querySelector("rect"), room = +g.getAttribute("data-room"), cx = +g.getAttribute("data-cx");
    const s = t.textContent, fit = room - 40;
    t.removeAttribute("textLength"); t.removeAttribute("lengthAdjust"); t.style.letterSpacing = "";
    const wide = (s.match(/[\u1100-\u11ff\u2e80-\u9fff\uac00-\ud7af\uf900-\ufaff\uff00-\uffef]/g) || []).length;
    const marks = (s.match(/[\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]/g) || []).length;
    let len = t.getComputedTextLength() || (s.length - wide - marks) * 7.4 + wide * 10.8;
    if (len > fit) { t.style.letterSpacing = "0"; len = t.getComputedTextLength() || len * .9; }
    if (len > fit) { t.setAttribute("textLength", String(fit)); t.setAttribute("lengthAdjust", "spacingAndGlyphs"); len = fit; }
    const w = Math.min(room, len + 40);
    r.setAttribute("width", w.toFixed(1));
    g.setAttribute("transform", "translate(" + (cx - w / 2).toFixed(1) + ",14)");
  }
  function drawMap() {
    const sc = SCN[cfg.scn], svg = R.map;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    const defs = sv("defs");
    ["n", "hot", "cut", "dead"].forEach(k => {
      const mkr = sv("marker", { id: "sa-" + k, viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "9", markerHeight: "9", markerUnits: "userSpaceOnUse", orient: "auto-start-reverse" });
      mkr.appendChild(sv("path", { d: "M0,0 L10,5 L0,10 z", class: "arw " + k }));
      defs.appendChild(mkr);
    });
    const pat = sv("pattern", { id: "sdots", width: "16", height: "16", patternUnits: "userSpaceOnUse" });
    pat.appendChild(sv("circle", { cx: "2", cy: "2", r: "1.1", class: "dotp" }));
    defs.appendChild(pat);
    svg.appendChild(defs);
    sc.zones.forEach(([label, x0, x1, zic], i) => {
      svg.appendChild(sv("rect", { x: x0 + 4, y: 6, width: x1 - x0 - 8, height: 388, rx: 16, class: "zone z" + i }));
      svg.appendChild(sv("rect", { x: x0 + 4, y: 6, width: x1 - x0 - 8, height: 388, rx: 16, class: "zpat", fill: "url(#sdots)" }));
      const g = sv("g", { class: "zh z" + i, "data-cx": (x0 + x1) / 2, "data-room": x1 - x0 - 20 });
      g.appendChild(sv("rect", { x: 0, y: 0, width: x1 - x0 - 20, height: 22, rx: 11 }));
      if (zic) g.appendChild(fic(zic, 8, 4, 14, "zic"));
      const t = sv("text", { x: 27, y: 15, class: "zl2" }); t.textContent = T(label); g.appendChild(t);
      svg.appendChild(g);
      fitZone(g);
    });
    const pos = {};
    sc.nodes.forEach(([id, , x, y]) => { pos[id] = [x, y]; });
    const trim = (ux, uy) => Math.min(68 / Math.max(Math.abs(ux), 1e-6), 30 / Math.max(Math.abs(uy), 1e-6));
    sc.edges.forEach(([a, b]) => {
      if (!pos[a] || !pos[b]) return;
      const [x1, y1] = pos[a], [x2, y2] = pos[b];
      const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
      const ts = trim(ux, uy), te = trim(ux, uy) + 3;
      const sx = x1 + ux * ts, sy = y1 + uy * ts, ex = x2 - ux * te, ey = y2 - uy * te;
      const bend = Math.min(26, (len - ts - te) * .14), cx = (sx + ex) / 2 - uy * bend, cy = (sy + ey) / 2 + ux * bend;
      svg.appendChild(sv("path", { d: "M" + sx.toFixed(1) + "," + sy.toFixed(1) + " Q" + cx.toFixed(1) + "," + cy.toFixed(1) + " " + ex.toFixed(1) + "," + ey.toFixed(1), class: "edge", "data-e": a + ">" + b, "marker-end": "url(#sa-n)" }));
    });
    sc.nodes.forEach(([id, label, x, y, kind, icon]) => {
      const g = sv("g", { class: "node" + (kind ? " " + kind : ""), "data-n": id, transform: "translate(" + x + "," + y + ")" });
      g.appendChild(sv("rect", { class: "halo", x: -68, y: -30, width: 136, height: 60, rx: 17 }));
      g.appendChild(sv("rect", { class: "card", x: -64, y: -26, width: 128, height: 52, rx: 14 }));
      g.appendChild(sv("rect", { class: "itile", x: -57, y: -17, width: 34, height: 34, rx: 10 }));
      if (icon && icon.indexOf("p:") === 0) g.appendChild(sv("image", { href: PROD(icon.slice(2)), x: -52, y: -12, width: 24, height: 24, "aria-hidden": "true" }));
      else if (icon) g.appendChild(fic(icon.replace(/^f:/, ""), -50, -10, 20, "fic"));
      const lines = T(label).split("|");
      lines.forEach((ln, i) => {
        const t = sv("text", { x: -17, y: (i - (lines.length - 1) / 2) * 13.5 + 4, class: "nl", translate: "no" });
        t.textContent = ln; g.appendChild(t);
      });
      const b = sv("g", { class: "bdg", transform: "translate(58,-24)" });
      b.appendChild(sv("circle", { r: 10.5 }));
      b.appendChild(fic("shield_checkmark", -7, -7, 14, "bic"));
      g.appendChild(b);
      if (kind === "choke") {
        const tg = sv("g", { class: "ctag", transform: "translate(0,-43)" });
        tg.appendChild(sv("rect", { x: -40, y: -10, width: 80, height: 20, rx: 10 }));
        const tt = sv("text", { x: 0, y: 4, class: "ctl" }); tt.textContent = T("Choke point"); tg.appendChild(tt);
        g.appendChild(tg);
      }
      svg.appendChild(g);
    });
    svg.querySelectorAll(".ctag").forEach(fitTag);
  }
  // The node tag (e.g. "Choke point") is centred above its card and sized to the translated text, like the lane headings.
  function fitTag(g) {
    const t = g.querySelector("text"), r = g.querySelector("rect"), s = t.textContent;
    t.removeAttribute("textLength"); t.removeAttribute("lengthAdjust");
    const wide = (s.match(/[\u1100-\u11ff\u2e80-\u9fff\uac00-\ud7af\uf900-\ufaff\uff00-\uffef]/g) || []).length;
    const marks = (s.match(/[\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]/g) || []).length;
    let len = t.getComputedTextLength() || (s.length - wide - marks) * 7.2 + wide * 10.5;
    if (len > 120) { t.setAttribute("textLength", "120"); t.setAttribute("lengthAdjust", "spacingAndGlyphs"); len = 120; }
    r.setAttribute("x", (-len / 2 - 11).toFixed(1)); r.setAttribute("width", (len + 22).toFixed(1));
  }

  function render() {
    R.clock.textContent = fmt(S.t);
    const running = new Set(S.workers.filter(Boolean).map(j => j.at));
    const blockedAt = new Set(S.jobs.filter(j => j.st === "blocked").map(j => j.at));
    R.map.querySelectorAll(".node").forEach(g => {
      const id = g.dataset.n;
      g.classList.toggle("probe", running.has(id));
      g.classList.toggle("own", S.owned.has(id));
      g.classList.toggle("shield", blockedAt.has(id) && !S.owned.has(id));
    });
    R.map.querySelectorAll(".edge").forEach(p => {
      const st = S.edges[p.dataset.e];
      p.classList.toggle("hot", st === "hot");
      p.classList.toggle("cut", st === "cut");
      p.classList.toggle("dead", st === "dead");
      const live = S.workers.some(j => j && (j.from || j.at) + ">" + j.at === p.dataset.e);
      p.classList.toggle("live", live);
      p.setAttribute("marker-end", "url(#sa-" + (live ? "hot" : st || "n") + ")");
    });
    R.workers.textContent = "";
    S.workers.forEach((j, w) => {
      const row = mk("div", { class: "worker" + (j ? " busy" : "") });
      row.appendChild(mk("span", { class: "wid" }, "A" + (w + 1)));
      const body = mk("div", { class: "wbody" });
      body.appendChild(mk("span", { class: "wjob" }, j ? TF("~#{0} {1}", j.no, T(j.n)) : "idle"));
      const bar = mk("div", { class: "wbar" }); const fill = mk("span");
      if (j) fill.style.width = Math.min(100, Math.round((S.t - j.start) / j.dur * 100)) + "%";
      bar.appendChild(fill); body.appendChild(bar); row.appendChild(body);
      R.workers.appendChild(row);
    });
    R.queue.textContent = "";
    if (!S.queue.length) R.queue.appendChild(mk("li", { class: "muted" }, S.done ? "Finished" : "Waiting for new facts…"));
    S.queue.slice(0, 6).forEach(j => R.queue.appendChild(mk("li", null, TF("~#{0} {1}", j.no, T(j.n)))));
    const shown = R.log.children.length;
    for (let i = shown; i < S.log.length; i++) {
      const [t, kind, text] = S.log[i];
      const li = mk("li", { class: "lg " + kind });
      li.appendChild(mk("time", null, fmt(t)));
      li.appendChild(document.createTextNode(" " + text));
      R.log.appendChild(li);
    }
    if (R.log.children.length > shown) R.log.scrollTop = R.log.scrollHeight;
    const c = st => S.jobs.filter(j => j.st === st).length;
    const ran = S.jobs.filter(j => ["ok", "blocked"].includes(j.st)).length;
    R.stats.textContent = "";
    [["Steps run", ran], ["Worked", c("ok")], ["Blocked", c("blocked")], ["Alerts", S.alerts], ["High-confidence", S.hi]].forEach(([k, v]) => {
      const d = mk("div", { class: "stat" }); d.appendChild(mk("b", null, String(v))); d.appendChild(mk("span", null, k)); R.stats.appendChild(d);
    });
    renderTree();
  }

  function renderTree() {
    const shown = S.jobs.filter(j => j.st !== "wait").sort((a, b) => a.no - b.no);
    const kids = {};
    shown.forEach(j => { const p = j.par || 0; (kids[p] = kids[p] || []).push(j); });
    const build = pid => {
      const ul = mk("ul");
      (kids[pid] || []).forEach(j => {
        const li = mk("li", { class: "tj " + j.st });
        const lab = { ok: "worked", blocked: "blocked", run: "running", queued: "queued" }[j.st];
        li.appendChild(mk("span", { class: "tjn" }, TF("~#{0} {1}", j.no, T(j.n))));
        li.appendChild(mk("span", { class: "tag" }, lab));
        if (kids[j.id]) li.appendChild(build(j.id));
        ul.appendChild(li);
      });
      return ul;
    };
    R.tree.textContent = "";
    R.tree.appendChild(mk("div", { class: "troot" }, TF("~Goal: {0}", T(SCN[cfg.scn].goal))));
    R.tree.appendChild(build(0));
  }

  /* Mount on the Simulation tab; QA and the translation recorder play every scenario with every preset. */
  if (window.SITE_CORE) window.SITE_CORE.render(function renderSim() {
    const root = document.getElementById("sim"); if (!root) return;
    init(root);
    const H = window.SITE_CORE.hooks;
    const pl = H.leave.simulate; H.leave.simulate = () => { if (pl) pl(); stop(); };
    const pe = H.enter.simulate; H.enter.simulate = () => { if (pe) pe(); requestAnimationFrame(() => { R.map.querySelectorAll(".zh").forEach(fitZone); R.map.querySelectorAll(".ctag").forEach(fitTag); }); };
    window.SITE_QA = window.SITE_QA || {};
    const prev = window.SITE_QA.simulate;
    window.SITE_QA.simulate = async () => {
      if (prev) await prev();
      for (const k of Object.keys(SCN)) {
        select(k);
        for (const [, , ids] of PRESETS) {
          cfg.on = new Set(ids); syncDefs(); reset();
          let guard = 0; while (!S.done && guard++ < 20000) tick(true);
          render(); await new Promise(r => setTimeout(r, 15));
        }
      }
      R.run.click(); await new Promise(r => setTimeout(r, 60)); stop();
      cfg.on = new Set(PRESETS[1][2]); syncDefs(); select("vm");
    };
  });

  return { init, select, stop, DEF, SCN, PRESETS, simulate };
})();
