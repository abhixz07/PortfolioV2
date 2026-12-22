export const yearsOfExperience = "2";

export type Flow = {
  n: [id: string, label: string, column: number, row: number, kind: string, description: string][];
  e: [from: string, to: string, label?: string][];
};

export type Schema = {
  t: { n: string; x: number; y: number; f: string[] }[];
  r: [from: string, to: string, cardinality: string][];
};

export type CaseStudySection = { title: string } & (
  | { kind: "cards"; items: { title: string; description: string; link?: string }[] }
  | { kind: "tags" | "list" | "prose"; items: string[] }
);

export type PortfolioEntry = {
  id: string;
  title: string;
  date: string;
  about: string;
  responsibilities: string[];
  stack: string[];
  flow: Flow;
  schema?: Schema;
  diagramNote?: string;
  company?: string;
  location?: string;
  intro?: string;
  summary?: string;
  highlights?: string[];
  impact?: [value: string, label: string][];
  motivation?: string[];
  sections?: CaseStudySection[];
  feedback?: string;
  tagline?: string;
  link?: string;
  repositoryUrl?: string;
};

type ExperienceRole = Omit<PortfolioEntry, "date"> & {
  company: string;
  location: string;
  startMonth: string;
  endMonth?: string;
};

const roles: ExperienceRole[] = [
  {
    id: "ltimindtree",
    title: "Network Security Engineer",
    company: "LTIMindtree",
    location: "Mumbai",
    startMonth: "2025-05",
    intro: "Monitoring and supporting enterprise network infrastructure: routing, switching, VPN tunnels and incident resolution.",
    about: "LTIMindtree is a global technology consulting and digital solutions company.",
    responsibilities: [
      "Monitor Cisco routers, switches and gateways for availability, latency, bandwidth use and device health.",
      "Configure and support network gateways, routing and switching, including VLANs, inter-VLAN routing and OSPF.",
      "Set up and troubleshoot IPsec VPNs and GRE tunnels for secure site-to-site and remote-user connectivity.",
      "Triage monitoring alerts, resolve L1/L2 network incidents within SLA and escalate complex faults with clear diagnostics.",
      "Perform root cause analysis of link flaps, packet loss and tunnel failures using CLI diagnostics, Syslog and Wireshark.",
      "Carry out configuration backups, IOS upgrades and planned changes under change management procedures.",
      "Maintain network diagrams, IP address records and troubleshooting runbooks.",
    ],
    stack: ["Cisco IOS", "VLAN", "OSPF", "IPsec VPN", "GRE", "Syslog", "SNMP", "Wireshark"],
    flow: {
      n: [
        ["dv", "Network devices", 0, 0, "ext", "Cisco routers, switches and gateways being monitored."],
        ["mo", "Monitoring & alerts", 1, 0, "core", "Availability, latency, bandwidth use and device health."],
        ["tr", "Alert triage", 2, 0, "core", "Classify the alert and its impact."],
        ["dg", "Diagnostics", 2, 1, "", "CLI checks, Syslog and Wireshark captures."],
        ["es", "Escalation", 3, 0, "ext", "Complex faults move up with clear diagnostics."],
        ["fx", "L1/L2 fix", 1, 1, "", "Resolve the incident within SLA."],
        ["rb", "Runbooks & records", 0, 1, "", "Diagrams, IP records and troubleshooting notes."],
      ],
      e: [["dv", "mo"], ["mo", "tr"], ["tr", "es", "complex"], ["tr", "dg"], ["dg", "fx"], ["fx", "rb"]],
    },
    diagramNote: "Diagram is a simplified illustration of the support workflow.",
    summary: "Network monitoring, routing and switching, VPN tunnels and L1/L2 incident resolution.",
    highlights: [
      "Monitor Cisco routers, switches and gateways",
      "Set up and troubleshoot IPsec VPNs and GRE tunnels",
      "Resolve L1/L2 incidents within SLA",
    ],
    link: "https://www.ltimindtree.com/",
  },
];

