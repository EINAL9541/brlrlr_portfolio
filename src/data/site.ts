export type BlogContentBlock =
  | { type: 'lead'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'callout'; text: string }
  | { type: 'code'; lang: string; text: string }

export type BlogPost = {
  id: string
  date: string
  readTime: string
  tag: string
  title: string
  excerpt: string
  author: string
  role: string
  img: string
  content: BlogContentBlock[]
}

export const NAV_LINKS = ['Home', 'About', 'Services', 'Blog', 'Contact']

export const CLIENTS = ['Acme Corp', 'Vercel Labs', 'Stripe Inc', 'Figma', 'Linear App', 'Notion HQ', 'GitHub', 'Supabase']

export const ABOUT_VALUES = [
  {
    icon: '◈',
    title: 'Precision Engineering',
    body: 'We treat every pull request as a product decision. Clean APIs, typed contracts, zero ambiguity.',
  },
  {
    icon: '◉',
    title: 'Transparent Process',
    body: 'Weekly demos, async updates, and shared roadmaps. You always know where your project stands.',
  },
  {
    icon: '▲',
    title: 'Scalable by Default',
    body: 'Architecture decisions made with growth in mind. From MVP to millions of users without a rewrite.',
  },
]

export const SERVICES = [
  {
    num: '01',
    title: 'Web Application Development',
    tags: ['React', 'Next.js', 'TypeScript'],
    body: 'Full-stack web apps from complex dashboards to customer-facing products. We own the entire build — design system, API layer, and deployment.',
  },
  {
    num: '02',
    title: 'Mobile Engineering',
    tags: ['React Native', 'Expo', 'iOS/Android'],
    body: 'Cross-platform mobile apps that feel native. From MVP to App Store in weeks, not months. We handle performance, offline state, and push notifications.',
  },
  {
    num: '03',
    title: 'Cloud Architecture',
    tags: ['AWS', 'GCP', 'Terraform'],
    body: 'Infrastructure designed to scale gracefully. Multi-region deployments, auto-scaling, cost optimization, and zero-downtime release pipelines.',
  },
  {
    num: '04',
    title: 'API & Backend Systems',
    tags: ['Node.js', 'Go', 'PostgreSQL'],
    body: 'Robust REST and GraphQL APIs with typed contracts. Event-driven microservices, database design, and integration with third-party platforms.',
  },
  {
    num: '05',
    title: 'DevOps & CI/CD',
    tags: ['Docker', 'Kubernetes', 'GitHub Actions'],
    body: 'Ship faster and more confidently. We set up CI/CD pipelines, container orchestration, monitoring, and alerting so your team moves without friction.',
  },
  {
    num: '06',
    title: 'Technical Consulting',
    tags: ['Audits', 'Architecture Review', 'Roadmap'],
    body: 'Struggling with legacy code or scaling bottlenecks? We audit your codebase, identify risk, and hand you a concrete remediation roadmap.',
  },
]

export const TECH_STACK = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Go',
  'Python',
  'PostgreSQL',
  'Redis',
  'Docker',
  'Kubernetes',
  'AWS',
  'GCP',
  'Terraform',
  'GraphQL',
  'tRPC',
  'Prisma',
]

export const CONTACT_DETAILS = [
  { label: 'Email', value: 'hello@brlrlr.dev', icon: '✉' },
  { label: 'Location', value: 'Remote-first · UTC+7 & UTC+1', icon: '◎' },
  { label: 'Response Time', value: 'Within 24 hours', icon: '⟳' },
]

