export type ProjectCategory = 'Open Source' | 'Enterprise & AI' | 'Web & API';

export interface ArchitectureStage {
  stage: string;
  detail: string;
}

export interface RowGuardRule {
  id: string;
  code: string;
  severity: 'ERROR' | 'WARNING';
  summary: string;
  sql: string;
  footer: string;
}

export interface SubSystemSpec {
  id: string;
  label: string;
  title: string;
  summary: string;
  stack: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  name: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  clientOrOrg: string;
  roleInProject: string;
  license?: string;
  badgeText?: string;
  tagline: string;
  description: string;
  challenge: string;
  approach: string;
  repoUrl?: string;
  docsUrl?: string;
  githubRepo?: string;
  mavenArtifact?: string;
  installSnippet?: string;
  techStack: string[];
  highlights: string[];
  architectureNodes: ArchitectureStage[];
  featuredInOssHero?: boolean;
}

export interface CommunityRepo {
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  url: string;
  homepageUrl?: string;
  category: 'Java / Spring' | 'Python / Go' | 'Web / Tools';
}

export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export interface EngineeringPrinciple {
  index: string;
  title: string;
  description: string;
  proofLabel: string;
  proofDetail: string;
}

export interface CareerChapter {
  era: string;
  title: string;
  location: string;
  stacks: string[];
  narrative: string;
  insight: string;
}

export interface RoleMetric {
  value: string;
  label: string;
  context: string;
}

export interface ExperienceRole {
  id: string;
  shortLabel: string;
  shortDate: string;
  role: string;
  company: string;
  location: string;
  period: string;
  employmentType: string;
  project?: string;
  summary: string;
  techStack: string[];
  metrics?: RoleMetric[];
  highlights: string[];
  earlyCareerNote?: string;
}

export interface TechItem {
  name: string;
  focus: string;
  usedIn: string[];
}

export interface TechDomain {
  id: string;
  title: string;
  description: string;
  items: TechItem[];
}

export interface TimezoneWindow {
  id: string;
  label: string;
  offset: string;
  timeZone: string;
  overlapWindow: string;
  note: string;
}

export interface ContactPreset {
  id: string;
  label: string;
  subject: string;
  body: string;
}

export const SITE_URL = 'https://xi11a.github.io';

export const PROFILE = {
  name: 'Nivash Chandran',
  handle: 'XI11A',
  monogram: 'NC',
  title: 'Senior Full Stack Software Engineer',
  subtitle: 'Java / Spring Boot / React / AI-RAG & Open-Source Author',
  location: 'Theni, Tamil Nadu, India',
  availability: 'Open to Global Remote (IST / EMEA / EST Overlap)',
  email: 'nivash77.n7@gmail.com',
  phone: '+91 78717 42448',
  officialPortfolioUrl: 'https://nivash.eu.org',
  githubUrl: 'https://github.com/XI11A',
  linkedinUrl: 'https://linkedin.com/in/nivash-c',
  bioShort:
    "I'm Nivash Chandran (XI11A) — a Senior Full Stack Engineer with 4+ years building cloud-native Spring Boot microservices, React & Angular portals, open-source developer tools, and production pgvector RAG assistants.",
  bioLong:
    'Results-driven Full Stack Software Engineer with 4+ years of hands-on software development experience building scalable, cloud-native web applications, open-source developer tools, and production AI integrations. Proficient in Java, Spring Boot, Microservices, React.js, Angular, Node.js, Kotlin, and Python, alongside Retrieval-Augmented Generation (RAG) using OpenAI API and PostgreSQL pgvector. Proven track record delivering enterprise-grade solutions across sports management, HRMS, compliance, and data analytics domains in distributed, agile engineering environments.',
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'CMS College of Science and Commerce, Coimbatore, TN',
    period: 'Jul 2017 – Apr 2020',
  },
} as const;

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: '4+ Yrs',
    label: 'Production Engineering',
    context: 'Java, Spring Boot, React & Cloud-Native Microservices',
  },
  {
    value: '~50%',
    label: 'Faster API Responses',
    context: 'Redis caching across high-traffic Super Kings Academy endpoints',
  },
  {
    value: '~40%',
    label: 'Lower DB Query Load',
    context: 'Distributed caching & refactored SQL execution plans',
  },
  {
    value: '~35%',
    label: 'Fewer Support Tickets',
    context: 'In-app OpenAI + PostgreSQL pgvector RAG assistant',
  },
];

export const ROWGUARD_RULES: RowGuardRule[] = [
  {
    id: 'RG001',
    code: 'UNKNOWN_ENUM_STRING',
    severity: 'ERROR',
    summary: 'Non-null string not matching any enum constant (case-sensitive)',
    sql: "SELECT id, status FROM employees WHERE status IS NOT NULL AND status NOT IN ('ACTIVE', 'ON_LEAVE', 'TERMINATED');",
    footer: 'SET TRANSACTION READ ONLY · Parameterized & Rolled Back',
  },
  {
    id: 'RG003',
    code: 'NULL_IN_PRIMITIVE',
    severity: 'ERROR',
    summary: 'NULL column mapped to a Java primitive field (int, long, boolean)',
    sql: 'SELECT id, retry_count FROM job_executions WHERE retry_count IS NULL;',
    footer: 'Prevents NullPointerException during Hibernate entity hydration',
  },
  {
    id: 'RG005',
    code: 'STRING_EXCEEDS_LENGTH',
    severity: 'WARNING',
    summary: 'String longer than @Column(length = ...) or 255 with --assume-default-length',
    sql: 'SELECT id, char_length(display_name) AS len FROM accounts WHERE char_length(display_name) > 120;',
    footer: 'Catches legacy ETL text truncation & length drift',
  },
  {
    id: 'RG009',
    code: 'INVALID_JSON_SHAPE',
    severity: 'ERROR',
    summary: 'Malformed JSON or mismatched top-level shape on @JdbcTypeCode(SqlTypes.JSON)',
    sql: "SELECT id, metadata FROM audit_events WHERE metadata IS NOT NULL AND jsonb_typeof(metadata::jsonb) <> 'object';",
    footer: 'Supports PostgreSQL JSON/JSONB, MySQL 8+ & MariaDB JSON checks',
  },
  {
    id: 'RG010',
    code: 'ORPHAN_FOREIGN_KEY',
    severity: 'ERROR',
    summary: 'Non-null @ManyToOne / @OneToOne foreign key referencing a missing parent row',
    sql: 'SELECT c.id, c.department_id FROM employees c LEFT JOIN departments p ON c.department_id = p.id WHERE c.department_id IS NOT NULL AND p.id IS NULL;',
    footer: 'Opt-in via --include-opt-in or includeOptInRules(true)',
  },
];