const employmentDate = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export const experience = roles.map((role) => {
  const start = employmentDate.format(new Date(role.startMonth));
  const end = role.endMonth ? employmentDate.format(new Date(role.endMonth)) : "Present";
  return { ...role, date: `${start} – ${end}` };
});

export const projects: PortfolioEntry[] = [
  {
    id: "enterprise-network",
    title: "Secure Multi-Site Network",
    date: "",
    tagline: "Head office and branch, joined by GRE over IPsec, with gateway redundancy.",
    about: "A head-office and branch topology with VLAN segmentation, inter-VLAN routing and OSPF, connected through GRE over IPsec tunnels.",
    responsibilities: [
      "Designed a head-office and branch topology with VLAN segmentation, inter-VLAN routing and OSPF.",
      "Connected sites through GRE over IPsec tunnels, with NAT and ACLs controlling internet and internal access.",
      "Added HSRP gateway redundancy and EtherChannel.",
      "Verified failover by simulating link and device outages.",
    ],
    stack: ["Cisco IOS", "GNS3", "OSPF", "IPsec", "GRE", "HSRP", "EtherChannel"],
    flow: {
      n: [
        ["us", "HQ users", 0, 0, "ext", "Hosts split into VLANs."],
        ["sw", "Access switches", 1, 0, "", "VLAN segmentation with EtherChannel uplinks."],
        ["gw", "HSRP gateways", 2, 0, "core", "Redundant default gateway with inter-VLAN routing."],
        ["tn", "GRE over IPsec", 2, 1, "core", "Encrypted tunnel that carries OSPF between sites."],
        ["br", "Branch router", 1, 1, "", "Terminates the tunnel at the branch."],
        ["bu", "Branch users", 0, 1, "ext", "Hosts at the branch office."],
        ["in", "Internet", 3, 0, "ext", "Reached through NAT, filtered by ACLs."],
      ],
      e: [["us", "sw"], ["sw", "gw"], ["gw", "tn"], ["tn", "br"], ["br", "bu"], ["gw", "in", "NAT"]],
    },
    diagramNote: "Topology is illustrative.",
  },
  {
    id: "network-monitor",
    title: "Network Monitoring Tool",
    date: "",
    tagline: "Python polling over SNMP with threshold alerts and config backups.",
    about: "A Python tool that polls device status, interface traffic, CPU and memory, stores the metrics and raises alerts.",
    responsibilities: [
      "Built a Python tool that polls device status, interface traffic, CPU and memory over SNMP.",
      "Stored metrics in MySQL and raised threshold-based alerts for down links and high utilisation.",
      "Automated scheduled backups of device configurations over SSH and flagged configuration changes.",
    ],
    stack: ["Python", "SNMP", "Syslog", "MySQL", "SSH"],
    flow: {
      n: [
        ["dv", "Network devices", 0, 0, "ext", "Routers and switches being watched."],
        ["pl", "SNMP poller", 1, 0, "core", "Collects status, traffic, CPU and memory."],
        ["db", "MySQL", 2, 0, "", "Stores the collected metrics."],
        ["al", "Threshold alerts", 3, 0, "core", "Flags down links and high utilisation."],
        ["bk", "Config backup", 1, 1, "", "Scheduled SSH backups of device configurations."],
        ["ch", "Change detection", 2, 1, "", "Flags configurations that differ from the last backup."],
      ],
      e: [["dv", "pl"], ["pl", "db"], ["db", "al"], ["dv", "bk"], ["bk", "ch"]],
    },
    schema: {
      t: [
        { n: "devices", x: 20, y: 10, f: ["id|PK", "hostname", "ip_address", "status"] },
        { n: "metrics", x: 250, y: 10, f: ["id|PK", "device_id|FK", "cpu", "memory", "polled_at"] },
        { n: "alerts", x: 480, y: 10, f: ["id|PK", "device_id|FK", "type", "raised_at"] },
        { n: "config_backups", x: 250, y: 190, f: ["id|PK", "device_id|FK", "checksum", "taken_at"] },
      ],
      r: [["devices", "metrics", "1:N"], ["devices", "alerts", "1:N"], ["devices", "config_backups", "1:N"]],
    },
    diagramNote: "Architecture and schema are illustrative.",
  },
  {
    id: "projectra",
    title: "Projectra Sprint Board",
    date: "",
    tagline: "AI-powered sprint planning board.",
    about: "A full-stack project management app: projects, sprints, tasks and subtasks with drag-and-drop, comments, team invites, per-project access control and AI-generated Excalidraw diagrams.",
    responsibilities: [
      "Built the full-stack app with drag-and-drop, comments, team invites and per-project access control.",
      "Designed a modular NestJS REST API (about 50 endpoints, 10 domain modules) on MongoDB with cascading deletes, a shared error contract and startup environment validation.",
      "Built an AI planner on OpenAI structured outputs that drafts or edits a project plan from one prompt, with a before/after diff review and per-user rate limiting.",
      "Wrote cookie-based authentication from scratch: scrypt password hashing, HMAC-signed session tokens, timing-safe comparison and HttpOnly/SameSite cookies.",
    ],
    stack: ["Next.js", "React", "TypeScript", "NestJS", "MongoDB", "OpenAI API"],
    flow: {
      n: [
        ["ui", "Next.js UI", 0, 0, "core", "Board, comments, invites and diagrams."],
        ["api", "NestJS API", 1, 0, "core", "REST API split into domain modules."],
        ["db", "MongoDB", 2, 0, "", "Projects, sprints, tasks and subtasks."],
        ["au", "Cookie auth", 0, 1, "", "scrypt hashing and HMAC-signed sessions."],
        ["ai", "AI planner", 1, 1, "", "Structured outputs with per-user rate limiting."],
        ["oa", "OpenAI API", 2, 1, "ext", "Returns a plan that matches a strict JSON schema."],
      ],
      e: [["ui", "api"], ["api", "db"], ["au", "api"], ["api", "ai"], ["ai", "oa"]],
    },
    schema: {
      t: [
        { n: "projects", x: 20, y: 10, f: ["_id|PK", "name", "owner_id|FK"] },
        { n: "sprints", x: 250, y: 10, f: ["_id|PK", "project_id|FK", "start", "end"] },
        { n: "tasks", x: 480, y: 10, f: ["_id|PK", "sprint_id|FK", "assignee|FK", "status"] },
        { n: "subtasks", x: 480, y: 170, f: ["_id|PK", "task_id|FK", "done"] },
      ],
      r: [["projects", "sprints", "1:N"], ["sprints", "tasks", "1:N"], ["tasks", "subtasks", "1:N"]],
    },
    diagramNote: "Architecture and schema are illustrative.",
  },
];