export const FOOTER_COLUMNS = [
  {
    heading: 'Services',
    links: ['Web Development', 'Mobile Engineering', 'Cloud Architecture', 'API & Backend', 'DevOps & CI/CD', 'Consulting'],
  },
  {
    heading: 'Company',
    links: ['About', 'Blog', 'Careers', 'Privacy Policy', 'Terms of Service'],
  },
  {
    heading: 'Connect',
    links: ['GitHub', 'LinkedIn', 'Twitter / X', 'Dribbble'],
  },
]

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'monolith-to-modular',
    date: 'Jul 28, 2026',
    readTime: '7 min',
    tag: 'Engineering',
    title: 'Why We Migrated Our Monolith to a Modular Architecture',
    excerpt: "After three years of growing pains, we finally decomposed our main Rails app. Here's what we learned, what broke, and what we'd do differently.",
    author: 'Linh Tran',
    role: 'Lead Engineer',
    img: 'photo-1555066931-4365d14bab8c',
    content: [
      {
        type: 'lead',
        text: "Three years ago, Br Lr Lr inherited a Rails monolith that had grown from 40,000 lines of code to over 280,000 in two product cycles. It worked — until it didn't. Deploys took 22 minutes. A bug in the billing module could cascade into the notification queue. Every senior engineer carried a mental map of load-bearing code that was never written down.",
      },
      {
        type: 'h2',
        text: 'The breaking point',
      },
      {
        type: 'p',
        text: "We'd been patching seams for six months when a single mishandled database migration took the entire platform offline for 47 minutes on a Tuesday afternoon. That was our forcing function. The post-mortem had one conclusion: the cost of staying coupled had exceeded the cost of decomposing.",
      },
      {
        type: 'h2',
        text: 'Our approach: domain slicing, not microservices',
      },
      {
        type: 'p',
        text: "We explicitly chose NOT to go full microservices. The operational overhead of dozens of independent services would have buried our 12-person team. Instead, we identified five bounded contexts — Auth, Billing, Notifications, Core Product, and Analytics — and carved the monolith along those seams while keeping a single deployment unit.",
      },
      {
        type: 'callout',
        text: 'The strangler fig pattern was our friend. We built new features in isolated modules from day one and incrementally migrated old code toward the boundary lines — never a big-bang rewrite.',
      },
      {
        type: 'h2',
        text: 'What broke (and how we fixed it)',
      },
      {
        type: 'p',
        text: "Circular dependencies were the first landmine. When you slice a monolith, you discover all the implicit coupling your tests never caught. We used dependency graphs (shoutout to Skott) to visualize the knots before cutting. Shared database tables between modules turned out to be the hardest problem — we ended up introducing an event bus for cross-module communication and accepting eventual consistency in two non-critical flows.",
      },
      {
        type: 'h2',
        text: 'Results after 6 months',
      },
      {
        type: 'p',
        text: "Deploy time dropped from 22 minutes to 6. Incidents contained within a single module. New engineers can be productive in a bounded context without understanding the whole system. And critically — we can now promote individual modules to independent services if the scale demands it, without a rewrite.",
      },
      {
        type: 'h2',
        text: "What we'd do differently",
      },
      {
        type: 'p',
        text: "Start the event schema registry earlier. We designed module contracts ad hoc in the first month, which created subtle inconsistencies we're still cleaning up. If we'd defined a shared event catalog on week one, we'd have saved three sprints of alignment work.",
      },
    ],
  },
  {
    id: 'zero-downtime-kubernetes',
    date: 'Jul 14, 2026',
    readTime: '5 min',
    tag: 'DevOps',
    title: 'Zero-Downtime Deployments with Kubernetes Rolling Updates',
    excerpt: "A practical walkthrough of the readiness probe configuration that eliminated our 3 AM deployment anxiety — with real YAML you can steal.",
    author: 'Bram Visser',
    role: 'DevOps Lead',
    img: 'photo-1558494949-ef010cbdcc31',
    content: [
      {
        type: 'lead',
        text: "For 18 months our Kubernetes cluster ran fine — until it didn't. Rolling updates would occasionally route traffic to pods that weren't warm yet, causing a spike of 503s that lasted 30 to 90 seconds. Enough to trigger alerts. Enough to wake someone up. This is the complete fix.",
      },
      {
        type: 'h2',
        text: 'The root cause: missing readiness probes',
      },
      {
        type: 'p',
        text: "Kubernetes marks a pod Ready as soon as the container process starts. If your app takes 8 seconds to warm up its database pool and compile templates, those first 8 seconds serve live traffic on a cold instance. The fix is a readiness probe that keeps the pod out of the load balancer rotation until your app signals it's genuinely ready.",
      },
      {
        type: 'callout',
        text: 'Liveness probes tell Kubernetes when to restart a pod. Readiness probes tell it when to include the pod in traffic routing. You almost always need both — they serve different failure modes.',
      },
      {
        type: 'h2',
        text: 'The YAML',
      },
      {
        type: 'code',
        lang: 'yaml',
        text: `readinessProbe:
  httpGet:
    path: /health/ready
    port: 3000
  initialDelaySeconds: 5
  periodSeconds: 3
  failureThreshold: 3
  successThreshold: 1

livenessProbe:
  httpGet:
    path: /health/live
    port: 3000
  initialDelaySeconds: 15
  periodSeconds: 10
  failureThreshold: 3`,
      },
      {
        type: 'h2',
        text: 'The /health/ready endpoint',
      },
      {
        type: 'p',
        text: "Don't make it a trivial 200. Our readiness endpoint checks that the database connection pool has active connections, that the Redis client is connected, and that any background job queues have been initialized. Only when all three pass does it return 200. This is what gates traffic routing — so be honest about what 'ready' actually means for your app.",
      },
      {
        type: 'h2',
        text: 'Rolling update strategy',
      },
      {
        type: 'p',
        text: "Pair the probes with a conservative rolling update strategy. We use maxUnavailable: 0 and maxSurge: 1 — this means Kubernetes always maintains full pod count during a rollout and only terminates old pods after new ones pass their readiness check. Slower deploys, zero 503s.",
      },
      {
        type: 'h2',
        text: 'Result',
      },
      {
        type: 'p',
        text: "Six months since we shipped this config. Zero deployment-related incidents. The on-call rotation no longer dreads Tuesday releases. That's the whole story.",
      },
    ],
  },
  {
    id: 'mvp-trap',
    date: 'Jun 30, 2026',
    readTime: '9 min',
    tag: 'Product',
    title: 'The MVP Trap: How Scope Creep Kills Momentum Before Launch',
    excerpt: "We've watched a dozen clients miss their launch window for the same reason. This post is our attempt to name the pattern and help you avoid it.",
    author: 'Reza Amir',
    role: 'Product Strategist',
    img: 'photo-1531403009284-440f080d1e12',
    content: [
      {
        type: 'lead',
        text: "The MVP is one of the most misunderstood ideas in software product development. It is not a small version of your full product. It is the smallest thing that generates learning. The moment a team loses that definition, they start building a beta — and betas don't ship on time.",
      },
      {
        type: 'h2',
        text: 'The pattern we keep seeing',
      },
      {
        type: 'p',
        text: "A founder comes to us with a clear, scoped plan: 8 weeks, core user flow, go live. By week four, the backlog has 40 new tickets. Not from the client — from the development team's own 'while we're in here' discoveries, stakeholder Slack threads, and the creeping anxiety that the product won't look good enough to users.",
      },
      {
        type: 'callout',
        text: "The MVP trap isn't a lack of discipline. It's a psychological reaction to the vulnerability of shipping. Scope creep is anxiety in project-management clothing.",
      },
      {
        type: 'h2',
        text: 'Three specific failure modes',
      },
      {
        type: 'p',
        text: "1. The polish spiral — a feature is 'done' but someone wants to refine it before the next one starts. Polish is legitimate, but in an MVP context it defers learning indefinitely. 2. The integration exception — 'we can't launch without the Salesforce sync.' Yes you can. Manual sync for 30 users is fine. 3. The future-proofing trap — building the admin panel for a feature you haven't shipped to users yet because 'we'll need it eventually.'",
      },
      {
        type: 'h2',
        text: 'The constraint document',
      },
      {
        type: 'p',
        text: "Our standard practice now: before writing a line of code, we produce a one-page document that lists three things: what's in scope, what's explicitly out of scope, and what we'll do manually instead of building. The last column is the most important one. It names the things everyone is tempted to build and forces a written agreement that you won't — yet.",
      },
      {
        type: 'h2',
        text: 'The 48-hour rule',
      },
      {
        type: 'p',
        text: "Any new feature request that arrives during the MVP build goes into a 'post-launch' list and is not discussed for 48 hours. After 48 hours, the requester decides if it still matters. In our experience, 60% of requests don't survive the wait. The urgency was real in the moment — it rarely survives a night's sleep.",
      },
      {
        type: 'h2',
        text: 'Ship ugly, learn fast',
      },
      {
        type: 'p',
        text: "The best MVPs we've shipped looked a bit rough. Buttons slightly off-brand. Copy that needed one more edit. Pages that weren't in the sitemap. They also generated the most signal — because users showed up before the team had time to second-guess every decision. Done is a strategy. Perfect is a delay.",
      },
    ],
  },
]