export const ALL_ROWGUARD_RULE_LIST = [
  { id: 'RG001', code: 'UNKNOWN_ENUM_STRING', severity: 'ERROR', desc: 'Non-null string not matching any enum constant (case-sensitive)' },
  { id: 'RG002', code: 'ENUM_ORDINAL_OUT_OF_RANGE', severity: 'ERROR', desc: 'Non-null ordinal < 0 or >= constants.size()' },
  { id: 'RG003', code: 'NULL_IN_PRIMITIVE', severity: 'ERROR', desc: 'NULL column mapped to a Java primitive field' },
  { id: 'RG004', code: 'NULL_IN_NON_NULLABLE', severity: 'WARNING', desc: 'NULL column on non-primitive mapping marked non-nullable' },
  { id: 'RG005', code: 'STRING_EXCEEDS_LENGTH', severity: 'WARNING', desc: 'String longer than @Column(length = ...) or default 255' },
  { id: 'RG006', code: 'NUMERIC_OVERFLOW', severity: 'ERROR', desc: 'Numeric value outside mapped Java byte/short/int/long/float bounds' },
  { id: 'RG007', code: 'INVALID_UUID', severity: 'ERROR', desc: 'Non-null text value not matching canonical UUID format' },
  { id: 'RG008', code: 'INVALID_TEMPORAL_FORMAT', severity: 'ERROR', desc: 'Non-null value unparseable as the mapped Java date/time type' },
  { id: 'RG009', code: 'INVALID_JSON_SHAPE', severity: 'ERROR', desc: 'Malformed JSON or mismatched object/array shape on @JdbcTypeCode' },
  { id: 'RG010', code: 'ORPHAN_FOREIGN_KEY', severity: 'ERROR (opt-in)', desc: 'Non-null @ManyToOne / @OneToOne FK referencing missing parent row' },
] as const;

