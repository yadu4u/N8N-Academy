import type { NodeRole } from './foundations';

export interface ProjectNodeStep {
  title: string;
  role: NodeRole;
  n8nNode: string;
  whatItDoes: string;
}

export interface ProjectBuildStep {
  id: string;
  title: string;
  detail: string;
  tip?: string;
}

export interface PracticalProject {
  slug: string;
  number: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Capstone';
  estimatedTime: string;
  summary: string;
  beforeAfter: {
    before: string;
    after: string;
  };
  conceptsUsed: string[];
  pipeline: ProjectNodeStep[];
  buildSteps: ProjectBuildStep[];
  gotchas: string[];
  n8nBlueprint: Record<string, unknown>;
}

export const PRACTICAL_PROJECTS: PracticalProject[] = [
  {
    slug: 'morning-briefing-bot',
    number: 'Project 01',
    title: 'Daily Morning Briefing Bot',
    difficulty: 'Beginner',
    estimatedTime: '20 mins',
    summary:
      'Build your very first n8n workflow: wake up automatically at 8 AM, fetch live weather data, format a clean summary, and send it to your inbox.',
    beforeAfter: {
      before: 'Checking 3 apps every morning before starting work.',
      after: 'One friendly summary waiting in your inbox at 8:00 AM sharp.',
    },
    conceptsUsed: ['Schedule Trigger', 'HTTP Request', 'Mapping Expressions', 'Gmail / Email'],
    pipeline: [
      {
        title: '8:00 AM Alarm',
        role: 'trigger',
        n8nNode: 'Schedule Trigger',
        whatItDoes: 'Runs the workflow every weekday morning at 8:00 AM.',
      },
      {
        title: 'Get Live Weather',
        role: 'action',
        n8nNode: 'HTTP Request',
        whatItDoes: 'Calls a free public weather endpoint (Open-Meteo) with no API key needed.',
      },
      {
        title: 'Format Summary',
        role: 'logic',
        n8nNode: 'Edit Fields (Set)',
        whatItDoes: 'Creates a clean subject line and readable summary text.',
      },
      {
        title: 'Send Briefing',
        role: 'action',
        n8nNode: 'Gmail',
        whatItDoes: 'Emails the morning digest straight to you.',
      },
    ],
    buildSteps: [
      {
        id: 'p1-s1',
        title: 'Add a Schedule Trigger node',
        detail:
          'Create a new workflow in n8n, click "+ Add first step", search for "Schedule Trigger", set Trigger Interval to Days, and pick 08:00.',
        tip: 'While building, click "Test step" manually instead of waiting until 8 AM tomorrow!',
      },
      {
        id: 'p1-s2',
        title: 'Fetch free weather via HTTP Request',
        detail:
          'Add an "HTTP Request" node, keep Method as GET, and paste a public Open-Meteo URL (already pre-filled in our downloadable blueprint!). Click "Test step" to see the temperature card appear.',
      },
      {
        id: 'p1-s3',
        title: 'Map the temperature into an Edit Fields (Set) node',
        detail:
          'Add "Edit Fields (Set)", create a field called `briefingText`, and drag `current.temperature_2m` from the left Input panel right into your sentence.',
        tip: 'Look for the green pill like `{{ $json.current.temperature_2m }}`—that confirms it is dynamic.',
      },
      {
        id: 'p1-s4',
        title: 'Connect Gmail (or Slack) and turn Active ON',
        detail:
          'Add a Gmail "Send a message" node, connect your Google OAuth credential, drag `briefingText` into Message, run a full test, then flip the top-right Active toggle ON.',
      },
    ],
    gotchas: [
      'Check your n8n Workflow Settings timezone so "8:00 AM" matches your local city instead of UTC.',
      'Remember to save and flip the Active switch ON after testing.',
    ],
    n8nBlueprint: {
      name: 'AutoBuilder Project 01 - Daily Morning Briefing Bot',
      nodes: [
        {
          parameters: {
            rule: { interval: [{ field: 'days', triggerAtHour: 8 }] },
          },
          id: 'schedule-1',
          name: '8 AM Schedule',
          type: 'n8n-nodes-base.scheduleTrigger',
          typeVersion: 1.2,
          position: [240, 300],
        },
        {
          parameters: {
            url: 'https://api.open-meteo.com/v1/forecast?latitude=41.8781&longitude=-87.6298&current=temperature_2m,wind_speed_10m&temperature_unit=fahrenheit',
            options: {},
          },
          id: 'weather-1',
          name: 'Fetch Chicago Weather',
          type: 'n8n-nodes-base.httpRequest',
          typeVersion: 4.2,
          position: [480, 300],
        },
        {
          parameters: {
            assignments: {
              assignments: [
                {
                  id: 'briefing-msg',
                  name: 'briefingText',
                  value:
                    '=Good morning! Current temperature is {{ $json.current.temperature_2m }}°F with wind at {{ $json.current.wind_speed_10m }} mph.',
                  type: 'string',
                },
              ],
            },
          },
          id: 'set-1',
          name: 'Format Morning Note',
          type: 'n8n-nodes-base.set',
          typeVersion: 3.4,
          position: [720, 300],
        },
        {
          parameters: {
            sendTo: 'you@example.com',
            subject: 'Your Daily Morning Briefing',
            message: '={{ $json.briefingText }}',
          },
          id: 'gmail-1',
          name: 'Send Morning Email',
          type: 'n8n-nodes-base.gmail',
          typeVersion: 2.1,
          position: [960, 300],
        },
      ],
      connections: {
        '8 AM Schedule': { main: [[{ node: 'Fetch Chicago Weather', type: 'main', index: 0 }]] },
        'Fetch Chicago Weather': { main: [[{ node: 'Format Morning Note', type: 'main', index: 0 }]] },
        'Format Morning Note': { main: [[{ node: 'Send Morning Email', type: 'main', index: 0 }]] },
      },
      active: false,
      settings: { executionOrder: 'v1' },
    },
  },
  {
    slug: 'smart-contact-form-router',
    number: 'Project 02',
    title: 'Smart Contact Form Router',
    difficulty: 'Beginner',
    estimatedTime: '25 mins',
    summary:
      'Automatically capture website inquiries, sort high-budget VIP leads from general questions, alert Slack instantly, and log everything into Google Sheets.',
    beforeAfter: {
      before: 'Important client leads buried in an inbox next to spam and small questions.',
      after: 'VIP leads ping your team in 2 seconds; everything else logs cleanly to a sheet.',
    },
    conceptsUsed: ['Form / Webhook Trigger', 'IF Branching', 'Slack Alerts', 'Google Sheets'],
    pipeline: [
      {
        title: 'Form Submitted',
        role: 'trigger',
        n8nNode: 'n8n Form Trigger',
        whatItDoes: 'Generates a shareable web form with Name, Email, and Budget fields.',
      },
      {
        title: 'Check Budget >= $1,000',
        role: 'logic',
        n8nNode: 'IF Node',
        whatItDoes: 'Splits high-budget inquiries onto the True wire and others onto False.',
      },
      {
        title: 'Instant VIP Alert',
        role: 'action',
        n8nNode: 'Slack',
        whatItDoes: 'Posts a formatted VIP lead card to #vip-leads on the True branch.',
      },
      {
        title: 'Log to Tracker',
        role: 'action',
        n8nNode: 'Google Sheets',
        whatItDoes: 'Appends general inquiries as new rows on the False branch.',
      },
    ],
    buildSteps: [
      {
        id: 'p2-s1',
        title: 'Create a built-in n8n Form Trigger',
        detail:
          'Add "n8n Form Trigger", set the form title to "Work With Us", and add fields: Full Name (Text), Email (Email), and Estimated Budget (Number).',
        tip: 'n8n gives you a real live form URL immediately—no Typeform or website code needed!',
      },
      {
        id: 'p2-s2',
        title: 'Test and Pin one sample submission',
        detail:
          'Click "Test step", fill out the popup form once with Budget = 2500, then click the thumbtack icon ("Pin data") so you don’t have to re-type the form while building.',
      },
      {
        id: 'p2-s3',
        title: 'Add an IF node for Budget >= 1000',
        detail:
          'Connect an "IF" node, drag `Estimated Budget` into Value 1, choose "Number -> is greater than or equal to", and type `1000` in Value 2.',
      },
      {
        id: 'p2-s4',
        title: 'Wire True -> Slack and False -> Google Sheets',
        detail:
          'Attach Slack to the top `true` output for instant notifications, and Google Sheets ("Append Row") to the bottom `false` output.',
      },
    ],
    gotchas: [
      'In the IF node, make sure the comparison type is "Number" (not "String"), otherwise "900" can weirdly look bigger than "1000" alphabetically!',
      'Unpin your test data before turning the workflow Active if you want clean live runs (or leave it pinned only during testing).',
    ],
    n8nBlueprint: {
      name: 'AutoBuilder Project 02 - Smart Contact Form Router',
      nodes: [
        {
          parameters: {
            formTitle: 'Work With Us',
            formFields: {
              values: [
                { fieldLabel: 'Full Name', requiredField: true },
                { fieldLabel: 'Email', fieldType: 'email', requiredField: true },
                { fieldLabel: 'Estimated Budget', fieldType: 'number', requiredField: true },
              ],
            },
          },
          id: 'form-1',
          name: 'Contact Form Trigger',
          type: 'n8n-nodes-base.formTrigger',
          typeVersion: 2.2,
          position: [220, 300],
        },
        {
          parameters: {
            conditions: {
              conditions: [
                {
                  leftValue: '={{ $json["Estimated Budget"] }}',
                  rightValue: 1000,
                  operator: { type: 'number', operation: 'gte' },
                },
              ],
            },
          },
          id: 'if-1',
          name: 'Budget >= 1000?',
          type: 'n8n-nodes-base.if',
          typeVersion: 2.2,
          position: [480, 300],
        },
        {
          parameters: {
            select: 'channel',
            text: '=New VIP Lead: {{ $json["Full Name"] }} ({{ $json.Email }}) — Budget: ${{ $json["Estimated Budget"] }}',
          },
          id: 'slack-1',
          name: 'Ping VIP Slack Channel',
          type: 'n8n-nodes-base.slack',
          typeVersion: 2.2,
          position: [760, 180],
        },
        {
          parameters: {
            operation: 'append',
            columns: { mappingMode: 'autoMapInputData' },
          },
          id: 'sheets-1',
          name: 'Log General Lead in Sheet',
          type: 'n8n-nodes-base.googleSheets',
          typeVersion: 4.5,
          position: [760, 420],
        },
      ],
      connections: {
        'Contact Form Trigger': { main: [[{ node: 'Budget >= 1000?', type: 'main', index: 0 }]] },
        'Budget >= 1000?': {
          main: [
            [{ node: 'Ping VIP Slack Channel', type: 'main', index: 0 }],
            [{ node: 'Log General Lead in Sheet', type: 'main', index: 0 }],
          ],
        },
      },
      active: false,
      settings: { executionOrder: 'v1' },
    },
  },
  {
    slug: 'receipt-invoice-organizer',
    number: 'Project 03',
    title: 'Automatic Receipt & Invoice Organizer',
    difficulty: 'Intermediate',
    estimatedTime: '30 mins',
    summary:
      'Stop hunting through your inbox at tax time: automatically watch for emailed receipts, save PDF attachments to Google Drive, and log them in a spreadsheet.',
    beforeAfter: {
      before: 'Manually downloading PDF receipts and typing totals into an expense sheet.',
      after: 'Every emailed receipt is archived in Drive and logged automatically.',
    },
    conceptsUsed: ['Gmail Trigger', 'Filter Node', 'Binary File Attachments', 'Google Drive + Sheets'],
    pipeline: [
      {
        title: 'New Email Arrives',
        role: 'trigger',
        n8nNode: 'Gmail Trigger',
        whatItDoes: 'Checks for new incoming emails and downloads attachments automatically.',
      },
      {
        title: 'Keep Only Invoices/Receipts',
        role: 'logic',
        n8nNode: 'Filter Node',
        whatItDoes: 'Stops newsletters and personal emails so only receipt emails continue.',
      },
      {
        title: 'Save PDF to Drive',
        role: 'action',
        n8nNode: 'Google Drive',
        whatItDoes: 'Uploads the attached receipt PDF into your "2026 Receipts" folder.',
      },
      {
        title: 'Record Expense Row',
        role: 'action',
        n8nNode: 'Google Sheets',
        whatItDoes: 'Logs the sender, subject, date, and Drive link in your Expense Tracker.',
      },
    ],
    buildSteps: [
      {
        id: 'p3-s1',
        title: 'Configure Gmail Trigger with Download Attachments ON',
        detail:
          'Add "Gmail Trigger", enable the option "Download Attachments" (under Additional Fields / Options), and test with an email that has a PDF receipt attached.',
        tip: 'Check the "Binary" tab in the Output panel to verify your attachment shows up as `attachment_0`.',
      },
      {
        id: 'p3-s2',
        title: 'Add a Filter node for receipt keywords',
        detail:
          'Add a "Filter" node checking if Subject contains "Receipt" OR "Invoice" (with "Ignore Case" enabled) so normal emails are safely dropped.',
      },
      {
        id: 'p3-s3',
        title: 'Upload the binary file to Google Drive',
        detail:
          'Add "Google Drive -> Upload File", set Input Binary Field to `attachment_0`, and choose your destination folder.',
      },
      {
        id: 'p3-s4',
        title: 'Log the Drive link and details into Google Sheets',
        detail:
          'Add "Google Sheets -> Append Row", mapping the sender email, subject, date, and `webViewLink` returned by Google Drive.',
      },
    ],
    gotchas: [
      'If you forget to turn on "Download Attachments" in Gmail Trigger, the Google Drive node will fail saying no binary data was found.',
      'Be careful when referring back to Gmail fields *after* Google Drive: in n8n you can drag from the earlier "Gmail Trigger" section in the left Input panel.',
    ],
    n8nBlueprint: {
      name: 'AutoBuilder Project 03 - Receipt & Invoice Organizer',
      nodes: [
        {
          parameters: {
            pollTimes: { item: [{ mode: 'everyMinute' }] },
            simple: false,
            options: { downloadAttachments: true },
          },
          id: 'gmail-trig-1',
          name: 'Watch Inbox for Emails',
          type: 'n8n-nodes-base.gmailTrigger',
          typeVersion: 1.2,
          position: [220, 300],
        },
        {
          parameters: {
            conditions: {
              combinator: 'or',
              conditions: [
                {
                  leftValue: '={{ $json.subject }}',
                  rightValue: 'receipt',
                  operator: { type: 'string', operation: 'contains' },
                },
                {
                  leftValue: '={{ $json.subject }}',
                  rightValue: 'invoice',
                  operator: { type: 'string', operation: 'contains' },
                },
              ],
            },
          },
          id: 'filter-1',
          name: 'Only Receipts or Invoices',
          type: 'n8n-nodes-base.filter',
          typeVersion: 2.2,
          position: [460, 300],
        },
        {
          parameters: {
            inputDataFieldName: 'attachment_0',
            name: '={{ $json.subject }}.pdf',
          },
          id: 'gdrive-1',
          name: 'Upload Receipt to Drive',
          type: 'n8n-nodes-base.googleDrive',
          typeVersion: 3,
          position: [700, 300],
        },
        {
          parameters: {
            operation: 'append',
            columns: { mappingMode: 'defineBelow' },
          },
          id: 'sheets-2',
          name: 'Log Receipt in Sheet',
          type: 'n8n-nodes-base.googleSheets',
          typeVersion: 4.5,
          position: [940, 300],
        },
      ],
      connections: {
        'Watch Inbox for Emails': { main: [[{ node: 'Only Receipts or Invoices', type: 'main', index: 0 }]] },
        'Only Receipts or Invoices': { main: [[{ node: 'Upload Receipt to Drive', type: 'main', index: 0 }]] },
        'Upload Receipt to Drive': { main: [[{ node: 'Log Receipt in Sheet', type: 'main', index: 0 }]] },
      },
      active: false,
      settings: { executionOrder: 'v1' },
    },
  },
  {
    slug: 'ai-email-summarizer-drafter',
    number: 'Project 04',
    title: 'AI Support Email Summarizer & Drafter',
    difficulty: 'Intermediate',
    estimatedTime: '30 mins',
    summary:
      'Pair n8n with AI safely: summarize incoming customer questions, draft a helpful reply, and place it into Gmail Drafts (or Slack) for human approval—never auto-sending blindly.',
    beforeAfter: {
      before: 'Reading long customer threads and typing repetitive replies from scratch.',
      after: 'A polite, ready-to-review draft waiting for one click to send.',
    },
    conceptsUsed: ['AI / LLM Node', 'Prompt Instructions', 'Human-in-the-Loop Safety', 'Gmail Drafts'],
    pipeline: [
      {
        title: 'Support Email Arrives',
        role: 'trigger',
        n8nNode: 'Gmail Trigger',
        whatItDoes: 'Triggers when a new customer email lands in your support inbox.',
      },
      {
        title: 'AI Summarize & Draft',
        role: 'ai',
        n8nNode: 'OpenAI (Message a Model)',
        whatItDoes: 'Reads the email and produces a 1-sentence summary + polite draft reply.',
      },
      {
        title: 'Save Safe Gmail Draft',
        role: 'action',
        n8nNode: 'Gmail (Create Draft)',
        whatItDoes: 'Saves the draft reply for a human to review and click Send.',
      },
      {
        title: 'Notify Team in Slack',
        role: 'action',
        n8nNode: 'Slack',
        whatItDoes: 'Shares the 1-line summary in Slack so nothing sits unseen.',
      },
    ],
    buildSteps: [
      {
        id: 'p4-s1',
        title: 'Capture a sample customer email in Gmail Trigger',
        detail:
          'Add "Gmail Trigger", test it on a sample support email, and pin the output card so you can refine the AI prompt without spamming API calls.',
      },
      {
        id: 'p4-s2',
        title: 'Add an OpenAI "Message a Model" node',
        detail:
          'Connect your OpenAI API key credential, give clear plain-English instructions ("Summarize this customer email in 1 sentence, then write a warm, concise reply under 100 words"), and map the email body.',
        tip: 'Tell the AI what NOT to invent (e.g., "Never promise refunds or timelines not mentioned in the prompt").',
      },
      {
        id: 'p4-s3',
        title: 'Create a Gmail Draft instead of auto-sending',
        detail:
          'Add "Gmail -> Create Draft", map the customer’s email address into To, and map the AI’s reply into Message.',
      },
      {
        id: 'p4-s4',
        title: 'Send the summary to Slack for fast review',
        detail:
          'Connect a Slack node after Gmail Draft so your team sees a clean ping: "New draft ready for [Customer]".',
      },
    ],
    gotchas: [
      'Avoid auto-sending AI emails directly to customers on day one—always start with "Create Draft" until you trust the tone.',
      'Keep prompts specific about tone, length, and unknown answers.',
    ],
    n8nBlueprint: {
      name: 'AutoBuilder Project 04 - AI Support Summarizer & Drafter',
      nodes: [
        {
          parameters: { pollTimes: { item: [{ mode: 'everyMinute' }] } },
          id: 'gmail-trig-2',
          name: 'New Support Email',
          type: 'n8n-nodes-base.gmailTrigger',
          typeVersion: 1.2,
          position: [220, 300],
        },
        {
          parameters: {
            resource: 'text',
            prompt:
              '=Read this customer email and write a polite, concise draft reply (under 100 words). Do not invent policies.\n\nFrom: {{ $json.from }}\nSubject: {{ $json.subject }}\nMessage: {{ $json.text }}',
          },
          id: 'openai-1',
          name: 'AI Draft Polite Reply',
          type: '@n8n/n8n-nodes-langchain.openAi',
          typeVersion: 1.8,
          position: [480, 300],
        },
        {
          parameters: {
            resource: 'draft',
            subject: '=Re: {{ $("New Support Email").item.json.subject }}',
            message: '={{ $json.message.content }}',
          },
          id: 'gmail-draft-1',
          name: 'Save Gmail Draft',
          type: 'n8n-nodes-base.gmail',
          typeVersion: 2.1,
          position: [740, 300],
        },
        {
          parameters: {
            select: 'channel',
            text: '=AI draft ready for {{ $("New Support Email").item.json.from }} ({{ $("New Support Email").item.json.subject }})',
          },
          id: 'slack-2',
          name: 'Notify Support Slack',
          type: 'n8n-nodes-base.slack',
          typeVersion: 2.2,
          position: [980, 300],
        },
      ],
      connections: {
        'New Support Email': { main: [[{ node: 'AI Draft Polite Reply', type: 'main', index: 0 }]] },
        'AI Draft Polite Reply': { main: [[{ node: 'Save Gmail Draft', type: 'main', index: 0 }]] },
        'Save Gmail Draft': { main: [[{ node: 'Notify Support Slack', type: 'main', index: 0 }]] },
      },
      active: false,
      settings: { executionOrder: 'v1' },
    },
  },
  {
    slug: 'lead-tracker-followup-pipeline',
    number: 'Project 05',
    title: 'Lead Tracker & Deduplicated Follow-Up Pipeline',
    difficulty: 'Capstone',
    estimatedTime: '40 mins',
    summary:
      'Put everything together in a real business workflow: accept webhook leads, check Google Sheets for duplicates, add new leads cleanly, and send a personalized welcome email.',
    beforeAfter: {
      before: 'Duplicate contacts cluttering your CRM and delayed manual follow-ups.',
      after: 'Clean deduplicated lead tracking with instant personalized onboarding.',
    },
    conceptsUsed: ['Webhook Trigger', 'Lookup & Deduplication', 'IF Branching', 'Personalized Email'],
    pipeline: [
      {
        title: 'Webhook Doorbell',
        role: 'trigger',
        n8nNode: 'Webhook Trigger',
        whatItDoes: 'Receives live lead submissions from any landing page or tool.',
      },
      {
        title: 'Check Existing Leads',
        role: 'action',
        n8nNode: 'Google Sheets (Lookup)',
        whatItDoes: 'Searches your Leads sheet by email to see if this person already exists.',
      },
      {
        title: 'Is This a Brand-New Lead?',
        role: 'logic',
        n8nNode: 'IF Node',
        whatItDoes: 'Proceeds on True only when no matching row was found.',
      },
      {
        title: 'Save + Welcome Email',
        role: 'action',
        n8nNode: 'Google Sheets + Gmail',
        whatItDoes: 'Appends the new lead row and sends a personalized welcome note.',
      },
    ],
    buildSteps: [
      {
        id: 'p5-s1',
        title: 'Create a POST Webhook Trigger',
        detail:
          'Add a "Webhook" node, set HTTP Method to POST, and test sending a sample lead card (`name`, `email`, `company`) using "Listen for test event".',
      },
      {
        id: 'p5-s2',
        title: 'Search Google Sheets for the incoming email',
        detail:
          'Add "Google Sheets -> Get Row(s)" filtered by `Email = {{ $json.body.email }}`. Turn ON "Always Output Data" in node settings so the workflow keeps moving even when zero rows match!',
        tip: '"Always Output Data" is one of the best pro-tricks in n8n for deduplication checks.',
      },
      {
        id: 'p5-s3',
        title: 'Branch with an IF node: Is Email empty?',
        detail:
          'Check if the Sheet lookup returned an empty Email (`is empty`). If empty, the lead is brand new (True branch)!',
      },
      {
        id: 'p5-s4',
        title: 'Append new lead and send welcome email',
        detail:
          'On the True branch, append the row to Google Sheets using data from the Webhook node (`$("Webhook Trigger").item.json.body`) and follow with a personalized Gmail welcome.',
      },
    ],
    gotchas: [
      'Without "Always Output Data" enabled on the Lookup node, n8n stops dead when no duplicate is found—meaning new leads would never reach the IF node!',
      'Remember to copy the Production Webhook URL into your form tool before going live.',
    ],
    n8nBlueprint: {
      name: 'AutoBuilder Project 05 - Deduplicated Lead Pipeline',
      nodes: [
        {
          parameters: { httpMethod: 'POST', path: 'new-lead' },
          id: 'webhook-1',
          name: 'New Lead Webhook',
          type: 'n8n-nodes-base.webhook',
          typeVersion: 2,
          position: [200, 300],
        },
        {
          parameters: {
            operation: 'getAll',
            filters: { values: [{ lookupColumn: 'Email', lookupValue: '={{ $json.body.email }}' }] },
          },
          alwaysOutputData: true,
          id: 'sheets-lookup-1',
          name: 'Check Existing Lead',
          type: 'n8n-nodes-base.googleSheets',
          typeVersion: 4.5,
          position: [440, 300],
        },
        {
          parameters: {
            conditions: {
              conditions: [
                {
                  leftValue: '={{ $json.Email }}',
                  operator: { type: 'string', operation: 'empty' },
                },
              ],
            },
          },
          id: 'if-new-1',
          name: 'Brand-New Lead?',
          type: 'n8n-nodes-base.if',
          typeVersion: 2.2,
          position: [680, 300],
        },
        {
          parameters: {
            operation: 'append',
            columns: { mappingMode: 'defineBelow' },
          },
          id: 'sheets-add-1',
          name: 'Add New Lead Row',
          type: 'n8n-nodes-base.googleSheets',
          typeVersion: 4.5,
          position: [920, 220],
        },
        {
          parameters: {
            sendTo: '={{ $("New Lead Webhook").item.json.body.email }}',
            subject: '=Welcome aboard, {{ $("New Lead Webhook").item.json.body.name }}!',
            message:
              '=Hi {{ $("New Lead Webhook").item.json.body.name }}, thanks for connecting with us!',
          },
          id: 'gmail-welcome-1',
          name: 'Send Welcome Email',
          type: 'n8n-nodes-base.gmail',
          typeVersion: 2.1,
          position: [1160, 220],
        },
      ],
      connections: {
        'New Lead Webhook': { main: [[{ node: 'Check Existing Lead', type: 'main', index: 0 }]] },
        'Check Existing Lead': { main: [[{ node: 'Brand-New Lead?', type: 'main', index: 0 }]] },
        'Brand-New Lead?': { main: [[{ node: 'Add New Lead Row', type: 'main', index: 0 }], []] },
        'Add New Lead Row': { main: [[{ node: 'Send Welcome Email', type: 'main', index: 0 }]] },
      },
      active: false,
      settings: { executionOrder: 'v1' },
    },
  },
];
