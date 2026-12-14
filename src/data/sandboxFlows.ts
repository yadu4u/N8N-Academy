import type { NodeRole } from './foundations';

export interface SandboxInputField {
  key: string;
  label: string;
  type: 'text' | 'number' | 'select';
  options?: string[];
  defaultValue: string | number;
}

export interface SandboxNodeDef {
  id: string;
  title: string;
  n8nType: string;
  role: NodeRole;
  plainSummary: string;
  branch?: 'main' | 'true' | 'false';
}

export interface SandboxFlowPreset {
  id: string;
  name: string;
  difficulty: 'Beginner' | 'Intermediate';
  description: string;
  inputs: SandboxInputField[];
  nodes: SandboxNodeDef[];
  compute: (
    values: Record<string, string | number>
  ) => {
    activePath: string[];
    skippedIds: string[];
    branchOutcome?: 'true' | 'false';
    nodeData: Record<
      string,
      {
        input: Record<string, unknown> | null;
        output: Record<string, unknown>;
        statusNote: string;
      }
    >;
  };
}

export const SANDBOX_FLOWS: SandboxFlowPreset[] = [
  {
    id: 'contact-router',
    name: 'Smart Contact Form Router',
    difficulty: 'Beginner',
    description:
      'See how a form submission gets checked by an IF rule and routed to VIP Slack or a Spreadsheet.',
    inputs: [
      { key: 'name', label: 'Lead Name', type: 'text', defaultValue: 'Maya Lin' },
      { key: 'email', label: 'Email', type: 'text', defaultValue: 'maya@brightstudio.co' },
      { key: 'budget', label: 'Project Budget ($)', type: 'number', defaultValue: 2500 },
      {
        key: 'topic',
        label: 'Request Topic',
        type: 'select',
        options: ['Website Redesign', 'General Question', 'Team Training'],
        defaultValue: 'Website Redesign',
      },
    ],
    nodes: [
      {
        id: 'trigger',
        title: 'Form Submitted',
        n8nType: 'n8n Form Trigger',
        role: 'trigger',
        plainSummary: 'Wakes up the instant someone clicks Submit on your web form.',
        branch: 'main',
      },
      {
        id: 'if-vip',
        title: 'Budget >= $1,000?',
        n8nType: 'IF Node',
        role: 'logic',
        plainSummary: 'Checks whether the budget is $1,000 or higher to decide the path.',
        branch: 'main',
      },
      {
        id: 'vip-slack',
        title: 'Ping #vip-leads in Slack',
        n8nType: 'Slack Node',
        role: 'action',
        plainSummary: 'Sends an immediate alert to the sales channel with mapped fields.',
        branch: 'true',
      },
      {
        id: 'sheet-log',
        title: 'Save to General Inquiries Sheet',
        n8nType: 'Google Sheets Node',
        role: 'action',
        plainSummary: 'Quietly logs smaller inquiries into a spreadsheet row for weekly review.',
        branch: 'false',
      },
    ],
    compute: (values) => {
      const name = String(values.name || 'Guest');
      const email = String(values.email || 'guest@example.com');
      const budget = Number(values.budget || 0);
      const topic = String(values.topic || 'General Question');
      const isVip = budget >= 1000;

      const triggerOutput = {
        leadName: name,
        email,
        budgetUSD: budget,
        topic,
        submittedAt: '2026-12-14 10:15 AM',
      };

      const slackPayload = {
        channel: '#vip-leads',
        message: `New VIP Lead: ${name} (${email}) — $${budget} for ${topic}`,
        delivered: true,
      };

      const sheetPayload = {
        spreadsheet: 'General Inquiries 2026',
        rowAdded: {
          Name: name,
          Email: email,
          Budget: `$${budget}`,
          Topic: topic,
        },
        status: 'Logged quietly',
      };

      return {
        activePath: isVip ? ['trigger', 'if-vip', 'vip-slack'] : ['trigger', 'if-vip', 'sheet-log'],
        skippedIds: isVip ? ['sheet-log'] : ['vip-slack'],
        branchOutcome: isVip ? 'true' : 'false',
        nodeData: {
          trigger: {
            input: null,
            output: triggerOutput,
            statusNote: 'Captured 1 new form submission card.',
          },
          'if-vip': {
            input: triggerOutput,
            output: {
              ...triggerOutput,
              ruleChecked: `budgetUSD (${budget}) >= 1000`,
              branchChosen: isVip ? 'TRUE (Top Wire)' : 'FALSE (Bottom Wire)',
            },
            statusNote: isVip
              ? `Condition matched ($${budget} >= $1,000). Routing to TRUE branch.`
              : `Condition was false ($${budget} < $1,000). Routing to FALSE branch.`,
          },
          'vip-slack': {
            input: triggerOutput,
            output: slackPayload,
            statusNote: isVip
              ? 'Sent instant VIP alert to #vip-leads.'
              : 'Skipped because budget was under $1,000.',
          },
          'sheet-log': {
            input: triggerOutput,
            output: sheetPayload,
            statusNote: !isVip
              ? 'Appended 1 row to General Inquiries 2026.'
              : 'Skipped because lead took the VIP TRUE branch.',
          },
        },
      };
    },
  },
  {
    id: 'morning-briefing',
    name: 'Daily Morning Briefing Bot',
    difficulty: 'Beginner',
    description:
      'Watch a scheduled trigger wake up, fetch live data, format a clean note, and email it.',
    inputs: [
      { key: 'recipientName', label: 'Your Name', type: 'text', defaultValue: 'Jordan' },
      {
        key: 'city',
        label: 'City',
        type: 'select',
        options: ['Chicago', 'Austin', 'London', 'Tokyo'],
        defaultValue: 'Chicago',
      },
      { key: 'topTask', label: 'Today’s Priority', type: 'text', defaultValue: 'Review Q1 client proposal' },
    ],
    nodes: [
      {
        id: 'schedule',
        title: 'Every Day at 8:00 AM',
        n8nType: 'Schedule Trigger',
        role: 'trigger',
        plainSummary: 'Alarm clock trigger that fires automatically every morning.',
      },
      {
        id: 'weather',
        title: 'Fetch Local Weather',
        n8nType: 'HTTP Request Node',
        role: 'action',
        plainSummary: 'Asks a weather service for today’s forecast for your chosen city.',
      },
      {
        id: 'format',
        title: 'Build Friendly Digest',
        n8nType: 'Edit Fields (Set) Node',
        role: 'logic',
        plainSummary: 'Combines name, weather, and top priority into one clean email body.',
      },
      {
        id: 'send-email',
        title: 'Send Morning Email',
        n8nType: 'Gmail Node',
        role: 'action',
        plainSummary: 'Delivers the personalized briefing straight to your inbox.',
      },
    ],
    compute: (values) => {
      const recipientName = String(values.recipientName || 'Jordan');
      const city = String(values.city || 'Chicago');
      const topTask = String(values.topTask || 'Plan the day');

      const weatherLookup: Record<string, { temp: string; sky: string; tip: string }> = {
        Chicago: { temp: '42°F', sky: 'Crisp & Sunny', tip: 'Grab a light jacket.' },
        Austin: { temp: '71°F', sky: 'Clear Skies', tip: 'Great day for a walk.' },
        London: { temp: '54°F', sky: 'Light Drizzle', tip: 'Pack an umbrella.' },
        Tokyo: { temp: '61°F', sky: 'Partly Cloudy', tip: 'Comfortable commute weather.' },
      };
      const w = weatherLookup[city] ?? weatherLookup.Chicago;

      const scheduleOut = { triggerTime: '08:00 AM', day: 'Monday' };
      const weatherOut = { city, temperature: w.temp, condition: w.sky, clothingTip: w.tip };
      const formatOut = {
        subject: `Good morning ${recipientName} — ${city} (${w.temp})`,
        summaryBody: `Hi ${recipientName}! Today in ${city}: ${w.temp} & ${w.sky}. ${w.tip} Top priority: "${topTask}".`,
      };
      const emailOut = {
        to: `${recipientName.toLowerCase().replace(/\s+/g, '')}@inbox.com`,
        subject: formatOut.subject,
        status: 'Email sent successfully',
      };

      return {
        activePath: ['schedule', 'weather', 'format', 'send-email'],
        skippedIds: [],
        nodeData: {
          schedule: {
            input: null,
            output: scheduleOut,
            statusNote: '8:00 AM alarm triggered the workflow.',
          },
          weather: {
            input: scheduleOut,
            output: weatherOut,
            statusNote: `Fetched live forecast card for ${city}.`,
          },
          format: {
            input: weatherOut,
            output: formatOut,
            statusNote: 'Mapped city, weather, and priority into a clean message.',
          },
          'send-email': {
            input: formatOut,
            output: emailOut,
            statusNote: 'Morning briefing delivered to inbox.',
          },
        },
      };
    },
  },
  {
    id: 'ai-support-triage',
    name: 'AI Customer Email Triage',
    difficulty: 'Intermediate',
    description:
      'Use an AI step to categorize an incoming support message, draft a reply, and route urgent tickets.',
    inputs: [
      { key: 'customer', label: 'Customer Name', type: 'text', defaultValue: 'Elena Rostova' },
      {
        key: 'message',
        label: 'Email Message',
        type: 'select',
        options: [
          'URGENT: Checkout page is rejecting my card right before launch!',
          'Hi! Could you send me a copy of last month’s invoice?',
          'Love the product—do you offer annual team discounts?',
        ],
        defaultValue: 'URGENT: Checkout page is rejecting my card right before launch!',
      },
    ],
    nodes: [
      {
        id: 'gmail-in',
        title: 'New Support Email',
        n8nType: 'Gmail Trigger',
        role: 'trigger',
        plainSummary: 'Watches your support inbox for new unread messages.',
        branch: 'main',
      },
      {
        id: 'ai-triage',
        title: 'AI Categorize & Draft Reply',
        n8nType: 'OpenAI / AI Node',
        role: 'ai',
        plainSummary: 'Reads the message, labels urgency, and writes a polite draft response.',
        branch: 'main',
      },
      {
        id: 'if-urgent',
        title: 'Is Urgency High?',
        n8nType: 'IF Node',
        role: 'logic',
        plainSummary: 'Checks the AI’s urgency label before deciding who gets notified.',
        branch: 'main',
      },
      {
        id: 'urgent-slack',
        title: 'Alert Support Team + Draft',
        n8nType: 'Slack Node',
        role: 'action',
        plainSummary: 'Pings a human right away with the AI summary and suggested reply.',
        branch: 'true',
      },
      {
        id: 'save-draft',
        title: 'Save Gmail Draft for Review',
        n8nType: 'Gmail Draft Node',
        role: 'action',
        plainSummary: 'Places the polite AI reply into Drafts so a human can click Send.',
        branch: 'false',
      },
    ],
    compute: (values) => {
      const customer = String(values.customer || 'Customer');
      const message = String(values.message || '');
      const isUrgent = message.toLowerCase().includes('urgent') || message.toLowerCase().includes('checkout');
      const category = isUrgent ? 'Billing / Checkout Blocker' : message.toLowerCase().includes('invoice') ? 'Billing Request' : 'Sales Inquiry';

      const emailIn = {
        from: customer,
        subject: isUrgent ? 'Checkout issue!' : 'Quick question',
        snippet: message,
      };

      const aiOut = {
        category,
        urgency: isUrgent ? 'High' : 'Normal',
        oneLineSummary: isUrgent
          ? `${customer} cannot complete checkout before launch.`
          : `${customer} sent a routine ${category.toLowerCase()}.`,
        suggestedReply: isUrgent
          ? `Hi ${customer}, I'm so sorry about the checkout trouble—we are looking into your account right now and will follow up within 15 minutes.`
          : `Hi ${customer}, thanks for reaching out! Happy to help with your ${category.toLowerCase()}—let me pull those details for you now.`,
      };

      const ifOut = {
        ...aiOut,
        condition: `urgency === "High"`,
        matched: isUrgent,
      };

      return {
        activePath: isUrgent
          ? ['gmail-in', 'ai-triage', 'if-urgent', 'urgent-slack']
          : ['gmail-in', 'ai-triage', 'if-urgent', 'save-draft'],
        skippedIds: isUrgent ? ['save-draft'] : ['urgent-slack'],
        branchOutcome: isUrgent ? 'true' : 'false',
        nodeData: {
          'gmail-in': {
            input: null,
            output: emailIn,
            statusNote: 'New email arrived from support inbox.',
          },
          'ai-triage': {
            input: emailIn,
            output: aiOut,
            statusNote: `AI tagged as "${aiOut.urgency}" urgency and drafted a safe reply.`,
          },
          'if-urgent': {
            input: aiOut,
            output: ifOut,
            statusNote: isUrgent
              ? 'Urgency is High -> routing to instant Slack alert.'
              : 'Urgency is Normal -> routing to Gmail Drafts queue.',
          },
          'urgent-slack': {
            input: aiOut,
            output: {
              channel: '#support-urgent',
              alert: `URGENT from ${customer}: ${aiOut.oneLineSummary}`,
              draftIncluded: aiOut.suggestedReply,
            },
            statusNote: isUrgent ? 'Human support alerted in Slack.' : 'Skipped (Normal urgency).',
          },
          'save-draft': {
            input: aiOut,
            output: {
              folder: 'Gmail Drafts',
              recipient: customer,
              draftText: aiOut.suggestedReply,
              humanApprovalRequired: true,
            },
            statusNote: !isUrgent
              ? 'Saved AI draft safely for human review.'
              : 'Skipped (High urgency went to Slack).',
          },
        },
      };
    },
  },
];