export const NISTV_SUBSYSTEMS: SubSystemSpec[] = [
  {
    id: 'epg',
    label: 'Virtualized EPG',
    title: 'D-Pad & Touch EPG Paging via Room DB',
    summary:
      'Renders thousands of live IPTV channels at 60fps on low-memory Android TV hardware without inflating the Compose view tree.',
    stack: 'Kotlin 2.0 · Jetpack Compose · Room DB',
  },
  {
    id: 'crypto',
    label: 'AES-256 GCM',
    title: 'Hardware-Backed Android KeyStore Security',
    summary:
      'Encrypts sensitive playlist tokens, Xtream/M3U credentials, and local preferences via Android KeyStore AES-256 GCM.',
    stack: 'Android KeyStore · Jetpack DataStore',
  },
  {
    id: 'nio',
    label: 'NIO Downloader',
    title: 'Multi-Threaded OkHttp + Java NIO FileChannel',
    summary:
      'Parallel chunked VOD downloader with pause/resume state recovery, automatic stream link regeneration, and WorkManager scheduling.',
    stack: 'OkHttp 4.12 · NIO FileChannel · WorkManager',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rowguard-jpa',
    slug: 'rowguard-jpa',
    index: '01',
    name: 'RowGuard JPA',
    subtitle: 'Read-Only JPA/Hibernate Production Row Drift Scanner',
    category: 'Open Source',
    year: '2026',
    clientOrOrg: 'Open Source · XI11A',
    roleInProject: 'Creator & Lead Maintainer',
    license: 'Apache 2.0',
    badgeText: 'Java 21+ · Maven Central',
    tagline:
      'Read-only Java 21+ scanner that validates real PostgreSQL, MySQL, and MariaDB rows against compiled JPA/Hibernate entities before production fails.',
    description:
      'Built a strictly read-only database & entity verification tool (rowguard-core, CLI, JUnit 5 assertions, Maven plugin, and Spring Boot Starter Actuator) that compiles 10 targeted SELECT integrity checks (RG001–RG010) across PostgreSQL, MySQL, and MariaDB to catch drifted enums, nulls in primitive fields, string length overflows, numeric bounds, UUID/temporal/JSON mismatches, and orphan foreign keys.',
    challenge:
      'Schema-drift tools only compare DDL structure to annotations, missing real row-level drift written by legacy scripts—such as removed enum strings, NULL values mapped to Java primitives, oversized strings, or malformed JSON—causing unexpected Hibernate runtime crashes months later.',
    approach:
      'Engineered rowguard-jpa in Java 21+ to push strictly read-only SELECT integrity rules directly into PostgreSQL, MySQL, and MariaDB via SqlGuard, shipping modular bindings for CLI pipelines, JUnit 5 tests (RowGuardAssertions), Maven verify goals, and a Spring Boot Actuator starter with value redaction.',
    repoUrl: 'https://github.com/XI11A/rowguard-jpa',
    docsUrl: 'https://xi11a.github.io/rowguard-jpa/',
    githubRepo: 'XI11A/rowguard-jpa',
    mavenArtifact: 'io.github.xi11a:rowguard-core:2.0.0',
    installSnippet: `<dependency>\n  <groupId>io.github.xi11a</groupId>\n  <artifactId>rowguard-core</artifactId>\n  <version>2.0.0</version>\n</dependency>`,
    techStack: [
      'Java 21+',
      'Hibernate / JPA',
      'Spring Boot Starter',
      'PostgreSQL',
      'MySQL',
      'MariaDB',
      'Docker',
      'GitHub Actions CI & CodeQL',
    ],
    highlights: [
      '10 built-in validation rules (RG001–RG010): enums, primitive nulls, length, numeric bounds, UUID, temporal, JSON shape & orphan FKs',
      'Strictly read-only execution: SET TRANSACTION READ ONLY, SqlGuard SELECT-only validation, always rolls back, zero telemetry',
      'Multi-dialect auto-detection across PostgreSQL 16+, MySQL 8.x+, and MariaDB 11.x+ with Docker Compose seeded demo (18 bad rows / 6 checks)',
      'Ecosystem modules: standalone CLI (--report HTML & --json, --redact-values), rowguard-core Java API, rowguard-junit, rowguard-maven-plugin & /actuator/rowguard',
    ],
    architectureNodes: [
      { stage: '01. Entity Inspector', detail: 'Reads compiled @Entity classes, @Enumerated, @Column & FK metadata' },
      { stage: '02. SqlGuard Builder', detail: 'Generates dialect-aware parameterized SELECT rules (RG001–RG010)' },
      { stage: '03. Read-Only Scan', detail: 'SET TRANSACTION READ ONLY + query timeout against PG / MySQL / MariaDB' },
      { stage: '04. CI & Reports', detail: 'Outputs interactive HTML/JSON reports, JUnit assertions & /actuator/rowguard' },
    ],
    featuredInOssHero: true,
  },
  {
    id: 'sql-insight',
    slug: 'sql-insight',
    index: '02',
    name: 'SQL Insight',
    subtitle: 'Open-Source Spring Boot Observability Starter',
    category: 'Open Source',
    year: '2025 – 2026',
    clientOrOrg: 'Open Source · XI11A',
    roleInProject: 'Creator & Lead Maintainer',
    license: 'MIT',
    badgeText: 'Spring Boot Starter · MIT',
    tagline:
      'Zero-config Spring Boot starter for real-time SQL interception, automated N+1 detection, and sensitive parameter masking.',
    description:
      'Created a zero-configuration Spring Boot starter library (sql-insight-spring-boot-starter) for real-time SQL query interception, automated N+1 and slow-query detection, and automatic parameter masking, paired with a React + Tailwind CSS observability dashboard and GitHub Actions CI.',
    challenge:
      'Hibernate N+1 regressions and unmasked SQL parameters frequently slip past unit tests into staging and production, while heavyweight APM agents add configuration overhead to lightweight microservices.',
    approach:
      'Designed sql-insight-spring-boot-starter with Spring Boot auto-configuration, custom developer annotations (@QueryTrace, @QueryLabel, @SlowQueryAlert, @DisableQueryTracking), a non-invasive JDBC proxy interceptor that masks sensitive parameters automatically, and a clean React + Tailwind observability UI served at /sql-insight.',
    repoUrl: 'https://github.com/XI11A/sql-insight',
    githubRepo: 'XI11A/sql-insight',
    mavenArtifact: 'io.github.xi11a:sql-insight-spring-boot-starter:1.0.0',
    installSnippet: `<dependency>\n  <groupId>io.github.xi11a</groupId>\n  <artifactId>sql-insight-spring-boot-starter</artifactId>\n  <version>1.0.0</version>\n</dependency>`,
    techStack: ['Java', 'Spring Boot Starter', 'JDBC / AOP', 'React', 'Tailwind CSS', 'GitHub Actions CI'],
    highlights: [
      'Zero-configuration auto-wiring via sql-insight-spring-boot-starter at /sql-insight',
      'Custom annotations: @QueryTrace, @QueryLabel, @SlowQueryAlert, @DisableQueryTracking',
      'Real-time N+1 query pattern & slow-query threshold detection',
      'Automatic PII/sensitive SQL parameter masking before log or UI emission',
      'Dedicated React + Tailwind CSS observability dashboard with CI verification',
    ],
    architectureNodes: [
      { stage: '01. Annotation & AOP', detail: '@QueryTrace / @QueryLabel binds request span context' },
      { stage: '02. JDBC Interceptor', detail: 'Captures execution time, SQL AST & masks bind params' },
      { stage: '03. Pattern Analyzer', detail: 'Detects N+1 loops and @SlowQueryAlert violations' },
      { stage: '04. Observability UI', detail: 'Streams trace spans to React + Tailwind dashboard' },
    ],
    featuredInOssHero: true,
  },
  {
    id: 'nistv',
    slug: 'nistv',
    index: '03',
    name: 'NisTV',
    subtitle: 'Native Android & Android TV Streaming Engine',
    category: 'Open Source',
    year: '2025 – 2026',
    clientOrOrg: 'Open Source · XI11A',
    roleInProject: 'Creator & Mobile/Web Architect',
    badgeText: 'Kotlin 2.0 · Android TV',
    tagline:
      'Native Kotlin 2.0 & Jetpack Compose IPTV/VOD streaming app with Media3, AES-256 GCM KeyStore security, and a React + Vite portal.',
    description:
      'Built a native Android & Android TV IPTV/VOD streaming application from scratch using Kotlin 2.0, Jetpack Compose, AndroidX Media3 (ExoPlayer), Room DB (v1–v8 migrations), and AES-256 GCM KeyStore encryption, featuring a virtualized EPG guide, multi-threaded chunked downloader, PiP/MediaSession playback, and a React + Vite web portal.',
    challenge:
      'Existing IPTV clients suffered from laggy large-playlist EPG rendering on low-memory Android TV hardware, plaintext credential storage, and unreliable single-thread VOD downloads.',
    approach:
      'Engineered a virtualized EPG grid in Jetpack Compose tuned for D-pad focus navigation, encrypted sensitive user data with hardware-backed AES-256 GCM via Android KeyStore, built a multi-threaded chunked downloader with OkHttp and Java NIO FileChannel, and paired it with a React + Vite web companion.',
    repoUrl: 'https://github.com/XI11A/NisTV',
    githubRepo: 'XI11A/NisTV',
    installSnippet: `git clone https://github.com/XI11A/NisTV.git\nexport TMDB_API_KEY="your_tmdb_key"\n./gradlew assembleDebug`,
    techStack: [
      'Kotlin 2.0',
      'Jetpack Compose',
      'AndroidX Media3 (ExoPlayer)',
      'Room DB',
      'AES-256 GCM KeyStore',
      'OkHttp + NIO FileChannel',
      'React + Vite',
    ],
    highlights: [
      'Virtualized Electronic Program Guide (EPG) built for 60fps D-pad TV navigation & touch',
      'Multi-threaded chunked downloader engineered with OkHttp + Java NIO FileChannel',
      'Hardware-backed AES-256 GCM Android KeyStore encryption for credentials & playlists',
      'Picture-in-Picture (PiP) & MediaSession playback controls + React + Vite web portal',
    ],
    architectureNodes: [
      { stage: '01. KeyStore Security', detail: 'AES-256 GCM encrypted storage via Android KeyStore' },
      { stage: '02. Chunked Engine', detail: 'Multi-threaded OkHttp + NIO FileChannel downloader' },
      { stage: '03. Media3 Playback', detail: 'ExoPlayer + PiP + MediaSession + Virtualized EPG' },
      { stage: '04. Web Companion', detail: 'React + Vite portal backed by local sync & distribution hub' },
    ],
    featuredInOssHero: true,
  },
  {
    id: 'wiki-api',
    slug: 'wiki-api',
    index: '04',
    name: 'Wiki-API',
    subtitle: 'Lightweight Python Flask Data Wrapper',
    category: 'Open Source',
    year: '2022 – 2023',
    clientOrOrg: 'Open Source · XI11A',
    roleInProject: 'Creator & Backend Developer',
    badgeText: 'Python · Flask REST',
    tagline:
      'Lightweight Python Flask REST API wrapping Wikipedia for clean, structured external application integration.',
    description:
      'Developed a lightweight Python Flask REST API wrapping the Wikipedia library for clean, structured JSON data retrieval without requiring direct article URLs—ideal for bots, scripts, and microservice integrations.',
    challenge:
      'External apps and scripts often need predictable JSON payloads from Wikipedia without bundling heavy scraping or parsing logic.',
    approach:
      'Built a minimal, resilient Flask REST wrapper that normalizes Wikipedia topics, summaries, and disambiguation responses into clean JSON contracts at GET /api?query=<topic>.',
    repoUrl: 'https://github.com/XI11A/Wiki-API',
    docsUrl: 'https://wiki.xi11a.eu.org/',
    githubRepo: 'XI11A/Wiki-API',
    installSnippet: `git clone https://github.com/XI11A/Wiki-API.git\npip3 install -r requirements.txt\npython3 app.py`,
    techStack: ['Python', 'Flask', 'RESTful APIs', 'Wikipedia API', 'JSON'],
    highlights: [
      'Clean GET /api?query=<topic> endpoint transforming wiki entries into structured JSON',
      'Lightweight Flask footprint ideal for rapid microservice or bot consumption',
      'Error-handled query resolution for external app integrations',
    ],
    architectureNodes: [
      { stage: '01. HTTP Request', detail: 'Query parameters validated by Flask router' },
      { stage: '02. Wiki Adapter', detail: 'Fetches & normalizes title, summary & canonical URL' },
      { stage: '03. JSON Contract', detail: 'Returns clean structured payload for external clients' },
    ],
  },
  {
    id: 'super-kings-academy',
    slug: 'super-kings-academy',
    index: '05',
    name: 'Super Kings Academy',
    subtitle: 'AI-RAG Assistant & High-Traffic Sports Platform',
    category: 'Enterprise & AI',
    year: '2025 – 2026',
    clientOrOrg: 'Chennai Super Kings · Prodian Infotech',
    roleInProject: 'Senior Software Engineer',
    tagline:
      'Production OpenAI + PostgreSQL pgvector RAG assistant and Redis-accelerated platform for Chennai Super Kings Academy.',
    description:
      'Led backend architecture, AI-RAG integration, distributed Redis caching, and multi-portal UI engineering for Chennai Super Kings Academy—cutting repetitive support tickets by ~35%, reducing DB query load by ~40%, and accelerating API responses by ~50%.',
    challenge:
      'High-traffic academy enrollment windows strained database read capacity while new players and admins repeatedly filed support tickets for workflow and schedule guidance.',
    approach:
      'Built an in-app RAG assistant combining OpenAI embeddings with PostgreSQL pgvector cosine similarity retrieval, deployed Redis caching for hot registration/schedule endpoints, and hardened secrets with a JKS-based Secret Manager.',
    techStack: ['Java', 'Spring Boot', 'OpenAI API', 'PostgreSQL pgvector', 'Redis', 'Angular', 'MySQL', 'JKS Secret Manager', 'Mailgun'],
    highlights: [
      '~35% reduction in repetitive support tickets via OpenAI + PostgreSQL pgvector RAG assistant',
      '~40% drop in primary DB query load and ~50% faster API response times via Redis caching',
      'Scalable Spring Boot REST APIs for player registrations & batch scheduling',
      'JKS-based Secret Manager & Mailgun transactional notifications across Angular portals',
    ],
    architectureNodes: [
      { stage: '01. Query & Auth', detail: 'Angular admin & player portals routed via Spring Boot APIs' },
      { stage: '02. Redis Cache', detail: 'Hot batch & registration reads served with ~50% lower latency' },
      { stage: '03. pgvector RAG', detail: 'OpenAI embeddings + PostgreSQL pgvector top-K grounding' },
      { stage: '04. Secret & Mail', detail: 'JKS Secret Manager credentials + Mailgun notifications' },
    ],
  },
  {
    id: 'trucovenant',
    slug: 'trucovenant',
    index: '06',
    name: 'TruCovenant',
    subtitle: 'Event-Driven Compliance Microservices',
    category: 'Enterprise & AI',
    year: '2024 – 2025',
    clientOrOrg: 'TruGreen Platform · GK Technologies',
    roleInProject: 'Senior Software Engineer (Contract)',
    tagline:
      'Cloud-native renewable energy compliance module powered by Apache Kafka, hybrid PostgreSQL/MongoDB storage, and Kubernetes.',
    description:
      'Cloud-native enterprise compliance management module serving renewable energy stakeholders. Decoupled regulatory reporting pipelines using Apache Kafka, hybrid structured/unstructured databases, and zero-downtime Kubernetes deployments.',
    challenge:
      'Renewable energy compliance workflows required strict relational auditability alongside flexible ingestion of unstructured regulatory filings, without cascading failures during peak reporting windows.',
    approach:
      'Separated synchronous intake from heavy regulatory reporting via Apache Kafka event pipelines, paired PostgreSQL (structured compliance records) with MongoDB (unstructured documents), and orchestrated Dockerized Spring Boot services on Kubernetes.',
    techStack: ['Java', 'Spring Boot', 'Hibernate', 'Apache Kafka', 'PostgreSQL', 'MongoDB', 'Docker', 'Kubernetes'],
    highlights: [
      'Asynchronous Kafka pipelines improving fault tolerance across reporting workflows',
      'Hybrid persistence: PostgreSQL for compliance records + MongoDB for regulatory docs',
      'Containerized multi-service orchestration on Kubernetes for zero-downtime scaling',
    ],
    architectureNodes: [
      { stage: '01. API Gateway', detail: 'Spring Boot REST services for compliance intake' },
      { stage: '02. Kafka Broker', detail: 'Async event streams decoupling regulatory pipelines' },
      { stage: '03. Hybrid Storage', detail: 'PostgreSQL relational state + MongoDB doc store' },
      { stage: '04. K8s Runtime', detail: 'Dockerized pods with zero-downtime rolling updates' },
    ],
  },
  {
    id: 'nexttrend',
    slug: 'nexttrend',
    index: '07',
    name: 'NT – NextTrend',
    subtitle: 'Conversational Social Web Platform',
    category: 'Web & API',
    year: '2024',
    clientOrOrg: 'Personal Product Engineering',
    roleInProject: 'Full Stack Developer',
    tagline:
      'Enhanced Threads-style social web application built with Next.js and Node.js with custom interactive features.',
    description:
      'Built an enhanced Threads-style social web application using Next.js and Node.js with custom interactive features, real-time feed ergonomics, and backend optimizations.',
    challenge:
      'Delivering low-latency nested thread conversations and snappy UI feedback without sacrificing SSR initial page performance.',
    approach:
      'Combined Next.js server rendering with optimized Node.js feed endpoints and responsive client-side optimistic interactions.',
    techStack: ['Next.js', 'Node.js', 'React', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Threads-inspired conversational feed & nested thread interactions',
      'Server-rendered Next.js routes paired with optimized Node.js backend handlers',
      'Custom interactive engagement controls and responsive mobile-first layout',
    ],
    architectureNodes: [
      { stage: '01. Next.js SSR', detail: 'Fast initial feed hydration & SEO-ready routes' },
      { stage: '02. Node.js API', detail: 'Optimized thread mutations & feed pagination' },
      { stage: '03. Interactive UI', detail: 'Real-time optimistic updates & nested replies' },
    ],
  },
];

