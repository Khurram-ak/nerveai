import {
  Bot, Workflow, Headset, Target, Network, Code2, ShoppingBag, Building2, Hotel, HardHat,
  Megaphone, Briefcase, Rocket, type LucideIcon,
} from 'lucide-react';

export type Solution = { icon: LucideIcon; title: string; desc: string; benefits: string[]; detail: string };

export const SOLUTIONS: Solution[] = [
  {
    icon: Bot, title: 'Agentic AI Systems',
    desc: 'Autonomous agents that understand a task, make decisions, use your tools and carry out multi-step work from start to finish.',
    benefits: ['Handles end-to-end tasks, not just single prompts', 'Works inside your existing tools', 'Human approval where it matters'],
    detail: 'We design agents around a clear job description: what they can see, which tools they may use, when they must ask a person, and how their work is logged and reviewed.',
  },
  {
    icon: Workflow, title: 'AI Business Automation',
    desc: 'Remove repetitive admin from your week, from reporting and data entry to document processing and internal hand-offs.',
    benefits: ['Fewer hours lost to manual admin', 'Consistent, error-checked output', 'Clear audit trail of every action'],
    detail: 'We map how work actually flows today, then automate the high-volume, rules-heavy steps first, so savings show up quickly and compound over time.',
  },
  {
    icon: Headset, title: 'AI Customer Support Agents',
    desc: 'Assistants that answer enquiries, understand intent, pull answers from your knowledge base and route complex cases to your team.',
    benefits: ['24/7 response across channels', 'Answers grounded in your own content', 'Smooth escalation with full context'],
    detail: 'Support agents are trained on your policies, FAQs and order data, with guardrails on tone and scope, so customers get fast, accurate answers and your team handles the cases that need a person.',
  },
  {
    icon: Target, title: 'AI Sales & Lead Generation',
    desc: 'Systems that find and research prospects, qualify inbound leads, personalise outreach and keep your CRM up to date.',
    benefits: ['More qualified conversations', 'Follow-ups that never slip', 'A CRM that stays accurate'],
    detail: 'We combine prospect research, scoring against your ideal customer profile and personalised drafting, with your sales team kept in control of what gets sent.',
  },
  {
    icon: Network, title: 'AI Workflow Orchestration',
    desc: 'Connect multiple agents, APIs and business tools into coordinated workflows that run reliably, with monitoring built in.',
    benefits: ['One flow across many tools', 'Retries, alerts and observability', 'Easy to extend as you grow'],
    detail: 'Orchestration is where single automations become a system: shared context between agents, scheduled and event-driven runs, and dashboards that show what happened and why.',
  },
  {
    icon: Code2, title: 'Custom AI Software Development',
    desc: 'Bespoke AI-powered platforms, internal dashboards, SaaS products and business applications, built to production standards.',
    benefits: ['Built around your processes', 'Modern, scalable architecture', 'You own the code and data'],
    detail: 'From internal tools to customer-facing products, we deliver full-stack software with AI capabilities built in, not bolted on.',
  },
];

export type AgentDemo = {
  key: string; name: string; role: string; trigger: string;
  steps: { label: string; log: string }[]; outcome: string;
};

