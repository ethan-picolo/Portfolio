/**
 * Contenu du portfolio (FR / EN).
 * Pour modifier un texte du site, il suffit d'éditer ce fichier.
 */

export type Lang = "fr" | "en";
export type Localized = { fr: string; en: string };
/** Une valeur identique dans les deux langues, ou traduite. */
export type MaybeLocalized = string | Localized;

export const contact = {
  email: "ethan.picolo@outlook.com",
  linkedin: "https://www.linkedin.com/in/ethan-picolo",
  calendly: "https://calendly.com/ethan-picolo/30min",
  // CV servi depuis public/ (version sans numéro de téléphone)
  cv: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/cv/CV_Ethan_Picolo.pdf`,
};

export const nav = {
  menu: { fr: "Menu", en: "Menu" },
  close: { fr: "Fermer", en: "Close" },
  switchTo: { fr: "English", en: "Français" },
  links: [
    { id: "internship", label: { fr: "Stage SPIE", en: "SPIE internship" } },
    { id: "projects", label: { fr: "ComplianceZen", en: "ComplianceZen" } },
    { id: "skills", label: { fr: "Compétences", en: "Skills" } },
    { id: "path", label: { fr: "Formation", en: "Education" } },
    { id: "contact", label: { fr: "Contact", en: "Contact" } },
  ],
};

export const hero = {
  name: "Ethan Picolo.",
  pitch: {
    fr: "Étudiant en cybersécurité et réseaux à l’EFREI.",
    en: "Cybersecurity and networks student at EFREI, Paris.",
  },
  search: {
    fr: "Je cherche un stage du 7 juin au 16 juillet 2027, puis une alternance à partir de septembre 2027, en Île‑de‑France.",
    en: "I’m looking for an internship from 7 June to 16 July 2027, then a work-study position from September 2027, in the Paris region.",
  },
  contactCta: { fr: "Me contacter", en: "Get in touch" },
  cvCta: { fr: "Télécharger mon CV", en: "Download my CV (in French)" },
  photoAlt: { fr: "Portrait d’Ethan Picolo", en: "Portrait of Ethan Picolo" },
};

export const internship = {
  title: { fr: "Mon stage chez SPIE France.", en: "My internship at SPIE France." },
  intro: {
    fr: "De fin avril à juin 2026, à Cergy, dans l’équipe SecOps qui travaille avec le SOC.",
    en: "Late April to June 2026, in Cergy, on the SecOps team that works with the SOC.",
  },
  tasks: [
    {
      title: { fr: "Mails suspects", en: "Suspicious emails" },
      text: {
        fr: "Je lisais les en-têtes (SPF, DKIM, routage), j’ouvrais les liens et les pièces jointes en environnement isolé, puis je rendais un verdict et mettais en quarantaine si besoin.",
        en: "I read the headers (SPF, DKIM, routing), opened links and attachments in an isolated environment, then gave a verdict and quarantined the email if needed.",
      },
    },
    {
      title: { fr: "Alertes EDR et SIEM", en: "EDR and SIEM alerts" },
      text: {
        fr: "Je remontais la chaîne d’exécution, vérifiais les hash et croisais les IOC pour savoir si d’autres postes étaient touchés. Mes outils : SEKOIA.IO, VirusTotal, Joe Sandbox et URLScan.io.",
        en: "I traced the execution chain, checked hashes and cross-referenced IOCs to find out whether other machines were affected. My tools: SEKOIA.IO, VirusTotal, Joe Sandbox and URLScan.io.",
      },
    },
    {
      title: { fr: "Incidents", en: "Incidents" },
      text: {
        fr: "J’isolais le poste, je notais les IOC et la chronologie, puis je transmettais le dossier à l’équipe de remédiation.",
        en: "I isolated the machine, wrote down the IOCs and the timeline, then handed the case over to the remediation team.",
      },
    },
    {
      title: { fr: "Droits d’accès", en: "Access rights" },
      text: {
        fr: "J’ai audité les connexions VPN de tiers et les demandes de droits administrateur, en appliquant le moindre privilège.",
        en: "I audited third-party VPN connections and requests for admin rights, following least privilege.",
      },
    },
    {
      title: { fr: "Serveur Windows", en: "Windows server" },
      text: {
        fr: "J’ai installé un serveur physique sous Windows Server : RAID, IPAM, jonction à l’Active Directory. J’ai aussi participé à la supervision et aux sauvegardes.",
        en: "I installed a physical Windows Server machine: RAID, IPAM, Active Directory join. I also helped with monitoring and backups.",
      },
    },
  ],
};

export const script = {
  title: {
    fr: "Trier les vulnérabilités prenait des heures. J’ai écrit un script.",
    en: "Sorting vulnerabilities took hours. I wrote a script.",
  },
  text: {
    fr: "Pendant le stage, j’ai développé seul un outil en Python. Il part d’une liste de CVE, récupère les scores CVSS auprès du NVD et EPSS auprès de FIRST, puis sort un fichier Excel classé par priorité. Les requêtes tournent en parallèle et les réponses restent en cache. Le même travail prend maintenant quelques minutes.",
    en: "During the internship I built a Python tool on my own. It starts from a list of CVEs, fetches CVSS scores from the NVD and EPSS scores from FIRST, then outputs an Excel file sorted by priority. Requests run in parallel and responses are cached. The same job now takes a few minutes.",
  },
  note: {
    fr: "Le code n’est pas public.",
    en: "The code isn’t public.",
  },
};

export const compliance = {
  title: "ComplianceZen.",
  subtitle: {
    fr: "Mon projet perso : aider les petites entreprises à s’y retrouver dans le RGPD.",
    en: "My side project: helping small businesses make sense of GDPR.",
  },
  text: {
    fr: "Une TPE doit tenir un registre, publier une politique de confidentialité, gérer ses cookies, et elle n’a en général ni juriste ni DPO. ComplianceZen pose des questions simples, puis prépare les documents et la liste de ce qui reste à faire. Je m’occupe de tout, de l’interface à la base de données. Le projet est encore en développement.",
    en: "A small business has to keep a processing register, publish a privacy policy and handle cookies, usually without a lawyer or a DPO. ComplianceZen asks simple questions, then prepares the documents and a list of what’s left to do. I handle all of it, from the interface to the database. It’s still in development.",
  },
  tabsLabel: { fr: "Écrans de ComplianceZen", en: "ComplianceZen screens" },
  screens: [
    {
      key: "landing",
      tab: { fr: "Accueil", en: "Home" },
      caption: { fr: "La page d’accueil du site.", en: "The website’s home page." },
    },
    {
      key: "features",
      tab: { fr: "Diagnostic", en: "Assessment" },
      caption: {
        fr: "Un questionnaire en quatre étapes, avec un score sur 100 à la fin.",
        en: "A four-step questionnaire that ends with a score out of 100.",
      },
    },
    {
      key: "dashboard",
      tab: { fr: "Tableau de bord", en: "Dashboard" },
      caption: { fr: "Le score, les actions prioritaires et les documents.", en: "The score, the priority actions and the documents." },
    },
    {
      key: "actions",
      tab: { fr: "Plan d’action", en: "Action plan" },
      caption: {
        fr: "Ce qu’il reste à corriger, du plus urgent au moins urgent.",
        en: "What’s left to fix, most urgent first.",
      },
    },
    {
      key: "scanner",
      tab: { fr: "Scanner", en: "Scanner" },
      caption: {
        fr: "Une analyse rapide d’un site : politique, cookies, HTTPS, traceurs.",
        en: "A quick check of a website: policy, cookies, HTTPS, trackers.",
      },
    },
  ],
  stackLabel: { fr: "Développé avec", en: "Built with" },
  stack: "Next.js, React, TypeScript, Tailwind CSS, NestJS, Prisma, PostgreSQL, Stripe, Docker",
};

export const skills: { title: Localized; rows: { label: Localized; value: Localized }[] } = {
  title: { fr: "Compétences.", en: "Skills." },
  rows: [
    {
      label: { fr: "Sécurité", en: "Security" },
      value: {
        fr: "EDR, SIEM/XDR, analyse de phishing et de malware, réponse à incident, gestion des vulnérabilités",
        en: "EDR, SIEM/XDR, phishing and malware analysis, incident response, vulnerability management",
      },
    },
    {
      label: { fr: "Systèmes", en: "Systems" },
      value: {
        fr: "Windows, Windows Server, Active Directory, Linux, VMware, VirtualBox",
        en: "Windows, Windows Server, Active Directory, Linux, VMware, VirtualBox",
      },
    },
    {
      label: { fr: "Développement", en: "Programming" },
      value: {
        fr: "Python et SQL surtout. Des bases en C, PHP et HTML",
        en: "Mostly Python and SQL. Some C, PHP and HTML",
      },
    },
    {
      label: { fr: "Outils", en: "Tools" },
      value: { fr: "Git, Docker, MySQL, Claude Code", en: "Git, Docker, MySQL, Claude Code" },
    },
  ],
};

export const path = {
  title: { fr: "Formation.", en: "Education." },
  items: [
    {
      period: { fr: "Depuis 2025", en: "Since 2025" },
      name: { fr: "Bachelor Cybersécurité et Réseaux", en: "Bachelor in Cybersecurity and Networks" },
      detail: { fr: "EFREI Paris-Panthéon-Assas, 2ᵉ année", en: "EFREI Paris-Panthéon-Assas, 2nd year" },
    },
    {
      period: { fr: "2022 – 2025", en: "2022 – 2025" },
      name: { fr: "Bac général, spécialités NSI et maths", en: "French Baccalauréat, computer science and maths" },
      detail: "Lycée Louis Armand",
    },
    {
      period: { fr: "Déc. 2021", en: "Dec 2021" },
      name: { fr: "Stage de découverte", en: "Work-experience placement" },
      detail: { fr: "SPIE ICS, Malakoff", en: "SPIE ICS, Malakoff" },
    },
  ],
  certTitle: { fr: "Certifications", en: "Certifications" },
  certs: [
    {
      issuer: "Cisco",
      names: "Endpoint Security, Network Defense, Cyber Threat Management, Networking Basics, Introduction à la Cybersécurité, Python Essentials 1",
    },
    { issuer: "Anthropic", names: "Claude Platform 101, Claude Code 101, Claude 101" },
    { issuer: "IBM", names: "AI Fundamentals" },
  ] as { issuer: string; names: string }[],
};

export const contactSection = {
  title: { fr: "On en parle ?", en: "Want to talk?" },
  text: {
    fr: "Pour un stage, une alternance (2 semaines en entreprise, 1 semaine à l’école) ou un petit projet de script ou de site web, le plus simple est de m’écrire.",
    en: "For an internship, a work-study position (2 weeks at work, 1 week at school) or a small scripting or web project, email is easiest.",
  },
  call: { fr: "Réserver un appel de 30 min", en: "Book a 30-minute call" },
  linkedin: { fr: "LinkedIn", en: "LinkedIn" },
  cv: { fr: "CV en PDF", en: "CV as PDF (in French)" },
  offline: {
    fr: "Quand je ne suis pas devant un écran : karaté, penchak silat et musculation.",
    en: "Away from the screen: karate, pencak silat and weight training.",
  },
};