export const COMMUNITY_REPOS: CommunityRepo[] = [
  {
    name: 'ig-live',
    description: 'Stream live video broadcasts to Instagram using the RTMP protocol with Node.js tooling.',
    language: 'JavaScript',
    stars: 9,
    forks: 1,
    url: 'https://github.com/XI11A/ig-live',
    category: 'Web / Tools',
  },
  {
    name: 'proxy-server-heroku',
    description: 'Lightweight Go HTTP reverse proxy server tuned for cloud PaaS deployments.',
    language: 'Go',
    stars: 3,
    forks: 8,
    url: 'https://github.com/XI11A/proxy-server-heroku',
    category: 'Python / Go',
  },
  {
    name: 'URL-Video-Player',
    description: 'Stream direct video URLs with a customized Plyr media interface built for static hosting.',
    language: 'HTML / JS',
    stars: 2,
    forks: 3,
    url: 'https://github.com/XI11A/URL-Video-Player',
    homepageUrl: 'https://urlvideo.nivash.me',
    category: 'Web / Tools',
  },
  {
    name: 'Spring-API-Gateway',
    description: 'Spring Cloud API Gateway routing & edge-filter starter for distributed Java microservices.',
    language: 'Java',
    stars: 0,
    forks: 0,
    url: 'https://github.com/XI11A/Spring-API-Gateway',
    category: 'Java / Spring',
  },
  {
    name: 'Spring-Service-Registry',
    description: 'Eureka service discovery registry paired with Spring-API-Gateway for microservice topologies.',
    language: 'Java',
    stars: 0,
    forks: 0,
    url: 'https://github.com/XI11A/Spring-Service-Registry',
    category: 'Java / Spring',
  },
  {
    name: 'Prometheus-Dash & Grafana-Dash',
    description: 'Containerized Prometheus scraping and Grafana dashboard setups for JVM & service telemetry.',
    language: 'Dockerfile',
    stars: 0,
    forks: 0,
    url: 'https://github.com/XI11A/Prometheus-Dash',
    category: 'Java / Spring',
  },
  {
    name: 'XI11A-ChatAI',
    description: 'Conversational web client powered by the OpenAI API with clean streaming prompt UX.',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    url: 'https://github.com/XI11A/XI11A-ChatAI',
    category: 'Web / Tools',
  },
  {
    name: 'CRUD-API',
    description: 'Reference Spring Boot + JPA + MySQL RESTful service implementing clean CRUD & validation patterns.',
    language: 'Java',
    stars: 0,
    forks: 0,
    url: 'https://github.com/XI11A/CRUD-API',
    category: 'Java / Spring',
  },
];

