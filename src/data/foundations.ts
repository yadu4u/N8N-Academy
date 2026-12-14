export type NodeRole = 'trigger' | 'action' | 'logic' | 'ai';

export type PlaygroundKind =
  | 'trigger-picker'
  | 'card-vs-json'
  | 'field-mapper'
  | 'if-router'
  | 'item-looper'
  | 'api-waiter';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FoundationModule {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  readTime: string;
  role: NodeRole;
  analogyTitle: string;
  analogyBody: string;
  coreIdea: string[];
  n8nTranslation: {
    plainTerm: string;
    n8nTerm: string;
    meaning: string;
  }[];
  commonMistake: {
    mistake: string;
    fix: string;
  };
  playground: PlaygroundKind;
  quiz: QuizQuestion[];
}

export const FOUNDATION_MODULES: FoundationModule[] = [
  {
    id: 'how-automation-works',
    number: '01',
    title: 'How Automation Works (The Assembly Line)',
    subtitle: 'Understand workflows, triggers, and actions without touching a line of code.',
    readTime: '3 min',
    role: 'trigger',
    analogyTitle: 'Think of a Coffee Shop Assembly Line',
    analogyBody:
      'Every automation is just a digital assembly line. Nothing happens until a customer rings the bell at the counter (the Trigger). Once the bell rings, Worker 1 writes the cup label, Worker 2 brews the espresso, and Worker 3 hands it over (the Actions). In n8n, each worker is called a Node.',
    coreIdea: [
      'Every n8n workflow starts with ONE Trigger — the event or alarm clock that wakes the workflow up.',
      'After the Trigger, you connect Action Nodes in order from left to right. Each node does one focused job.',
      'You never need to write code to connect steps: you draw a wire from one box to the next, and n8n handles the hand-off.',
    ],
    n8nTranslation: [
      {
        plainTerm: 'The Assembly Line',
        n8nTerm: 'Workflow',
        meaning: 'The whole canvas of connected boxes saved under one name.',
      },
      {
        plainTerm: 'The Doorbell / Alarm Clock',
        n8nTerm: 'Trigger Node',
        meaning: 'Always the very first box (with a lightning bolt icon).',
      },
      {
        plainTerm: 'Each Station / Worker',
        n8nTerm: 'Action Node',
        meaning: 'Steps like "Add row to Google Sheets" or "Send Slack message".',
      },
    ],
    commonMistake: {
      mistake: 'Trying to run a workflow with two unrelated triggers or forgetting to turn the workflow "Active".',
      fix: 'Keep one clear starting trigger per path, test it with the "Test workflow" button, and flip the Active switch on when ready to run automatically.',
    },
    playground: 'trigger-picker',
    quiz: [
      {
        id: 'q1-1',
        question: 'Which node MUST happen first in an automatic workflow?',
        options: [
          'An Action Node (like Send Email)',
          'A Trigger Node (like Schedule or Form Submitted)',
          'A Spreadsheet Node',
        ],
        correctIndex: 1,
        explanation:
          'A workflow needs a Trigger to know when to start—just like an alarm clock or doorbell.',
      },
      {
        id: 'q1-2',
        question: 'If you want an automation to run every Monday at 8:00 AM, which trigger fits best?',
        options: ['Schedule Trigger', 'Manual Trigger', 'Email Received Trigger'],
        correctIndex: 0,
        explanation: 'The Schedule Trigger acts like a recurring alarm clock on your chosen days and times.',
      },
    ],
  },
  {
    id: 'reading-data-cards',
    number: '02',
    title: 'Reading n8n’s Mind: Data Cards vs. JSON',
    subtitle: 'Demystify the curly brackets you see in n8n using simple index cards.',
    readTime: '4 min',
    role: 'action',
    analogyTitle: 'Digital Index Cards Passed Down the Line',
    analogyBody:
      'When Worker 1 finishes a job, how do they hand the information to Worker 2? Imagine putting a neat index card into a tray: Name: Priya, Plan: Pro, Budget: $500. Under the hood, n8n writes that exact same index card in a format called JSON—which just wraps labels and values in curly braces so computers never misread them.',
    coreIdea: [
      'You do NOT have to write JSON from scratch. n8n automatically displays incoming data in a clean Table or Schema view.',
      'Every piece of information has two parts: a Label (called a "key", like email) and a Value (like "priya@studio.co").',
      'Once you realize JSON is just an index card with tidy labels, the scary brackets disappear.',
    ],
    n8nTranslation: [
      {
        plainTerm: 'One Index Card',
        n8nTerm: 'Item (JSON Object)',
        meaning: 'One record moving through your workflow, such as one customer or one email.',
      },
      {
        plainTerm: 'A Field Label on the Card',
        n8nTerm: 'Key / Property',
        meaning: 'The name of the box, like "firstName" or "orderTotal".',
      },
      {
        plainTerm: 'What is Written in the Box',
        n8nTerm: 'Value',
        meaning: 'The actual text, number, or true/false answer inside that field.',
      },
    ],
    commonMistake: {
      mistake: 'Seeing `{ "name": "Sam" }` in n8n’s JSON tab and thinking you have to memorize coding syntax.',
      fix: 'Switch n8n’s Output panel to "Table" or "Schema" view—you can read and drag fields visually without touching JSON syntax.',
    },
    playground: 'card-vs-json',
    quiz: [
      {
        id: 'q2-1',
        question: 'In the data pair `"city": "Austin"`, what is `"city"`?',
        options: ['The Key (field label)', 'The Value', 'The Trigger'],
        correctIndex: 0,
        explanation: 'The left side of the colon is always the label (Key), and the right side is the actual data (Value).',
      },
      {
        id: 'q2-2',
        question: 'Do you need to type JSON brackets manually to use n8n?',
        options: [
          'Yes, for every single node',
          'No—n8n lets you inspect Table/Schema view and drag fields visually',
          'Only if you use Google Sheets',
        ],
        correctIndex: 1,
        explanation: 'n8n’s Schema and Table views let you see and drag fields visually without hand-writing JSON.',
      },
    ],
  },
  {
    id: 'mapping-fields',
    number: '03',
    title: 'Connecting Apps & Mail-Merge Mapping',
    subtitle: 'Pull names, emails, and totals from Step 1 straight into Step 2.',
    readTime: '4 min',
    role: 'action',
    analogyTitle: 'Just Like Mail Merge in a Newsletter',
    analogyBody:
      'Have you ever written a template like "Hi [First Name], thanks for buying [Product]!"? That’s exact field mapping. In n8n, you drag a field pill from the left-hand Input panel and drop it into an Email, Slack message, or Spreadsheet box on the right. n8n swaps the placeholder with the real person’s details every time it runs.',
    coreIdea: [
      'Hardcoding means typing "Hi Sarah" (which sends Sarah’s name to everyone!). Mapping means dragging the `firstName` pill so each person gets their own name.',
      'In n8n, mapped pills look like `{{ $json.firstName }}`—you generate them by dragging and dropping, not typing from memory.',
      'You can mix plain text and mapped pills together in the same box to craft personalized messages.',
    ],
    n8nTranslation: [
      {
        plainTerm: 'Dynamic Placeholder Pill',
        n8nTerm: 'Expression ({{ ... }})',
        meaning: 'A live pointer to data from an earlier node.',
      },
      {
        plainTerm: 'Fixed Typed Text',
        n8nTerm: 'Fixed Value',
        meaning: 'Text that stays identical every time the workflow runs.',
      },
      {
        plainTerm: 'Data Waiting to Enter This Node',
        n8nTerm: 'Input Panel (Left Side)',
        meaning: 'Everything passed from previous nodes, ready to drag into fields.',
      },
    ],
    commonMistake: {
      mistake: 'Typing a real customer’s email or name into a Slack or Gmail node while testing, and forgetting to replace it with a dragged field pill.',
      fix: 'Always check whether a box says "Fixed" vs "Expression" in n8n, and test with 2 different sample records to confirm the message updates dynamically.',
    },
    playground: 'field-mapper',
    quiz: [
      {
        id: 'q3-1',
        question: 'Why do we map `{{ $json.firstName }}` instead of typing "Alex" into a welcome email?',
        options: [
          'So every new customer receives their own name automatically',
          'Because n8n forbids typing normal words',
          'To make the email font larger',
        ],
        correctIndex: 0,
        explanation: 'Mapping pulls the live value from whichever person triggered the workflow.',
      },
      {
        id: 'q3-2',
        question: 'How do you usually create an Expression pill in n8n?',
        options: [
          'By installing Python',
          'By dragging a field from the left Input panel into a setting box',
          'By emailing n8n support',
        ],
        correctIndex: 1,
        explanation: 'Dragging a field from the Input panel automatically creates the `{{ ... }}` expression for you.',
      },
    ],
  },
  {
    id: 'making-decisions',
    number: '04',
    title: 'Making Decisions (IF, Switch & Filters)',
    subtitle: 'Teach your automation to sort urgent requests from routine ones.',
    readTime: '4 min',
    role: 'logic',
    analogyTitle: 'Traffic Lights & Office Sorting Trays',
    analogyBody:
      'Not every task deserves the same reaction. If a customer fills out your contact form with a $5,000 budget, you want an instant Slack ping. If they ask a general question, logging it in a spreadsheet is enough. Logic nodes act like sorting trays: they inspect each card and route it down the right wire.',
    coreIdea: [
      'A **Filter** node is a bouncer: cards that match your rule continue; everything else stops right there.',
      'An **IF** node splits the road into two wires: **True** (top path) and **False** (bottom path).',
      'A **Switch** node is a multi-lane highway when you have 3+ categories (e.g., Sales vs. Support vs. Billing).',
    ],
    n8nTranslation: [
      {
        plainTerm: 'The Bouncer (Keep or Drop)',
        n8nTerm: 'Filter Node',
        meaning: 'Stops unwanted items from continuing down the workflow.',
      },
      {
        plainTerm: 'Yes / No Fork in the Road',
        n8nTerm: 'IF Node',
        meaning: 'Checks one or more rules and splits into True and False outputs.',
      },
      {
        plainTerm: 'Multi-Lane Sorting Tray',
        n8nTerm: 'Switch Node',
        meaning: 'Routes items into 3, 4, or more separate branches based on category.',
      },
    ],
    commonMistake: {
      mistake: 'Comparing text with exact spelling/capitalization ("urgent" vs "Urgent") or comparing numbers as text.',
      fix: 'In n8n’s IF node, choose the right data type ("String" for words, "Number" for amounts) and check "Ignore Case" when matching words.',
    },
    playground: 'if-router',
    quiz: [
      {
        id: 'q4-1',
        question: 'You want to completely ignore spam emails and only process real invoices. Which node is cleanest?',
        options: ['Filter Node', 'Schedule Trigger', 'Switch Node with 5 branches'],
        correctIndex: 0,
        explanation: 'A Filter node drops anything that does not match your rule so downstream nodes stay clean.',
      },
      {
        id: 'q4-2',
        question: 'If you need 4 different paths (Sales, Support, Billing, Partnerships), which node fits best?',
        options: ['IF Node', 'Switch Node', 'Manual Trigger'],
        correctIndex: 1,
        explanation: 'Switch handles 3 or more named branches cleanly without chaining multiple IF nodes.',
      },
    ],
  },
  {
    id: 'working-with-lists',
    number: '05',
    title: 'Handling Lists (Why n8n Loops Automatically)',
    subtitle: 'Discover n8n’s hidden superpower when 10 rows or 5 emails arrive at once.',
    readTime: '3 min',
    role: 'logic',
    analogyTitle: 'A Stack of Envelopes on a Desk',
    analogyBody:
      'Suppose you ask Google Sheets for "all unpaid invoices" and it hands back a stack of 4 cards instead of 1. In many tools, you’d have to build a complicated loop. In n8n, almost every Action node automatically says: "Oh, 4 cards! I will run once for Card 1, once for Card 2, once for Card 3, and once for Card 4."',
    coreIdea: [
      'n8n thinks in **lists of items**. Even a single form submission is simply a list of 1 item.',
      'If a node outputs 5 items, the next node (like "Send Email") automatically runs 5 times—once per item.',
      'When you WANT one combined summary instead of 5 separate messages, you use an **Aggregate** node to bundle the 5 cards into 1 summary card first.',
    ],
    n8nTranslation: [
      {
        plainTerm: 'Stack of 5 Cards',
        n8nTerm: '5 Items',
        meaning: 'Shown as "5 items" badge at the top of a node’s Output panel.',
      },
      {
        plainTerm: 'Bundle Stack Into One Report',
        n8nTerm: 'Aggregate Node',
        meaning: 'Combines multiple items into a single item before sending one digest email.',
      },
      {
        plainTerm: 'Split One Big List Into Cards',
        n8nTerm: 'Split Out Node',
        meaning: 'Turns a list inside one card (like 3 line items on an order) into 3 separate cards.',
      },
    ],
    commonMistake: {
      mistake: 'Accidentally sending 20 separate Slack messages when you meant to send 1 daily summary message.',
      fix: 'Check the item count badge on the previous node! If it says `20 items` and you only want 1 message, insert an Aggregate or Summarize node before Slack.',
    },
    playground: 'item-looper',
    quiz: [
      {
        id: 'q5-1',
        question: 'If a Google Sheets node outputs 3 unpaid invoice items into a Send Email node, how many emails will n8n send by default?',
        options: ['1 email', '3 emails (one per item)', '0 emails unless you write a loop'],
        correctIndex: 1,
        explanation: 'n8n automatically processes each item one by one through connected action nodes.',
      },
      {
        id: 'q5-2',
        question: 'What should you put before Slack if you have 10 items but want ONLY ONE combined summary message?',
        options: ['Aggregate Node', 'Another Trigger', 'Filter Node'],
        correctIndex: 0,
        explanation: 'Aggregate bundles multiple items into a single item so Slack runs just once.',
      },
    ],
  },
  {
    id: 'webhooks-apis-safety',
    number: '06',
    title: 'Webhooks, APIs & Safety Nets',
    subtitle: 'Understand the "scary" words in 3 minutes—plus how to test without breaking anything.',
    readTime: '4 min',
    role: 'ai',
    analogyTitle: 'Waiters, Doorbells & Valet Keys',
    analogyBody:
      'You don’t need to build APIs to understand them. An **API** is simply a waiter: you hand over a structured order ("give me today’s weather for Chicago"), and the waiter brings back a card from the kitchen. A **Webhook** is a doorbell: instead of checking the porch every 5 minutes, you give an app a special n8n URL so it rings your workflow the instant something happens.',
    coreIdea: [
      '**Credentials** are like hotel keycards or valet keys—you connect your Google or Slack account once in n8n, and n8n stores it securely so you never paste passwords into nodes.',
      '**Pin Data** lets you freeze a real test card on your Trigger so you can tweak later steps 20 times without re-submitting a real form.',
      '**HTTP Request** is the universal "custom waiter" node: if an app doesn’t have a built-in n8n box yet, you can still talk to it using its web address.',
    ],
    n8nTranslation: [
      {
        plainTerm: 'The Instant Doorbell URL',
        n8nTerm: 'Webhook Trigger',
        meaning: 'Has a Test URL (while building) and a Production URL (when Active).',
      },
      {
        plainTerm: 'Your Saved App Keycard',
        n8nTerm: 'Credentials',
        meaning: 'Reusable, encrypted connection to Gmail, Notion, OpenAI, Slack, etc.',
      },
      {
        plainTerm: 'Freeze Sample Data While Building',
        n8nTerm: 'Pin Data',
        meaning: 'Saves a sample output card on a node so you can test safely offline.',
      },
    ],
    commonMistake: {
      mistake: 'Pasting the "Test Webhook URL" into a live website form, then wondering why it stops working when you close the n8n editor.',
      fix: 'Use the Test URL only while clicking "Listen for test event". Switch to the Production URL and activate the workflow before going live.',
    },
    playground: 'api-waiter',
    quiz: [
      {
        id: 'q6-1',
        question: 'Why is a Webhook faster and cleaner than checking an app every 5 minutes?',
        options: [
          'The other app notifies n8n immediately the moment an event occurs',
          'Webhooks delete old spreadsheets',
          'Webhooks work without an internet connection',
        ],
        correctIndex: 0,
        explanation: 'A Webhook is push-based (like a doorbell): n8n only wakes up when the event actually happens.',
      },
      {
        id: 'q6-2',
        question: 'What does "Pin Data" help you do while building a workflow?',
        options: [
          'Lock a workflow so nobody can view it',
          'Reuse one captured sample data card repeatedly without re-triggering the real app',
          'Publish your website to Google',
        ],
        correctIndex: 1,
        explanation: 'Pinning data freezes a real sample record on the node so you can build and test downstream nodes safely.',
      },
    ],
  },
];