/* ------------------------------------------------------------------------------------------
 * Site shell + homepage content. Presentation components read only from here, so a future
 * API replaces this block, not the components.
 * ---------------------------------------------------------------------------------------- */

/** A run of text with an optional typographic treatment. */
export type Segment = [text: string, style?: "serif" | "outline" | "bold"];

export const contact = {
  email: "abhishek990pawar@gmail.com",
  enquiryHref: "mailto:abhishek990pawar@gmail.com?subject=Hello%20Abhishek",
  whatsapp: "https://wa.me/917498944492",
  phone: "+91 74989 44492",
  phoneHref: "tel:+917498944492",
  github: "https://github.com/abhixz07",
  linkedin: "https://www.linkedin.com/in/abhishek-pawar07/",
  resume: "/abhishek-pawar-resume.pdf",
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Search-engine identity. Set NEXT_PUBLIC_SITE_URL to the live domain when deploying. */
export const seo = {
  url: siteUrl,
  name: "Abhishek Pawar",
  alternateNames: ["Abhishek Pawar Network Security Engineer"],
  givenName: "Abhishek",
  familyName: "Pawar",
  jobTitle: "Network Security Engineer",
  siteName: "Abhishek Pawar — Portfolio",
  shortName: "Abhishek Pawar",
  locale: "en_IN",
  city: "Pune",
  region: "Maharashtra",
  country: "IN",
  description: "Abhishek Pawar is a CCNA and Fortinet certified Network Security Engineer with 2 years of experience in routing, switching, VPNs, firewalls and network monitoring.",
  keywords: [
    "Abhishek Pawar", "Abhishek Pawar portfolio", "network security engineer", "CCNA", "Fortinet",
    "Cisco", "IPsec VPN", "OSPF", "firewall", "network monitoring", "Pune",
  ],
  knowsAbout: ["TCP/IP", "OSPF", "BGP", "VLAN", "IPsec VPN", "Check Point Firewall", "Netskope", "SNMP", "Wireshark", "Python"],
  /** Profiles that should be linked to this person in search results (schema.org sameAs). */
  sameAs: [contact.linkedin, contact.github],
  worksFor: { name: "LTIMindtree", url: "https://www.ltimindtree.com/" },
  og: { tagline: "Network Security Engineer", subline: "Cisco · VPN · Firewalls · Monitoring", place: "Pune, India", host: "Portfolio" },
  themeColor: "#191a1e",
};

export const site = {
  logo: "AP",
  nav: [
    { label: "Expertise", id: "services" },
    { label: "Approach", id: "approach" },
    { label: "Work", id: "work" },
    { label: "Experience", id: "experience" },
    { label: "Process", id: "process", homeOnly: true },
  ],
  hire: { label: "Open to new roles", id: "contact" },
  copyright: "© 2026 Abhishek Pawar",
  footerNote: "Designed & built with care · Pune, IN",
  cta: {
    title: [["Interested in "], ["working", "serif"]] as Segment[],
    titleEnd: "together?",
    body: "Open to network and network security engineering roles.",
    primary: { label: "Get in touch ↗", href: contact.enquiryHref },
    secondary: { label: "WhatsApp", href: contact.whatsapp },
  },
  /** "Next" link in each detail page footer, keyed by route. */
  next: {
    "/networking": { label: "Next approach: Monitoring & Operations →", href: "/monitoring" },
    "/monitoring": { label: "Next approach: Security & Access →", href: "/security" },
    "/security": { label: "Next approach: Routing & VPN →", href: "/networking" },
    "/projects/enterprise-network": { label: "Next project: Network Monitoring Tool →", href: "/projects/network-monitor" },
    "/projects/network-monitor": { label: "Next project: Projectra Sprint Board →", href: "/projects/projectra" },
    "/projects/projectra": { label: "Next project: Secure Multi-Site Network →", href: "/projects/enterprise-network" },
  } as Record<string, { label: string; href: string }>,
};

export type SkillShape = "circle" | "square" | "pill" | "hexagon" | "octagon" | "pentagon";
export type PlaygroundSkill = { label: string; color: string; icon: string; shape: SkillShape };

export const home = {
  meta: {
    title: "Abhishek Pawar — Network Security Engineer",
    description: "Abhishek Pawar — CCNA and Fortinet certified Network Security Engineer working with Cisco networks, VPNs, firewalls and monitoring.",
  },
  hero: {
    badge: "Abhishek Pawar · Network Security Engineer · Pune",
    clockPrefix: "IST",
    clockSuffix: "2 yrs in networks",
    lines: [
      [["I keep "], ["business", "serif"]],
      [["networks", "outline"], [" up"]],
      [["and the traffic"]],
      [["on them "], ["safe.", "serif"]],
    ] as Segment[][],
    intro: [
      [["2 years", "bold"], [" of experience "], ["protecting and supporting enterprise network infrastructure", "bold"], [". CCNA and Fortinet certified."]],
      [["My day is routing, switching, VPN tunnels and alerts: finding "], ["why a link flapped or a tunnel dropped, and fixing it.", "bold"]],
      [["I have practical exposure to Netskope VPN and Check Point Firewall, and I also build tools in Python and TypeScript."]],
    ] as Segment[][],
    primary: { label: "Get in touch", id: "contact" },
    /** icon: github | linkedin | whatsapp | mail | phone | instagram */
    socials: [
      { label: "GitHub", href: contact.github, icon: "github" },
      { label: "LinkedIn", href: contact.linkedin, icon: "linkedin" },
      { label: "WhatsApp", href: contact.whatsapp, icon: "whatsapp" },
      { label: "Email", href: `mailto:${contact.email}`, icon: "mail" },
      { label: `Call ${contact.phone}`, href: contact.phoneHref, icon: "phone" },
    ],
    secondary: { label: "See my work", id: "work" },
    resume: { label: "View resume", href: contact.resume },
  },
  playground: {
    title: "// my_stack.physics()",
    tip: "drag · throw · click empty space to blast",
    zeroG: "Zero‑G",
    shake: "Shake",
    add: "+ Add",
    /** icon: a key of the playground's icon map (brand logos from simple-icons, concepts from lucide). */
    skills: [
      { label: "Cisco", color: "#3ee6ff", icon: "cisco", shape: "hexagon" },
      { label: "Fortinet", color: "#ff5c8a", icon: "fortinet", shape: "square" },
      { label: "Firewall", color: "#ffb547", icon: "shield", shape: "octagon" },
      { label: "IPsec VPN", color: "#c8ff3e", icon: "lock", shape: "pill" },
      { label: "OSPF", color: "#8b6cff", icon: "route", shape: "circle" },
      { label: "BGP", color: "#ecebf3", icon: "network", shape: "pentagon" },
      { label: "VLAN", color: "#4ade80", icon: "boxes", shape: "square" },
      { label: "Wireshark", color: "#5b9dff", icon: "wireshark", shape: "circle" },
      { label: "SNMP", color: "#ff5cc8", icon: "activity", shape: "hexagon" },
      { label: "Netskope", color: "#3ea8ff", icon: "cloud", shape: "pentagon" },
      { label: "Python", color: "#c8ff3e", icon: "python", shape: "hexagon" },
      { label: "MySQL", color: "#ecebf3", icon: "mysql", shape: "pill" },
      { label: "MongoDB", color: "#4ade80", icon: "mongodb", shape: "pill" },
      { label: "JavaScript", color: "#ffb547", icon: "javascript", shape: "square" },
      { label: "NestJS", color: "#ff5c8a", icon: "nestjs", shape: "octagon" },
      { label: "DNS", color: "#8b6cff", icon: "search", shape: "circle" },
    ] as PlaygroundSkill[],
  },
  marquee: ["Routing", "that converges", "Tunnels", "that stay up", "Firewalls", "with clear rules", "Monitoring", "that warns early"],
  services: {
    eyebrow: "What I work on",
    title: [["Hands-on experience in "], ["networks", "serif"], [" and security"]] as Segment[],
    intro: "I’m a network security engineer with 2 years of experience keeping enterprise networks monitored, connected and protected.",
    items: [
      { num: "01 / core focus", icon: "backend", color: "#c8ff3e", feature: true, title: "Routing & Switching", body: "Gateways, VLANs, inter-VLAN routing and OSPF, backed by a grounding in EIGRP, BGP, STP, EtherChannel and HSRP.", tags: ["VLAN", "OSPF", "HSRP"] },
      { num: "02", icon: "payments", color: "#3ee6ff", title: "VPN & Firewalls", body: "IPsec and GRE tunnels, ACLs, with exposure to Netskope VPN and Check Point Firewall.", tags: ["IPsec", "GRE", "ACL"] },
      { num: "03", icon: "cloud", color: "#ff5c8a", title: "Monitoring & Incidents", body: "Watching device health and resolving L1/L2 incidents within SLA.", tags: ["SNMP", "Syslog", "Wireshark"] },
      { num: "04", icon: "store", color: "#8b6cff", title: "Scripting & Tools", body: "Python monitoring tools and full-stack apps with NestJS and MongoDB.", tags: ["Python", "SQL", "TypeScript"] },
    ] as { num: string; icon: "payments" | "backend" | "store" | "cloud"; color: string; feature?: boolean; title: string; body: string; tags: string[] }[],
  },
  stats: [
    { to: 2, decimals: 0, suffix: " yrs", label: "Supporting enterprise networks" },
    { to: 2, decimals: 0, suffix: "×", label: "Certifications: CCNA and Fortinet FCA" },
    { to: 3, decimals: 0, suffix: "", label: "Projects across networking and software" },
    { to: 50, decimals: 0, suffix: "", label: "REST endpoints (approx.) designed for Projectra" },
  ],
  work: {
    eyebrow: "Selected work",
    title: [["Things I've "], ["built", "serif"]] as Segment[],
    items: [
      { id: "enterprise-network", index: "01", title: "Multi-Site Network", body: "Head office and branch over GRE and IPsec, with gateway failover.", color: "#c8ff3e", preview: "routing" },
      { id: "network-monitor", index: "02", title: "Network Monitor", body: "SNMP polling, threshold alerts and automated config backups.", color: "#3ee6ff", preview: "bars" },
      { id: "projectra", index: "03", title: "Projectra", body: "AI‑powered sprint planning board on Next.js and NestJS.", color: "#8b6cff", preview: "board" },
    ] as { id: string; index: string; title: string; body: string; color: string; preview: "board" | "routing" | "bars" | "rows" }[],
  },
  approach: {
    eyebrow: "Approach",
    title: [["My engineering "], ["experience", "serif"], [" and approach"]] as Segment[],
    link: "Read my approach ↗",
    items: [
      { href: "/networking", num: "01", color: "#c8ff3e", visual: "pay", title: "Routing & VPN", body: "How I segment a network, route between sites and protect the traffic in between." },
      { href: "/monitoring", num: "02", color: "#3ee6ff", visual: "ops", title: "Monitoring & Operations", body: "How I watch devices, triage alerts and make changes without surprises." },
      { href: "/security", num: "03", color: "#8b6cff", visual: "ai", title: "Security & Access", body: "How I limit who can reach what with firewall rules, ACLs and VPN access." },
    ] as { href: string; num: string; color: string; visual: "pay" | "ops" | "ai"; title: string; body: string }[],
    terminal: { prompt: "R1# ", typed: "show ip ospf nei" },
  },
  troubleshooting: {
    eyebrow: "Troubleshooting",
    title: [["How I "], ["diagnose", "serif"], [" network faults"]] as Segment[],
    intro: "The checks I work through for the three faults I analyse most: link flaps, packet loss and tunnel failures.",
    link: "Read the playbook ↗",
    colors: { "link-flap": "#ff5c8a", "packet-loss": "#c8ff3e", "tunnel-down": "#3ee6ff" } as Record<Incident["id"], string>,
  },
  experience: {
    eyebrow: "Experience",
    title: [["Securing networks at "], ["LTIMindtree", "serif"]] as Segment[],
    intro: "I monitor, configure and troubleshoot enterprise network infrastructure, and write down what I find so the next fix is faster.",
    resumeLabel: "View resume",
    detailsLabel: "View workflow & details",
    jobs: [
      { id: "ltimindtree", when: "May 2025 — Present · Mumbai", role: "Network Security Engineer", company: "LTIMindtree", url: "https://www.ltimindtree.com/", body: "Cisco monitoring, routing and switching, IPsec VPN and GRE tunnels, L1/L2 incident resolution and change management.", chips: ["Cisco", "OSPF", "IPsec", "GRE", "Wireshark"] },
    ],
  },
  process: {
    eyebrow: "How I work",
    title: [["From alert to "], ["resolved", "serif"]] as Segment[],
    steps: [
      { title: "Detect", body: "Watch availability, latency, bandwidth and device health, and pick up alerts early." },
      { title: "Diagnose", body: "Narrow the fault with CLI checks, Syslog and packet captures." },
      { title: "Fix or escalate", body: "Resolve L1/L2 issues within SLA, or hand over with clear diagnostics." },
      { title: "Document", body: "Update diagrams, IP records and runbooks, and back up configurations." },
    ],
  },
  contact: {
    eyebrow: "Get in touch",
    /** "\n" marks a line break. */
    title: [["Let's build \nsomething "], ["secure", "serif"]] as Segment[],
    body: "Open to network and network security engineering roles. Reach out about a role or a network you're working on.",
    orb: ["Say", "hello ↗"],
    ring: "• OPEN TO NEW ROLES • NETWORKING • SECURITY • MONITORING ",
    links: [
      { label: "WhatsApp ↗", href: contact.whatsapp, external: true },
      { label: contact.phone, href: contact.phoneHref },
      { label: contact.email, href: `mailto:${contact.email}` },
      { label: "GitHub ↗", href: contact.github, external: true },
      { label: "LinkedIn ↗", href: contact.linkedin, external: true },
    ] as { label: string; href: string; external?: boolean }[],
  },
};

/* Troubleshooting playbooks: homepage teaser + /troubleshooting page. */
export type Incident = { id: "link-flap" | "packet-loss" | "tunnel-down"; title: string; summary: string; symptom: string; checks: string; lesson: string };

export const incidents: Incident[] = [
  {
    id: "link-flap",
    title: "A link keeps flapping",
    summary: "Read the logs for a pattern, then rule out the physical layer before touching configuration.",
    symptom: "An interface goes up and down repeatedly, and routing neighbours or users behind it drop with it.",
    checks: "Line up the Syslog timestamps, check interface error counters, speed and duplex on both ends, then swap the cable, transceiver or port one at a time. If the link is stable but the neighbour is not, move to STP, EtherChannel and routing timers.",
    lesson: "Change one thing at a time, so you know which change fixed it.",
  },
  {
    id: "packet-loss",
    title: "Users report packet loss",
    summary: "Find the hop where loss starts, then look at utilisation, errors and a capture.",
    symptom: "Applications are slow or time out, although every device still shows as up.",
    checks: "Ping and traceroute from both directions to find where loss begins, compare interface utilisation and drops with the usual baseline, check for MTU and duplex mismatches, and capture in Wireshark to confirm retransmissions.",
    lesson: "“Up” is not the same as healthy. Keep a baseline so you can tell the difference.",
  },
  {
    id: "tunnel-down",
    title: "A VPN tunnel will not come up",
    summary: "Work up the stack: reachability, then IKE, then IPsec, then routing through the tunnel.",
    symptom: "Sites lose connectivity to each other while each site still reaches the internet.",
    checks: "Confirm the peers can reach each other, compare IKE proposals and pre-shared keys, check the transform set and interesting-traffic ACL, make sure NAT is not translating tunnel traffic, then verify the GRE interface and OSPF adjacency.",
    lesson: "Checking the phases in order shows which layer failed instead of guessing.",
  },
];

/* "Approach" detail pages: /networking, /monitoring, /security. */
export type Approach = {
  title: string;
  description: string;
  intro: string;
  flow: Flow;
  cards: { title: string; description: string }[];
  checklist: string[];
};

export const approaches = {
  networking: {
    title: "Routing & VPN",
    description: "How Abhishek Pawar approaches segmentation, routing, redundancy and site-to-site VPNs.",
    intro: "I start with a clear addressing and VLAN plan, route between segments, add redundancy where an outage would hurt, and encrypt whatever crosses a network I don’t control.",
    flow: {
      n: [
        ["vl", "VLAN segments", 0, 0, "ext", "Separate users, servers and management."],
        ["rt", "Inter-VLAN routing", 1, 0, "core", "Controlled routing between segments."],
        ["ha", "HSRP gateway", 2, 0, "", "A standby gateway takes over if the active one fails."],
        ["os", "OSPF", 3, 0, "core", "Shares routes and reconverges after a change."],
        ["tn", "GRE over IPsec", 3, 1, "", "Carries routing between sites inside an encrypted tunnel."],
        ["br", "Branch site", 2, 1, "ext", "The remote end of the tunnel."],
      ],
      e: [["vl", "rt"], ["rt", "ha"], ["ha", "os"], ["os", "tn"], ["tn", "br"]],
    },
    cards: [
      { title: "Segment first", description: "VLANs keep broadcast traffic small and give access rules a clear place to apply." },
      { title: "Plan for failure", description: "HSRP protects the gateway and EtherChannel protects the uplink. Test both by pulling them." },
      { title: "GRE with IPsec", description: "GRE carries routing protocols; IPsec encrypts them. Each does one job." },
      { title: "Keep records current", description: "Diagrams and IP address records save time in every later fault." },
    ],
    checklist: ["Every subnet is documented and does not overlap.", "OSPF neighbours are up on both sides of each link.", "Failover has been tested, not just configured.", "Configurations are saved and backed up."],
  },
  monitoring: {
    title: "Monitoring & Operations",
    description: "How Abhishek Pawar approaches network monitoring, alert triage and change management.",
    intro: "Monitoring should tell me about a problem before a user does. I use Cisco DNA Center, SolarWinds, SNMP and Syslog, and treat every change as something that may need rolling back.",
    flow: {
      n: [
        ["dv", "Devices", 0, 0, "ext", "Routers, switches and gateways."],
        ["co", "SNMP & Syslog", 1, 0, "core", "Metrics and events from each device."],
        ["al", "Alerts", 2, 0, "core", "Thresholds for down links and high utilisation."],
        ["tr", "Triage", 3, 0, "", "Work out impact and priority."],
        ["ch", "Planned change", 3, 1, "", "Backed up, approved and scheduled."],
        ["vf", "Verify", 2, 1, "", "Confirm the device and its neighbours are healthy."],
        ["rb", "Runbook", 1, 1, "ext", "Record the cause and the fix."],
      ],
      e: [["dv", "co"], ["co", "al"], ["al", "tr"], ["tr", "ch"], ["ch", "vf"], ["vf", "rb"]],
    },
    cards: [
      { title: "What I watch", description: "Availability, latency, bandwidth use and device health." },
      { title: "Back up before changing", description: "A saved configuration makes rollback a short step." },
      { title: "Upgrades", description: "IOS upgrades and planned changes go through change management, with a way back." },
      { title: "Escalate well", description: "Send what was seen, what was checked and what was ruled out." },
    ],
    checklist: ["A current configuration backup exists.", "The change window and rollback steps are agreed.", "Alerts are checked before and after the change.", "Records and diagrams reflect the new state."],
  },
  security: {
    title: "Security & Access",
    description: "How Abhishek Pawar approaches firewall administration, ACLs and VPN access.",
    intro: "Allow what the business needs, deny the rest, and be able to explain every rule. I’m Fortinet FCA certified and have practical exposure to Netskope VPN and Check Point Firewall.",
    flow: {
      n: [
        ["us", "Users & sites", 0, 0, "ext", "Office, branch and remote users."],
        ["vp", "VPN access", 1, 0, "core", "IPsec or Netskope for remote connectivity."],
        ["fw", "Firewall policy", 2, 0, "core", "Permits only the traffic that is needed."],
        ["ac", "ACLs", 3, 0, "", "Filters between internal segments."],
        ["rs", "Internal services", 3, 1, "ext", "What the rules protect."],
        ["lg", "Logs", 2, 1, "", "Evidence for troubleshooting and review."],
      ],
      e: [["us", "vp"], ["vp", "fw"], ["fw", "ac"], ["ac", "rs"], ["fw", "lg"]],
    },
    cards: [
      { title: "Least access", description: "Start closed and open the specific source, destination and port required." },
      { title: "Rule order matters", description: "Put specific rules above general ones and review what never matches." },
      { title: "Remote access", description: "Encrypt the connection and limit what a connected user can reach." },
      { title: "Read the logs", description: "A denied entry often explains a fault faster than guessing." },
    ],
    checklist: ["Each rule has a purpose and an owner.", "No broad any-to-any permit is left behind.", "NAT does not expose more than intended.", "Changes are logged and backed up."],
  },
} satisfies Record<string, Approach>;