export const ENGINEERING_PRINCIPLES: EngineeringPrinciple[] = [
  {
    index: '01',
    title: 'Observability Before Optimization',
    description:
      'You cannot tune what you cannot trace. Whether building open-source Spring Boot starters like SQL Insight or refactoring HRMS queries, every optimization starts with real telemetry and masked query visibility.',
    proofLabel: 'PRODUCTION PROOF // SQL INSIGHT & ROWGUARD',
    proofDetail:
      'Built sql-insight-spring-boot-starter (@QueryTrace, N+1 detection, PII masking) and rowguard-jpa (RG001–RG010 read-only entity/row scanner) + ~30% faster HRMS modules.',
  },
  {
    index: '02',
    title: 'Grounded AI in Production',
    description:
      'AI features earn their keep when they solve real operational friction. Pairing OpenAI embeddings with PostgreSQL pgvector and Redis caching turns unstructured FAQs into fast, auditable workflows.',
    proofLabel: 'PRODUCTION PROOF // AI-RAG',
    proofDetail:
      'Super Kings Academy RAG assistant (OpenAI + PostgreSQL pgvector) cut repetitive support tickets by ~35% while Redis trimmed DB load ~40%.',
  },
  {
    index: '03',
    title: 'Full-Spectrum Ownership',
    description:
      'From Kubernetes Helm deployments and Kafka pipelines to Jetpack Compose Android TV interfaces and React portals, great software happens when backend rigor meets tactile frontend craft.',
    proofLabel: 'PRODUCTION PROOF // END-TO-END',
    proofDetail:
      'Delivered TruCovenant Kafka/Kubernetes microservices, NisTV Kotlin 2.0 + Media3 + AES-256 GCM streaming, and 7+ full-stack apps at Cloud Destinations.',
  },
];

