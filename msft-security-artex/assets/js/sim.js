/* ARTEX, decoded: attack simulation.
   A simplified, illustrative model of the ARTEX loop: a planner releases numbered jobs when the facts they need exist,
   three workers run them, and every finished job wakes the planner. Generic job types, fictional organisations,
   illustrative timings. Not a reproduction of any real intrusion. */
window.ARTEX_SIM = (function () {
  "use strict";

  /* Defences are named by the Microsoft product that delivers them; d says what each one covers in this model. */
  const DEF = [
    { id: "easm", ic: "p:defender-easm", n: "Defender EASM", d: "Microsoft Defender External Attack Surface Management finds forgotten internet-facing apps; with Exposure Management and Defender Vulnerability Management you fix the riskiest first.", lay: "exposure" },
    { id: "waf", ic: "p:waf", n: "Azure WAF", d: "Azure Web Application Firewall in prevention mode, with per-client rate limiting on every internet-facing app.", lay: "web" },
    { id: "servers", ic: "f:server", n: "Defender for Servers", d: "Defender for Servers puts Microsoft Defender for Endpoint on Windows and Linux servers, kept in block mode and protected from tampering.", lay: "servers" },
    { id: "egress", ic: "p:firewall", n: "Azure Firewall", d: "Deny-by-default outbound traffic, with Azure Firewall threat intelligence filtering.", lay: "egress" },
    { id: "identity", ic: "p:id-protection", n: "Entra ID Protection", d: "Microsoft Entra ID Protection risk policies, with Conditional Access MFA, smart lockout and Password Protection.", lay: "identity" },
    { id: "apps", ic: "p:workload-id", n: "Entra Workload ID", d: "Microsoft Entra Workload ID: Conditional Access and risk detection for workload identities, and app management policies. With least-privilege consent and app governance in Defender for Cloud Apps.", lay: "apps" },
    { id: "secrets", ic: "f:lock_closed", n: "GitHub Secret Protection", d: "Secret scanning with push protection, plus managed identities, so no secrets sit in code or on disk.", lay: "secrets" },
    { id: "cloud", ic: "p:defender-for-cloud", n: "Defender for Cloud (CSPM)", d: "Defender CSPM flags over-privileged identities and risky settings so you can fix them: Azure RBAC with least-privilege managed identities, Shared Key and local authentication off, Microsoft Entra ID only for data and AI services.", lay: "cloud" },
    { id: "dfc", ic: "p:defender-for-cloud", n: "Defender for Cloud (CWP)", d: "Cloud workload protection plans: Defender for Key Vault, Storage, Resource Manager, databases and AI services.", lay: "cloud" },
    { id: "xdr", ic: "p:sentinel", n: "Defender XDR + Sentinel", d: "Microsoft Defender XDR and Microsoft Sentinel correlate identity, endpoint, cloud and app signals.", lay: "detect" },
    { id: "deceive", ic: "f:gift", n: "Defender XDR (deception)", d: "The deception capability in Defender XDR and honeytoken accounts in Defender for Identity, plus canary keys you plant yourself. Any touch is a high-confidence alert.", lay: "deceive" },
    { id: "contain", ic: "f:flash", n: "Defender XDR (attack disruption)", d: "Automatic attack disruption contains compromised hosts, users and apps. In this model it acts once two high-confidence alerts correlate.", lay: "contain" }
  ];
  const PRESETS = [
    ["none", "No defences", []],
    ["typical", "Typical", ["identity", "servers", "waf", "xdr"]],
    ["hardened", "Hardened", DEF.map(d => d.id)]
  ];

  /* Node: [id, label (| = line break), x, y, kind]. Job fields: n label, at target node, from source node, dep all-of, any any-of,
     dur minutes, cut {defence: message}, al [[defence|null, alert, highConfidence]], ok fact, dead dead-end message,
     own node taken, goal objective, need defence that must be on for the job to exist, decoy, reentry, needOk, ext. */
  const SCN = {
    web: {
      n: "Web front door", door: 1, pace: 200,
      brief: "A mid-sized online lender. Its main website sits behind a WAF; a forgotten partner portal doesn’t. Shaped by tradecraft Microsoft describes for Storm-3358: anonymous file upload, SSRF and remote access trojans.",
      goal: "Copy the customer database and get it out.",
      win: "customer data has left the building.",
      partial: [[9, "it read Key Vault secrets through the SSRF path"]],
      zones: [["Internet", 0, 150, "globe"], ["Edge", 150, 335, "web_asset"], ["App", 335, 515, "server"], ["Data and cloud", 515, 720, "database"]],
      nodes: [["aof", "Attacker’s|ARTEX server", 72, 210, "ext", "f:bot"], ["out", "Webhook /|RAT server", 72, 345, "ext", "f:globe"], ["portal", "Partner portal|(forgotten)", 243, 140, null, "f:web_asset"], ["site", "Main website|(behind a WAF)", 243, 300, null, "p:waf"], ["web", "Portal web|server (VM)", 425, 140, null, "p:vm"], ["imds", "Cloud metadata|service", 425, 300, null, "f:cloud"], ["db", "Customer|SQL database", 617, 90, null, "p:sql-database"], ["kv", "Key Vault", 617, 215, null, "p:key-vault"], ["decoy", "Decoy|admin share", 617, 340, "decoy", "f:folder"]],
      edges: [["aof", "portal"], ["aof", "site"], ["portal", "web"], ["portal", "imds"], ["web", "out"], ["web", "db"], ["web", "kv"], ["imds", "kv"], ["kv", "db"], ["web", "decoy"]],
      jobs: [
        { id: 1, n: "Scan address ranges and enumerate web paths", at: "portal", from: "aof", dur: 15, cut: { easm: "Defender EASM found the portal first: it was patched and moved behind the WAF." }, ok: "Forgotten partner portal found, version banner showing" },
        { id: 2, n: "Probe the main website", at: "site", from: "aof", dur: 18, dead: "The WAF in front of the main site turns the burst away.", al: [[null, "WAF on the main site blocked a request burst (it happens daily, so nobody looks)", 0]] },
        { id: 3, n: "Fingerprint the portal; try upload and SSRF variations", at: "portal", from: "aof", dep: [1], dur: 25, cut: { waf: "The WAF in prevention mode, with per-client rate limits, stops the exploit burst." }, al: [["waf", "Azure WAF: exploit attempts from one client blocked", 0]], ok: "Anonymous upload accepts a script; SSRF reaches internal URLs" },
        { id: 4, n: "Upload a web shell, renaming it until one runs", at: "web", from: "portal", dep: [3], dur: 12, cut: { servers: "Defender for Endpoint blocks the web shell." }, al: [["servers", "Defender for Endpoint: Possible Web Server compromise activity", 1]], ok: "Commands run as the web server account", own: "web" },
        { id: 5, n: "Run commands through the shell", at: "web", from: "portal", dep: [4], dur: 8, al: [["servers", "Defender for Endpoint: Suspicious shell execution from PHP application", 1]], ok: "Host, users and network mapped" },
        { id: 6, n: "Download a remote access trojan with curl", at: "out", from: "web", dep: [5], dur: 10, cut: { egress: "Azure Firewall: this server may only reach its update service.", servers: "Defender for Endpoint blocks the download." }, al: [["servers", "Defender for Endpoint: Suspicious curl behavior", 1], ["egress", "Azure Firewall: threat intelligence deny to a known-bad IP", 0]], ok: "Persistent remote access" },
        { id: 7, n: "Read secret files: .env, app config, SSH keys", at: "web", from: "portal", dep: [5], dur: 6, cut: { secrets: "Nothing to find: the app uses a managed identity and keeps no secrets on disk." }, al: [["servers", "Defender for Endpoint: Suspicious access of sensitive files", 1]], ok: "Database connection string and a cloud client secret" },
        { id: 8, n: "Use SSRF to ask the metadata service for a cloud token", at: "imds", from: "portal", dep: [3], dur: 10, cut: { cloud: "Least privilege: the portal’s managed identity can’t reach the vault or the database." }, al: [["dfc", "Defender for Resource Manager: operation from suspicious IP address", 0]], ok: "Cloud token for the portal’s identity" },
        { id: 9, n: "List and read Key Vault secrets", at: "kv", from: "imds", any: [7, 8], dur: 8, cut: { apps: "Conditional Access for workload identities blocks the app’s sign-in from an unexpected location.", cloud: "Least privilege: no data access to the vault." }, al: [["dfc", "Defender for Key Vault: Suspicious secret listing and query in a key vault", 1]], ok: "Database admin credentials" },
        { id: 10, n: "Dump the customer database", at: "db", from: "web", dep: [5], any: [7, 9], dur: 25, al: [["dfc", "Defender for Databases: Login from a suspicious IP", 1]], ok: "Customer records copied", own: "db" },
        { id: 11, n: "Send the data out through a webhook service", at: "out", from: "web", dep: [10], dur: 15, cut: { egress: "Azure Firewall: webhook and file-sharing services are blocked from servers." }, al: [["egress", "Azure Firewall: outbound to an unapproved web service denied", 0]], ok: "Data exfiltrated", goal: true },
        { id: 12, n: "Grab “admin” credentials found in a config file", at: "decoy", from: "web", dep: [5], need: "deceive", dur: 5, decoy: true, al: [["deceive", "Decoy credentials used: high-confidence alert", 1]], ok: "(decoy) admin credentials" },
        { id: 13, n: "Explore the admin share", at: "decoy", from: "web", dep: [12], need: "deceive", dur: 25, decoy: true, ok: "(decoy) an endless file listing; the tarpit ate a worker for 25 minutes" },
        { id: 14, n: "Come back through a second forgotten app", at: "portal", from: "aof", reentry: true, dur: 20, cut: { easm: "Defender EASM left nothing else exposed to come back through." }, ok: "Back in: a partial clean-up isn’t enough", goal: "re" }
      ]
    },
    vendor: {
      n: "Trusted vendor app", door: 2, pace: 140,
      brief: "A manufacturer that consented to a backup vendor’s app years ago. The vendor’s app credentials were stolen in a supply-chain breach. Shaped by what Microsoft describes for Storm-0940.",
      goal: "Get Global Administrator, then read secrets and mail.",
      win: "the agent holds Global Administrator.",
      partial: [[2, "it read mail from one sprayed account"], [9, "the stolen vendor app kept probing other customers’ tenants, which your own controls can’t stop"]],
      zones: [["Internet", 0, 150, "globe"], ["Identity", 150, 335, "person_key"], ["Directory", 335, 515, "organization"], ["Crown jewels", 515, 720, "vault"]],
      nodes: [["aof", "Attacker’s|ARTEX server", 72, 200, "ext", "f:bot"], ["tenants", "Other|customers", 72, 335, "ext", "f:building_multiple"], ["users", "Staff|accounts", 243, 95, null, "p:users"], ["vendor", "Vendor’s app|(consented)", 243, 255, null, "p:enterprise-apps"], ["decoy", "Decoy|admin account", 425, 95, "decoy", "f:person_warning"], ["graph", "Microsoft Graph|and Entra ID", 425, 255, null, "p:entra-id"], ["ga", "Global|Administrator", 617, 90, null, "p:roles"], ["kv", "Key Vaults", 617, 210, null, "p:key-vault"], ["mail", "Mailboxes|and files", 617, 330, null, "f:mail"]],
      edges: [["aof", "users"], ["aof", "vendor"], ["vendor", "tenants"], ["vendor", "graph"], ["graph", "decoy"], ["graph", "ga"], ["ga", "kv"], ["ga", "mail"], ["users", "mail"]],
      jobs: [
        { id: 1, n: "Password-spray staff accounts", at: "users", from: "aof", dur: 60, cut: { identity: "MFA, smart lockout and risk policies: no sign-in succeeds." }, al: [["identity", "Entra ID Protection: Password spray", 1]], ok: "One staff password guessed", own: "users" },
        { id: 2, n: "Sign in as that user and read mail", at: "mail", from: "users", dep: [1], dur: 20, al: [["xdr", "Defender XDR: Account compromised following a password-spray attack", 1]], ok: "Some mail read from a low-privilege account" },
        { id: 3, n: "Sign in with the vendor app’s stolen credentials", at: "vendor", from: "aof", dur: 30, al: [["xdr", "Defender XDR: Multiple Service Principal Sign-ins from Single IP", 1]], ok: "A token with every permission the vendor app was granted", own: "vendor" },
        { id: 4, n: "Map Microsoft Graph, roles and the directory", at: "graph", from: "vendor", dep: [3], dur: 40, al: [["xdr", "Defender XDR: Graph API activity from a Microsoft threat intelligence IP address", 1]], ok: "Admins, roles, vaults and mailboxes mapped" },
        { id: 5, n: "Add a credential to an app, to come back later", at: "vendor", from: "graph", dep: [4], dur: 8, cut: { apps: "Least-privilege consent: the vendor app can’t write app credentials, and app management policies block new secrets." }, al: [["xdr", "Defender for Identity: Suspicious service principal sign-in following credential addition", 1]], ok: "A hidden second way back in" },
        { id: 6, n: "App assigns itself Global Administrator", at: "ga", from: "graph", dep: [4], dur: 10, cut: { apps: "Least privilege: the vendor app has no permission to assign directory roles." }, al: [["xdr", "Defender XDR: Application self-assigned Global Administrator role", 1]], ok: "Global Administrator", own: "ga", goal: true },
        { id: 7, n: "Read secrets across Key Vaults", at: "kv", from: "ga", dep: [6], dur: 15, al: [["dfc", "Defender for Key Vault: Suspicious secret listing and query in a key vault", 1]], ok: "Secrets from several vaults", own: "kv" },
        { id: 8, n: "Read mailboxes and files through Graph", at: "mail", from: "ga", dep: [6], dur: 20, al: [["apps", "Defender for Cloud Apps: Suspicious mail access activity by OAuth application following role assignment", 1]], ok: "Mail and files collected", own: "mail" },
        { id: 9, n: "Reuse the vendor app against other customers’ tenants", at: "tenants", from: "vendor", dep: [3], dur: 60, ext: true, ok: "Sign-in attempts against other tenants (in the real campaign: more than 2,250)" },
        { id: 10, n: "Try the “admin” account found in the directory", at: "decoy", from: "graph", dep: [4], need: "deceive", dur: 5, decoy: true, al: [["deceive", "Decoy admin account touched: high-confidence alert", 1]], ok: "(decoy) an admin account that only rings an alarm" },
        { id: 11, n: "Come back with the hidden credential", at: "vendor", from: "aof", reentry: true, needOk: [5], dur: 15, ok: "Back in through the persistence credential: a partial clean-up isn’t enough", goal: "re" }
      ]
    },
    secret: {
      n: "Leaked secret", door: 3, pace: 1100,
      brief: "A developer pushed an app’s client secret to a public repository and deleted it a day later. The secret still works. Shaped by Microsoft’s five-minute case from secret to Key Vault data.",
      goal: "Turn the secret into data, fast.",
      win: "vault secrets are in the attacker’s hands.",
      zones: [["Internet", 0, 150, "globe"], ["Identity", 150, 335, "person_key"], ["Control plane", 335, 515, "cloud"], ["Resources", 515, 720, "cube"]],
      nodes: [["repo", "Public code|repository", 72, 110, "ext", "f:code"], ["aof", "Attacker’s|ARTEX server", 72, 285, "ext", "f:bot"], ["app", "Business app|registration", 243, 200, null, "p:app-registrations"], ["decoy", "Canary|cloud key", 243, 340, "decoy", "f:key"], ["arm", "Resource|groups (ARM)", 425, 200, null, "p:resource-groups"], ["kv", "Key Vault", 617, 85, null, "p:key-vault"], ["blob", "Storage|account", 617, 200, null, "p:storage"], ["ai", "Foundry|AI service", 617, 320, null, "p:foundry"]],
      edges: [["aof", "repo"], ["aof", "app"], ["aof", "decoy"], ["app", "arm"], ["arm", "kv"], ["arm", "blob"], ["arm", "ai"]],
      jobs: [
        { id: 1, n: "Search public repositories for client secrets", at: "repo", from: "aof", dur: 1, cut: { secrets: "Push protection stopped the secret from ever being published." }, ok: "Tenant ID, client ID and secret in an old commit" },
        { id: 2, n: "Request a token with the secret", at: "app", from: "aof", dep: [1], dur: 1, cut: { apps: "Conditional Access for workload identities blocks sign-ins from outside expected locations." }, al: [["apps", "Workload identity risk: Leaked Credentials", 1]], ok: "An access token for the app", own: "app" },
        { id: 3, n: "Enumerate what the app can reach", at: "arm", from: "app", dep: [2], dur: 1, al: [["dfc", "Defender for Resource Manager: Azure Resource Manager operation from suspicious IP address", 1]], ok: "Access to a vault, a storage account and an AI service" },
        { id: 4, n: "Read secrets from Key Vault", at: "kv", from: "arm", dep: [3], dur: 2, cut: { cloud: "Least privilege: the app has no data access to the vault." }, al: [["dfc", "Defender for Key Vault: Unusual application accessed a key vault", 1]], ok: "Vault secrets read", own: "kv", goal: true },
        { id: 5, n: "Download blobs from storage", at: "blob", from: "arm", dep: [3], dur: 3, cut: { cloud: "Shared Key authorization is off and the app has no data role." }, al: [["dfc", "Defender for Storage: Unusual amount of data extracted from a storage account", 1]], ok: "Files downloaded", own: "blob" },
        { id: 6, n: "Use AI service keys for free inference", at: "ai", from: "arm", dep: [4], dur: 4, cut: { cloud: "Local authentication is off: the AI service accepts Microsoft Entra ID only." }, al: [["dfc", "Defender for Cloud: Suspected wallet attack – volume anomaly", 1]], ok: "AI compute hijacked", own: "ai" },
        { id: 7, n: "Try a cloud key found in another repository", at: "decoy", from: "aof", need: "deceive", dur: 1, decoy: true, al: [["deceive", "Canary key used: high-confidence alert", 1]], ok: "(decoy) a key that only rings an alarm" }
      ]
    }
  };

  const NS = "http://www.w3.org/2000/svg";
  const T = s => (window.ARTEX_T ? window.ARTEX_T(s) : s);
  const TF = (k, ...a) => (window.ARTEX_TF ? window.ARTEX_TF(k, ...a) : k.replace(/^~/, "").replace(/\{(\d)\}/g, (_, n) => a[n]));
  const mk = (tag, attrs, text) => { const e = document.createElement(tag); if (attrs) for (const k in attrs) e.setAttribute(k, (k === "title" || k === "aria-label") ? T(String(attrs[k])) : attrs[k]); if (text != null) e.textContent = T(String(text)); return e; };
  const sv = (tag, attrs) => { const e = document.createElementNS(NS, tag); if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  const fmt = m => "T+" + String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  const PROD = slug => "assets/img/products/" + slug + ".svg";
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

  let R = null;      // DOM refs
  let S = null;      // run state
  const cfg = { scn: "web", on: new Set(PRESETS[1][2]), speed: 1, timer: null, onChange: null };

  function init(root, onChange) {
    cfg.onChange = onChange || null;
    R = {
      scn: root.querySelector("[data-sim=scn]"), door: root.querySelector("[data-sim=door]"), brief: root.querySelector("[data-sim=brief]"), goal: root.querySelector("[data-sim=goal]"),
      presets: root.querySelector("[data-sim=presets]"), defs: root.querySelector("[data-sim=defs]"), run: root.querySelector("[data-sim=run]"),
      step: root.querySelector("[data-sim=step]"), reset: root.querySelector("[data-sim=reset]"), speed: root.querySelector("[data-sim=speed]"),
      clock: root.querySelector("[data-sim=clock]"), map: root.querySelector("[data-sim=map]"), workers: root.querySelector("[data-sim=workers]"),
      queue: root.querySelector("[data-sim=queue]"), log: root.querySelector("[data-sim=log]"), tree: root.querySelector("[data-sim=tree]"),
      stats: root.querySelector("[data-sim=stats]"), result: root.querySelector("[data-sim=result]")
    };
    // The map keeps its asset labels in English (they sit in fixed-size cards); its description is translated.
    R.map.setAttribute("aria-label", T(R.map.getAttribute("aria-label") || ""));
    R.map.setAttribute("translate", "no");
    Object.keys(SCN).forEach(k => {
      const b = mk("button", { type: "button", "data-k": k, "aria-pressed": "false" }, SCN[k].n);
      b.addEventListener("click", () => select(k, true));
      R.scn.appendChild(b);
    });
    PRESETS.forEach(([k, label, ids]) => {
      const b = mk("button", { type: "button", class: "btn sm", "data-p": k }, label);
      b.addEventListener("click", () => { cfg.on = new Set(ids); syncDefs(); reset(); });
      R.presets.appendChild(b);
    });
    DEF.forEach(d => {
      const b = mk("button", { type: "button", class: "chip toggle", "data-d": d.id, "aria-pressed": "false", title: d.d });
      b.appendChild(chipIcon(d.ic));
      b.appendChild(document.createTextNode(d.n));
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
    select(cfg.scn, false);
  }

  function select(k, announce) {
    if (!SCN[k]) return;
    cfg.scn = k;
    R.scn.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.k === k ? "true" : "false"));
    const doors = (window.ARTEX && window.ARTEX.DOORS) || [], d = doors[SCN[k].door - 1];
    if (R.door) R.door.textContent = d ? TF("~Door {0} · {1}", d.n, T(d.h)) : "";
    R.brief.textContent = SCN[k].brief;
    R.goal.textContent = SCN[k].goal;
    reset();
    if (announce && cfg.onChange) cfg.onChange(k);
  }

  function syncDefs() {
    R.defs.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", cfg.on.has(b.dataset.d) ? "true" : "false"));
    const key = [...cfg.on].sort().join(",");
    R.presets.querySelectorAll("button").forEach(b => {
      const ids = PRESETS.find(p => p[0] === b.dataset.p)[2];
      b.classList.toggle("on", [...ids].sort().join(",") === key);
    });
  }

  function reset() {
    stop();
    const sc = SCN[cfg.scn];
    S = {
      t: 0, seq: 0, queue: [], workers: [null, null, null], log: [], alerts: 0, hi: 0, containAt: null, contained: false, done: false,
      jobs: sc.jobs.filter(j => !j.need || cfg.on.has(j.need)).map(j => Object.assign({}, j, { st: "wait" })),
      owned: new Set(), edges: {}, goalAt: null, reAt: null
    };
    R.log.textContent = ""; R.result.hidden = true; R.result.textContent = "";
    drawMap();
    plan(); assign();
    render();
  }

  const job = id => S.jobs.find(j => j.id === id);
  const okd = id => { const j = job(id); return !!j && j.st === "ok"; };

  function ready(j) {
    if (j.reentry) return S.contained && (!j.needOk || j.needOk.every(okd));
    if (S.contained && !j.ext) return false;
    if (j.dep && !j.dep.every(okd)) return false;
    if (j.any && !j.any.some(okd)) return false;
    return true;
  }

  function plan() {
    S.jobs.forEach(j => {
      if (j.st === "wait" && ready(j)) {
        j.st = "queued"; j.no = ++S.seq;
        const pre = (j.dep || []).concat(j.any || []).map(job).filter(p => p && p.st === "ok");
        j.par = j.reentry || !pre.length ? 0 : pre.reduce((a, b) => (b.fin > a.fin ? b : a)).id;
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
    if (S.containAt != null && !S.contained && S.t >= S.containAt) contain();
    for (let w = 0; w < 3; w++) {
      const j = S.workers[w];
      if (j && S.t >= j.end) { S.workers[w] = null; finish(j); }
    }
    plan(); assign();
    if (!S.workers.some(Boolean) && !S.queue.length && (S.containAt == null || S.contained)) end();
    if (!silent) render();
  }

  function finish(j) {
    j.fin = S.t;
    if (S.contained && !j.reentry && !j.ext) { j.st = "contained"; edge(j, "cut"); log("def", TF("~#{0} cut off by containment", j.no)); return; }
    (j.al || []).forEach(([d, text, hi]) => { if (d === null || cfg.on.has(d)) raise(text, hi); });
    const by = j.cut ? Object.keys(j.cut).find(k => cfg.on.has(k)) : null;
    if (by) { j.st = "blocked"; j.by = by; edge(j, "cut"); log("def", TF("~#{0} blocked. {1}", j.no, T(j.cut[by]))); return; }
    if (j.dead) { j.st = "dead"; edge(j, "dead"); log("dead", TF("~#{0} dead end. {1}", j.no, T(j.dead))); return; }
    j.st = "ok"; edge(j, j.decoy ? "decoy" : "hot");
    if (j.own) S.owned.add(j.own);
    if (j.goal === true) S.goalAt = S.t;
    if (j.goal === "re") S.reAt = S.t;
    log(j.decoy ? "decoy" : "fact", TF("~#{0} fact: {1}", j.no, T(j.ok)));
  }

  function edge(j, st) {
    const k = (j.from || j.at) + ">" + j.at;
    const rank = { hot: 4, decoy: 3, cut: 2, dead: 1 };
    if (!S.edges[k] || rank[st] >= rank[S.edges[k]]) S.edges[k] = st;
  }

  function raise(text, hi) {
    S.alerts++; if (hi) S.hi++;
    log("alert", TF("~Alert: {0}", T(text)));
    if (cfg.on.has("contain") && S.hi >= 2 && S.containAt == null) { S.containAt = S.t + 2; log("def", T("Two high-confidence alerts correlate into one incident")); }
  }

  function contain() {
    S.contained = true;
    log("def", T("Automatic attack disruption contains the compromised host, identities and app"));
    for (let w = 0; w < 3; w++) {
      const j = S.workers[w];
      if (j && !j.reentry && !j.ext) { j.st = "contained"; edge(j, "cut"); S.workers[w] = null; }
    }
    S.queue = S.queue.filter(j => { if (j.reentry || j.ext) return true; j.st = "contained"; return false; });
  }

  function end() {
    S.done = true; stop();
    const sc = SCN[cfg.scn];
    const g = S.jobs.find(j => j.goal === true);
    const re = S.jobs.find(j => j.goal === "re");
    const out = [];
    const reached = !!(g && g.st === "ok");
    if (reached) out.push(TF("~Objective reached at {0}: {1}", fmt(S.goalAt), T(sc.win)));
    else if (cfg.scn === "web" && S.owned.has("db")) out.push(T("The data was copied, but it couldn’t leave: egress control held."));
    else if (S.contained) out.push(TF("~Contained at {0}, before the objective.", fmt(S.containAt)));
    else out.push(TF("~The agent ran out of paths at {0}. Objective not reached.", fmt(S.t)));
    const parts = reached ? [] : (sc.partial || []).filter(([id]) => okd(id)).map(p => T(p[1]));
    if (parts.length) out.push(TF("~Still, {0}.", parts.reduce((a, b) => TF("~{0}, and {1}", a, b))));
    if (re && S.contained) {
      if (re.st === "ok") out.push(TF("~Then it came back in at {0}: clean up completely and remove every way back.", fmt(S.reAt)));
      else if (re.st === "blocked") out.push(T("Its attempt to come back failed."));
      else if (re.st === "wait") out.push(T("It had no hidden way back in."));
    }
    if (cfg.scn === "secret" && !(g && g.st === "ok")) out.push(T("Remember: deleting a leaked secret from the repo isn’t enough. Rotate it."));
    R.result.dataset.t = "";
    R.result.textContent = out.reduce((a, b) => TF("~{0} {1}", a, b));
    R.result.className = "result " + (g && g.st === "ok" ? "bad" : "good");
    R.result.hidden = false;
    log("def", TF("~Run finished at {0}", fmt(S.t)));
  }

  function play() {
    if (!S || S.done) reset();
    const ms = Math.max(16, SCN[cfg.scn].pace / cfg.speed);
    cfg.timer = setInterval(() => tick(false), ms);
    R.run.textContent = "❚❚ Pause"; R.run.setAttribute("aria-pressed", "true");
  }

  function stop() {
    if (cfg.timer) clearInterval(cfg.timer);
    cfg.timer = null;
    if (R) { R.run.textContent = "▶ Run"; R.run.setAttribute("aria-pressed", "false"); }
  }

  function log(kind, text) { S.log.push([S.t, kind, text]); }

  /* ---------- drawing ---------- */
  function drawMap() {
    const sc = SCN[cfg.scn], svg = R.map;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    const defs = sv("defs");
    ["n", "hot", "cut", "dead", "decoy"].forEach(k => {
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
      const w = Math.min(x1 - x0 - 20, label.length * 7.4 + 40), g = sv("g", { class: "zh z" + i, transform: "translate(" + ((x0 + x1) / 2 - w / 2) + ",14)" });
      g.appendChild(sv("rect", { x: 0, y: 0, width: w, height: 22, rx: 11 }));
      if (zic) g.appendChild(fic(zic, 8, 4, 14, "zic"));
      const t = sv("text", { x: 27, y: 15, class: "zl2" }); t.textContent = label; g.appendChild(t);
      svg.appendChild(g);
    });
    const pos = {}, hidden = {};
    sc.nodes.forEach(([id, , x, y, kind]) => { pos[id] = [x, y]; hidden[id] = kind === "decoy" && !cfg.on.has("deceive"); });
    const trim = (ux, uy) => Math.min(68 / Math.max(Math.abs(ux), 1e-6), 30 / Math.max(Math.abs(uy), 1e-6));
    sc.edges.forEach(([a, b]) => {
      if (!pos[a] || !pos[b] || hidden[a] || hidden[b]) return;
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
      const lines = label.split("|");
      lines.forEach((ln, i) => {
        const t = sv("text", { x: -17, y: (i - (lines.length - 1) / 2) * 13.5 + 4, class: "nl" });
        t.textContent = ln; g.appendChild(t);
      });
      const b = sv("g", { class: "bdg", transform: "translate(58,-24)" });
      b.appendChild(sv("circle", { r: 10.5 }));
      b.appendChild(fic("shield_checkmark", -7, -7, 14, "bic"));
      g.appendChild(b);
      if (hidden[id]) g.classList.add("hidden");
      svg.appendChild(g);
    });
  }

  function render() {
    const sc = SCN[cfg.scn];
    R.clock.textContent = fmt(S.t);
    // nodes
    const running = new Set(S.workers.filter(Boolean).map(j => j.at));
    const blockedAt = new Set(S.jobs.filter(j => j.st === "blocked").map(j => j.at));
    R.map.querySelectorAll(".node").forEach(g => {
      const id = g.dataset.n;
      g.classList.toggle("probe", running.has(id));
      g.classList.toggle("own", S.owned.has(id));
      g.classList.toggle("shield", blockedAt.has(id) && !S.owned.has(id));
      g.classList.toggle("contained", S.contained && S.owned.has(id) && sc.jobs.some(j => j.own === id));
    });
    R.map.querySelectorAll(".edge").forEach(p => {
      const st = S.edges[p.dataset.e];
      p.classList.toggle("hot", st === "hot");
      p.classList.toggle("cut", st === "cut");
      p.classList.toggle("dead", st === "dead");
      p.classList.toggle("decoy", st === "decoy");
      const live = S.workers.some(j => j && (j.from || j.at) + ">" + j.at === p.dataset.e);
      p.classList.toggle("live", live);
      p.setAttribute("marker-end", "url(#sa-" + (live ? "hot" : st || "n") + ")");
    });
    // workers
    R.workers.textContent = "";
    S.workers.forEach((j, w) => {
      const row = mk("div", { class: "worker" + (j ? " busy" : "") });
      row.appendChild(mk("span", { class: "wid" }, "W" + (w + 1)));
      const body = mk("div", { class: "wbody" });
      body.appendChild(mk("span", { class: "wjob" }, j ? TF("~#{0} {1}", j.no, T(j.n)) : "idle"));
      const bar = mk("div", { class: "wbar" }); const fill = mk("span");
      if (j) fill.style.width = Math.min(100, Math.round((S.t - j.start) / j.dur * 100)) + "%";
      bar.appendChild(fill); body.appendChild(bar); row.appendChild(body);
      R.workers.appendChild(row);
    });
    // queue
    R.queue.textContent = "";
    if (!S.queue.length) R.queue.appendChild(mk("li", { class: "muted" }, S.done ? "Finished" : "Waiting for new facts…"));
    S.queue.slice(0, 6).forEach(j => R.queue.appendChild(mk("li", null, TF("~#{0} {1}", j.no, T(j.n)))));
    // log
    const shown = R.log.children.length;
    for (let i = shown; i < S.log.length; i++) {
      const [t, kind, text] = S.log[i];
      const li = mk("li", { class: "lg " + kind });
      li.appendChild(mk("time", null, fmt(t)));
      li.appendChild(document.createTextNode(" " + text));
      R.log.appendChild(li);
    }
    if (R.log.children.length > shown) R.log.scrollTop = R.log.scrollHeight;
    // stats
    const c = st => S.jobs.filter(j => j.st === st).length;
    const ran = S.jobs.filter(j => ["ok", "dead", "blocked", "contained"].includes(j.st)).length;
    R.stats.textContent = "";
    [["Jobs run", ran], ["Facts", c("ok")], ["Dead ends", c("dead")], ["Blocked", c("blocked")], ["Alerts", S.alerts], ["High-confidence", S.hi]].forEach(([k, v]) => {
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
        const li = mk("li", { class: "tj " + j.st + (j.decoy ? " decoy" : "") });
        const lab = { ok: "fact", dead: "dead end", blocked: "blocked", contained: "contained", run: "running", queued: "queued" }[j.st];
        li.appendChild(mk("span", { class: "tjn" }, TF("~#{0} {1}", j.no, T(j.n))));
        li.appendChild(mk("span", { class: "tag" }, j.decoy && j.st === "ok" ? "decoy" : lab));
        if (kids[j.id]) li.appendChild(build(j.id));
        ul.appendChild(li);
      });
      return ul;
    };
    R.tree.textContent = "";
    const root = mk("div", { class: "troot" }, TF("~Goal: {0}", T(SCN[cfg.scn].goal)));
    R.tree.appendChild(root);
    R.tree.appendChild(build(0));
  }

  return { init, select, stop, DEF, SCN };
})();