export const AGENTS: AgentDemo[] = [
  {
    key: 'sales', name: 'AI Sales Agent', role: 'Prospecting & qualification',
    trigger: 'New target segment: UK property managers, 20–200 staff',
    steps: [
      { label: 'Finds potential customers', log: 'Matched 148 companies against your ideal customer profile' },
      { label: 'Researches prospects', log: 'Summarised recent news, hiring and tech stack for top 40' },
      { label: 'Qualifies leads', log: 'Scored fit & intent → 18 marked high priority' },
      { label: 'Sends personalised outreach', log: 'Drafted 18 tailored emails → queued for rep approval' },
      { label: 'Updates CRM systems', log: 'Created contacts, deals & follow-up tasks in CRM' },
    ],
    outcome: '18 qualified opportunities ready for your sales team',
  },
  {
    key: 'support', name: 'AI Customer Support Agent', role: 'Always-on customer service',
    trigger: 'Incoming chat: “My order hasn’t arrived and I need it Friday.”',
    steps: [
      { label: 'Responds to customer enquiries', log: 'Replied in 4s on web chat with an acknowledgement' },
      { label: 'Understands customer requests', log: 'Intent: delivery delay · urgency: high · sentiment: anxious' },
      { label: 'Retrieves relevant information', log: 'Order #48213 located — courier shows 1-day delay' },
      { label: 'Escalates complex issues', log: 'Offered express re-ship → flagged to team for approval' },
      { label: 'Works around the clock', log: 'Ticket logged with full transcript at 02:14' },
    ],
    outcome: 'Customer reassured in minutes, team sees one-click approval',
  },
  {
    key: 'ecom', name: 'AI E-commerce Agent', role: 'Store intelligence',
    trigger: 'Scheduled: Monday 07:00 weekly trading review',
    steps: [
      { label: 'Monitors orders and sales', log: 'Pulled 2,316 orders and refunds from the store' },
      { label: 'Analyses product performance', log: 'Top movers, slow stock and margin changes identified' },
      { label: 'Generates business reports', log: 'Weekly trading report written and shared to Slack' },
      { label: 'Identifies product opportunities', log: 'Suggested bundle: 3 products often bought together' },
      { label: 'Supports store operations', log: 'Low-stock alerts raised for 6 SKUs' },
    ],
    outcome: 'A clear weekly picture of the business before the first coffee',
  },
  {
    key: 'ops', name: 'AI Operations Agent', role: 'Back-office automation',
    trigger: 'Inbox: 37 supplier invoices and job sheets received',
    steps: [
      { label: 'Processes incoming information', log: 'Extracted totals, dates & references from 37 documents' },
      { label: 'Updates spreadsheets and databases', log: 'Reconciled against purchase orders → 2 mismatches flagged' },
      { label: 'Coordinates workflows', log: 'Approved invoices routed to finance for payment run' },
      { label: 'Generates reports', log: 'Daily operations summary sent to managers' },
      { label: 'Reduces manual administration', log: '≈ 6 hours of data entry handled automatically' },
    ],
    outcome: 'Admin that used to take a day, done before lunch',
  },
];

export const INDUSTRY_LIST = [
  { icon: ShoppingBag, name: 'E-commerce & Retail', useCase: 'Order-tracking support agents, automated product descriptions and weekly trading reports.' },
  { icon: Building2, name: 'Real Estate & Property Management', useCase: 'Instant enquiry responses, viewing scheduling and automated tenant maintenance triage.' },
  { icon: Hotel, name: 'Hospitality & Hotels', useCase: 'Multilingual guest assistants for bookings, FAQs and upsells, plus review-response drafting.' },
  { icon: HardHat, name: 'Construction & Trades', useCase: 'Quote preparation from enquiries, job-sheet processing and supplier invoice reconciliation.' },
  { icon: Megaphone, name: 'Marketing & Sales', useCase: 'Prospect research, lead scoring and personalised outreach that keeps the CRM current.' },
  { icon: Briefcase, name: 'Professional Services', useCase: 'Client intake, document review and summarisation, and automated time and billing admin.' },
  { icon: Rocket, name: 'Startups & SMEs', useCase: 'An AI operations layer that lets a small team run with the capacity of a much larger one.' },
];

export const STEPS = [
  { n: '01', title: 'Discover', desc: 'We learn how your business runs: your operations, your tools, your bottlenecks and where time and money are being lost.' },
  { n: '02', title: 'Design', desc: 'We identify the highest-value automation opportunities and design an AI solution with clear scope, guardrails and success measures.' },
  { n: '03', title: 'Develop', desc: 'We build, integrate with your existing systems, test thoroughly against real scenarios and deploy safely into production.' },
  { n: '04', title: 'Optimise', desc: 'We monitor performance, refine workflows based on real usage and expand capabilities as the results prove themselves.' },
];

export const TECH = [
  { group: 'AI models', items: ['OpenAI', 'Anthropic Claude'] },
  { group: 'Backend', items: ['Node.js', 'Python', 'REST & Webhook APIs'] },
  { group: 'Frontend', items: ['React', 'Next.js'] },
  { group: 'Automation', items: ['n8n'] },
  { group: 'Data', items: ['MongoDB', 'PostgreSQL'] },
  { group: 'Infrastructure', items: ['Cloud infrastructure'] },
];

export const WHY = [
  { title: 'Business-first AI implementation', desc: 'Every project starts with a business outcome, whether that is hours saved, response times or revenue, not a technology.' },
  { title: 'Custom-built solutions', desc: 'No off-the-shelf chatbot rebadged. Systems designed for how your company actually works.' },
  { title: 'Agents tailored to real workflows', desc: 'We model agents on the jobs your people do today, including the edge cases.' },
  { title: 'Seamless integration', desc: 'We connect to the CRM, inbox, store, spreadsheets and databases you already rely on.' },
  { title: 'Scalable architecture', desc: 'Production-grade engineering that grows from one agent to a coordinated AI workforce.' },
  { title: 'Ongoing optimisation & support', desc: 'We stay with you after launch, measuring results and improving the system over time.' },
];