export const CAREER_CHAPTERS: CareerChapter[] = [
  {
    era: '2017 – 2020',
    title: 'Foundations in Computer Applications',
    location: 'Coimbatore, TN',
    stacks: ['Java', 'SQL', 'HTML5', 'CSS3'],
    narrative:
      'Earned a Bachelor of Computer Applications (BCA) at CMS College of Science and Commerce, building the algorithmic and database fundamentals that still underpin my SQL and distributed systems work today.',
    insight:
      'Relational modeling, data structures, and core CS fundamentals formed the lens I still use when profiling JDBC query plans.',
  },
  {
    era: '2021 – 2022',
    title: 'Operational Grit to Software Engineering',
    location: 'Chennai, TN',
    stacks: ['Java', 'Spring Boot', 'MySQL'],
    narrative:
      "Started in high-discipline operational roles—Junior Relationship Officer at Quess Corp / Axis Bank and Medical Coder at Cognizant—before transitioning directly into Cognizant's Software Analyst Trainee track to write enterprise Java and Spring Boot APIs.",
    insight:
      'Pivoted from non-software operations into enterprise Java & Spring Boot by treating clean OOP and code reviews as daily craft.',
  },
  {
    era: '2022 – 2024',
    title: 'Two Promotions in 18 Months',
    location: 'Cloud Destinations Infotech, Coimbatore',
    stacks: ['Java', 'Spring Boot', 'React.js', 'Angular', 'Python', 'OpenAI API'],
    narrative:
      'Progressed rapidly from Trainee to Associate to Software Engineer, delivering 7+ client and internal products—including Dolby DPAS analytics, an OpenAI-powered Amazon SEO automation tool in Python, and WellStack healthcare services.',
    insight:
      "Trainee (Sep '22) → Associate (Dec '22) → Software Engineer (Jun '23) by owning Spring Boot APIs, React/Angular UIs, Power BI & OpenAI automation.",
  },
  {
    era: '2024 – 2026',
    title: 'Senior Full Stack, Distributed Systems & AI-RAG',
    location: 'Chennai & Global Remote',
    stacks: ['Spring Boot', 'Apache Kafka', 'Kubernetes', 'Redis', 'PostgreSQL pgvector', 'Kotlin 2.0'],
    narrative:
      'Architected cloud-native Kafka + Kubernetes compliance pipelines for TruCovenant, scaled enterprise HRMS microservices, and led the Redis-accelerated Super Kings Academy platform with an in-app OpenAI + pgvector RAG assistant—while publishing open-source tools like SQL Insight, RowGuard JPA, and NisTV.',
    insight:
      'Combined enterprise delivery (-50% API latency, -35% support tickets) with open-source craftsmanship (SQL Insight, RowGuard JPA & NisTV).',
  },
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'prodian',
    shortLabel: 'Prodian',
    shortDate: 'Nov 2025',
    role: 'Senior Software Engineer',
    company: 'Prodian Infotech Pvt. Ltd.',
    location: 'Chennai, TN',
    period: 'Nov 2025 – Jun 2026',
    employmentType: 'Full-Time',
    project: 'Super Kings Academy – Sports Training & Management Platform (Chennai Super Kings)',
    summary:
      "Led backend architecture, AI-RAG integration, distributed caching, and multi-portal UI engineering for Chennai Super Kings' flagship academy operations platform.",
    techStack: [
      'Java',
      'Spring Boot',
      'React.js',
      'Angular',
      'MySQL',
      'PostgreSQL (pgvector)',
      'Redis',
      'OpenAI API',
      'Mailgun',
      'JKS Secret Manager',
    ],
    metrics: [
      { value: '~35%', label: 'Support Ticket Reduction', context: 'In-app OpenAI + pgvector RAG assistant for workflows & FAQs' },
      { value: '~40%', label: 'DB Query Load Drop', context: 'Redis caching across high-traffic academy endpoints' },
      { value: '~50%', label: 'API Response Improvement', context: 'Sub-second reads for registrations and batch schedules' },
    ],
    highlights: [
      'Architected and built an in-app RAG (Retrieval-Augmented Generation) assistant using OpenAI API and PostgreSQL pgvector, enabling natural-language queries across workflows and FAQs—reducing user onboarding friction and repetitive support tickets by ~35%.',
      'Implemented Redis caching across high-traffic academy endpoints, reducing primary database query load by ~40% and improving average API response times by ~50%.',
      'Developed scalable Spring Boot RESTful APIs to manage player registrations, batch scheduling, and end-to-end academy operations.',
      'Engineered responsive Angular UI components for admin and player portals, improving cross-device usability and accessibility.',
      'Implemented a JKS-based Secret Manager to enforce secure handling of environment-specific credentials and sensitive API keys, and integrated Mailgun for automated transactional notifications.',
    ],
  },
  {
    id: 'russell-tobin',
    shortLabel: 'Russell',
    shortDate: 'May 2025',
    role: 'Senior Software Engineer (Contract)',
    company: 'Russell Tobin & Associates',
    location: 'Chennai, TN',
    period: 'May 2025 – Oct 2025',
    employmentType: 'Contract',
    project: 'Enterprise Human Resource Management System (HRMS)',
    summary:
      'Delivered end-to-end microservices features across onboarding, payroll, and attendance workflows with measurable query and payload performance gains.',
    techStack: ['Java', 'Spring Boot', 'React.js', 'Microservices', 'RESTful APIs', 'SQL'],
    metrics: [
      { value: '~30%', label: 'Faster Module Latency', context: 'Refactored SQL queries and trimmed API payload overhead' },
      { value: '~25%', label: 'Higher Delivery Velocity', context: 'AI-assisted workflows (GitHub Copilot) & clean patterns' },
    ],
    highlights: [
      'Delivered full-stack features across a microservices-based HRMS platform spanning onboarding, payroll, and attendance workflows using Spring Boot and React.js.',
      'Refactored database queries and API payloads to eliminate bottlenecks, improving core module response times by ~30%.',
      'Accelerated feature delivery velocity by ~25% and improved code maintainability by integrating AI-assisted workflows (GitHub Copilot) and clean microservices patterns.',
    ],
  },
  {
    id: 'gk-tech',
    shortLabel: 'GK',
    shortDate: 'Apr 2024',
    role: 'Senior Software Engineer (Contract)',
    company: 'GK Technologies',
    location: 'Chennai, TN',
    period: 'Apr 2024 – Apr 2025',
    employmentType: 'Contract',
    project: 'TruCovenant – Enterprise Compliance Management Module (TruGreen Platform)',
    summary:
      'Engineered fault-tolerant, event-driven cloud-native microservices combining hybrid SQL/NoSQL storage and Kubernetes orchestration.',
    techStack: ['Java', 'Spring Boot', 'Hibernate', 'PostgreSQL', 'MongoDB', 'Apache Kafka', 'Docker', 'Kubernetes', 'Microservices'],
    metrics: [
      { value: 'Zero-Downtime', label: 'K8s Orchestration', context: 'Containerized multi-service deployments on Kubernetes' },
      { value: 'Hybrid DB', label: 'PostgreSQL + MongoDB', context: 'Structured compliance records + unstructured regulatory docs' },
    ],
    highlights: [
      'Engineered cloud-native backend microservices for a compliance management platform serving renewable energy stakeholders.',
      'Designed event-driven asynchronous pipelines using Apache Kafka, decoupling microservice communication and improving fault tolerance across regulatory reporting workflows.',
      'Architected hybrid persistence combining PostgreSQL for structured compliance records and MongoDB for unstructured regulatory documentation.',
      'Containerized microservices with Docker and orchestrated multi-service deployments on Kubernetes for zero-downtime scalability.',
    ],
  },
  {
    id: 'cloud-destinations',
    shortLabel: 'Cloud Dest.',
    shortDate: 'Sep 2022',
    role: 'Software Engineer (Promoted from Trainee & Associate)',
    company: 'Cloud Destinations Infotech Pvt. Ltd.',
    location: 'Coimbatore, TN',
    period: 'Sep 2022 – Mar 2024',
    employmentType: 'Full-Time · 2 Promotions',
    project: '7+ Client & Internal Products (Dolby DPAS, Amazon Store Tool, Inter-DCS & WellStack)',
    summary:
      'Fast-tracked from Trainee (Sep–Nov 2022) to Associate (Dec 2022–May 2023) to Software Engineer (Jun 2023–Mar 2024), shipping full-stack web, AI automation, and analytics products.',
    techStack: [
      'Java',
      'Spring Boot',
      'React.js',
      'Angular',
      'Python',
      'OpenAI API',
      'Microsoft SQL',
      'MySQL',
      'PHP',
      'Power BI',
      'Microsoft Power Pages',
    ],
    metrics: [
      { value: '7+', label: 'Products Shipped', context: 'Client & internal apps across analytics, AI SEO & healthcare' },
      { value: '2x', label: 'Promotions in 18 Mos', context: 'Trainee → Associate → Software Engineer' },
    ],
    highlights: [
      'Progressed rapidly from Trainee (Sep–Nov 2022) to Associate (Dec 2022–May 2023) to Software Engineer (Jun 2023–Mar 2024), delivering full-stack solutions across 7+ client and internal products.',
      'Dolby DPAS & Internal HRMS: Built Spring Boot REST APIs and React.js frontends; integrated Power BI dashboards for real-time product analytics.',
      'Amazon Store Optimization Tool: Developed a Python automation tool utilizing OpenAI APIs to generate SEO-optimized product listings and boost customer engagement.',
      'Inter-DCS & WellStack: Integrated Meta Graph, Twitter Gnip, YouTube V3 APIs, and real-time webhooks for social insights; contributed to Spring Boot & MS SQL healthcare backend services.',
    ],
  },
  {
    id: 'cognizant',
    shortLabel: 'Cognizant',
    shortDate: 'Mar 2022',
    role: 'Software Analyst Trainee',
    company: 'Cognizant Technology Solutions',
    location: 'Chennai, TN',
    period: 'Mar 2022 – Aug 2022',
    employmentType: 'Full-Time',
    summary: 'Trained and contributed to enterprise Java and Spring Boot applications in agile engineering sprints.',
    techStack: ['Java', 'Spring Boot', 'RESTful APIs', 'OOP', 'Agile'],
    highlights: [
      'Trained and contributed to Java and Spring Boot enterprise applications, building RESTful APIs, practicing OOP/clean code principles, and participating in agile sprints and code reviews.',
    ],
    earlyCareerNote:
      'Early Career (Non-Software Operations): Process Executive – Medical Coder at Cognizant (Sep 2021 – Feb 2022) & Junior Relationship Officer at Quess Corp / Axis Bank (Apr 2021 – Sep 2021).',
  },
];

export const TECH_DOMAINS: TechDomain[] = [
  {
    id: 'languages',
    title: 'Languages',
    description: 'Core JVM, web, mobile, and scripting languages across production services.',
    items: [
      { name: 'Java', focus: 'Primary backend, OSS starters & microservices', usedIn: ['RowGuard JPA', 'SQL Insight', 'Super Kings Academy', 'TruCovenant'] },
      { name: 'TypeScript', focus: 'Type-safe React & frontend architectures', usedIn: ['xi11a.github.io', 'NT – NextTrend', 'NisTV Web'] },
      { name: 'JavaScript (ES6+)', focus: 'Full-stack web interfaces & tooling', usedIn: ['ig-live', 'XI11A-ChatAI', 'Cloud Destinations'] },
      { name: 'Kotlin', focus: 'Kotlin 2.0 Android & Android TV apps', usedIn: ['NisTV'] },
      { name: 'Python', focus: 'AI automation & Flask REST APIs', usedIn: ['Wiki-API', 'Amazon Store Tool'] },
      { name: 'SQL', focus: 'Query tuning, AST scanning & relational modeling', usedIn: ['RowGuard JPA', 'SQL Insight', 'HRMS'] },
      { name: 'PHP', focus: 'Client web integrations & legacy adapters', usedIn: ['Cloud Destinations'] },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & Mobile',
    description: 'Responsive enterprise portals, observability UIs, and native Android TV apps.',
    items: [
      { name: 'React.js', focus: 'Dashboards, portals & SPAs', usedIn: ['SQL Insight', 'NisTV Web', 'HRMS', 'Dolby DPAS'] },
      { name: 'Angular', focus: 'Admin & player enterprise portals', usedIn: ['Super Kings Academy', 'Cloud Destinations'] },
      { name: 'Next.js', focus: 'SSR & full-stack conversational apps', usedIn: ['NT – NextTrend'] },
      { name: 'Vite.js', focus: 'Modern frontend tooling & SSG builds', usedIn: ['xi11a.github.io', 'NisTV Web'] },
      { name: 'Tailwind CSS', focus: 'Design systems & rapid UI craft', usedIn: ['SQL Insight', 'xi11a.github.io', 'NT – NextTrend'] },
      { name: 'Jetpack Compose (Android)', focus: 'Native mobile & D-pad TV interfaces', usedIn: ['NisTV'] },
      { name: 'HTML5', focus: 'Semantic accessible markup', usedIn: ['All Web Apps'] },
      { name: 'CSS3', focus: 'Responsive layouts, tokens & motion', usedIn: ['All Web Apps'] },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Messaging',
    description: 'Event-driven microservices, REST/SOAP contracts, and ORM persistence.',
    items: [
      { name: 'Spring Boot', focus: 'Production APIs & auto-configured starters', usedIn: ['RowGuard JPA', 'SQL Insight', 'Super Kings Academy', 'TruCovenant'] },
      { name: 'Spring MVC', focus: 'REST controllers & web layer routing', usedIn: ['Super Kings Academy', 'HRMS'] },
      { name: 'Spring Data JPA', focus: 'Repository abstractions & entity auditing', usedIn: ['RowGuard JPA', 'SQL Insight', 'TruCovenant'] },
      { name: 'Microservices', focus: 'Distributed domain service boundaries', usedIn: ['TruCovenant', 'HRMS', 'Spring-API-Gateway'] },
      { name: 'Apache Kafka', focus: 'Async event pipelines & decoupled streams', usedIn: ['TruCovenant'] },
      { name: 'RabbitMQ', focus: 'Message queuing & background job dispatch', usedIn: ['Enterprise Services'] },
      { name: 'Node.js', focus: 'Web APIs, streaming & real-time tooling', usedIn: ['NT – NextTrend', 'ig-live'] },
      { name: 'Flask', focus: 'Lightweight Python microservices', usedIn: ['Wiki-API'] },
      { name: 'Hibernate', focus: 'ORM mapping, entity scanning & tuning', usedIn: ['RowGuard JPA', 'SQL Insight', 'TruCovenant'] },
      { name: 'RESTful APIs', focus: 'Versioned, contract-first HTTP services', usedIn: ['All Backend Systems'] },
      { name: 'SOAP', focus: 'Enterprise XML service integrations', usedIn: ['Enterprise Integrations'] },
    ],
  },
  {
    id: 'ai',
    title: 'AI / ML & RAG',
    description: 'Production retrieval-augmented systems, vector search, and AI workflows.',
    items: [
      { name: 'OpenAI API', focus: 'Embeddings, chat completions & SEO tooling', usedIn: ['Super Kings Academy', 'XI11A-ChatAI', 'Amazon Store Tool'] },
      { name: 'RAG (Retrieval-Augmented Generation)', focus: 'Grounded workflow & FAQ assistants', usedIn: ['Super Kings Academy'] },
      { name: 'PostgreSQL pgvector', focus: 'Cosine similarity vector indexing', usedIn: ['Super Kings Academy'] },
      { name: 'LangChain (familiar)', focus: 'Prompt orchestration & retrieval chains', usedIn: ['AI Prototyping'] },
      { name: 'Prompt Engineering', focus: 'Deterministic, auditable system prompts', usedIn: ['Super Kings Academy', 'Amazon Store Tool'] },
      { name: 'GitHub Copilot', focus: 'AI-assisted engineering workflows (+25% velocity)', usedIn: ['Russell Tobin HRMS'] },
    ],
  },
  {
    id: 'data',
    title: 'Databases & Caching',
    description: 'Hybrid SQL/NoSQL storage architectures and low-latency caching layers.',
    items: [
      { name: 'PostgreSQL', focus: 'Primary relational store & pgvector host', usedIn: ['RowGuard JPA', 'Super Kings Academy', 'TruCovenant'] },
      { name: 'Redis', focus: 'Distributed caching (-40% DB load, -50% latency)', usedIn: ['Super Kings Academy'] },
      { name: 'MySQL', focus: 'Transactional relational schemas & scanning', usedIn: ['RowGuard JPA', 'Super Kings Academy', 'CRUD-API'] },
      { name: 'MariaDB', focus: 'Dialect-aware entity drift scanning', usedIn: ['RowGuard JPA'] },
      { name: 'MongoDB', focus: 'Unstructured compliance document storage', usedIn: ['TruCovenant'] },
      { name: 'Microsoft SQL Server', focus: 'Healthcare & enterprise backend persistence', usedIn: ['WellStack', 'Cloud Destinations'] },
      { name: 'SQLite (Room)', focus: 'On-device offline persistence & migrations', usedIn: ['NisTV'] },
    ],
  },
  {
    id: 'devops',
    title: 'Cloud, DevOps & Quality',
    description: 'Container orchestration, CI/CD automation, observability, and secret security.',
    items: [
      { name: 'Docker', focus: 'Multi-stage containers & Compose demos', usedIn: ['RowGuard JPA', 'TruCovenant', 'Prometheus-Dash'] },
      { name: 'Kubernetes', focus: 'Zero-downtime multi-service orchestration', usedIn: ['TruCovenant'] },
      { name: 'Helm', focus: 'Declarative K8s chart deployments', usedIn: ['Cloud-Native Services'] },
      { name: 'AWS (S3)', focus: 'Cloud object storage & media assets', usedIn: ['Cloud Services'] },
      { name: 'GitHub Actions (CI/CD)', focus: 'Automated test, build, SSG & release workflows', usedIn: ['RowGuard JPA', 'SQL Insight', 'xi11a.github.io'] },
      { name: 'GitLab', focus: 'Enterprise Git workflows & CI pipelines', usedIn: ['Enterprise Teams'] },
      { name: 'Maven', focus: 'Multi-module Java builds & Maven Central', usedIn: ['RowGuard JPA', 'SQL Insight'] },
      { name: 'SonarQube', focus: 'Static analysis & code quality gates', usedIn: ['Enterprise Services'] },
      { name: 'Datadog', focus: 'Distributed APM & log correlation', usedIn: ['Production Microservices'] },
      { name: 'Grafana', focus: 'Metrics visualization & Prometheus alerts', usedIn: ['Grafana-Dash', 'Prometheus-Dash'] },
      { name: 'JKS Secret Manager', focus: 'Java KeyStore credential & API key security', usedIn: ['Super Kings Academy'] },
      { name: 'TDD / Unit Testing', focus: 'JUnit 5 & reliable regression coverage', usedIn: ['RowGuard JPA', 'SQL Insight'] },
    ],
  },
];

export const TIMEZONE_WINDOWS: TimezoneWindow[] = [
  {
    id: 'ist',
    label: 'IST (India — Base)',
    offset: 'UTC+5:30',
    timeZone: 'Asia/Kolkata',
    overlapWindow: '09:00 – 21:00 IST (Flexible Overlap)',
    note: 'Core Engineering Window',
  },
  {
    id: 'emea',
    label: 'EMEA (London / Berlin / Dubai)',
    offset: 'UTC+0 / +1',
    timeZone: 'Europe/London',
    overlapWindow: '08:00 – 17:00 GMT',
    note: '6–8 hrs live overlap daily',
  },
  {
    id: 'est',
    label: 'EST (New York / Toronto)',
    offset: 'UTC-5',
    timeZone: 'America/New_York',
    overlapWindow: '08:00 – 12:30 EST',
    note: '4+ hrs morning standup & pairing overlap',
  },
];

export const CONTACT_PRESETS: ContactPreset[] = [
  {
    id: 'fullstack',
    label: 'Senior Full Stack Role',
    subject: 'Senior Full Stack Engineering Opportunity — Nivash Chandran',
    body: "Hi Nivash, we're hiring for a Senior Full Stack role working with Java, Spring Boot, and React across distributed microservices. Let's schedule an intro call.",
  },
  {
    id: 'airag',
    label: 'AI-RAG Architecture',
    subject: 'AI-RAG / pgvector Architecture Collaboration',
    body: "Hi Nivash, we're building a production RAG workflow using OpenAI and PostgreSQL pgvector and would love to discuss architecture or consulting.",
  },
  {
    id: 'oss',
    label: 'OSS Collaboration',
    subject: 'Open Source Collaboration (RowGuard JPA / SQL Insight / NisTV)',
    body: 'Hi Nivash, reaching out regarding your open-source projects on github.com/XI11A—would love to collaborate or discuss an integration.',
  },
  {
    id: 'general',
    label: 'General Connect',
    subject: 'Connecting with Nivash Chandran (XI11A)',
    body: 'Hi Nivash, came across your open-source hub on xi11a.github.io and wanted to connect!',
  },
];
