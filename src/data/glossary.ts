export interface GlossaryEntry {
  term: string;
  category: 'Core Building Blocks' | 'Data & Mapping' | 'Logic & Flow' | 'Connecting Apps';
  plainDefinition: string;
  analogy: string;
  whereInN8n: string;
}

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'Workflow',
    category: 'Core Building Blocks',
    plainDefinition: 'A complete step-by-step automation made of connected nodes.',
    analogy: 'A kitchen recipe or factory assembly line from start to finish.',
    whereInN8n: 'The main dot-grid canvas where you place and wire boxes together.',
  },
  {
    term: 'Node',
    category: 'Core Building Blocks',
    plainDefinition: 'One single step or building block inside a workflow.',
    analogy: 'One worker on the assembly line who performs one specific task.',
    whereInN8n: 'Each rounded square card on the canvas (Trigger, Gmail, IF, Slack, etc.).',
  },
  {
    term: 'Trigger',
    category: 'Core Building Blocks',
    plainDefinition: 'The starting event that wakes up a workflow and kicks it off.',
    analogy: 'An alarm clock ringing at 8 AM or a doorbell ringing when a visitor arrives.',
    whereInN8n: 'The very first node on the left with a small lightning bolt icon.',
  },
  {
    term: 'Execution',
    category: 'Core Building Blocks',
    plainDefinition: 'One single run of your workflow from start to finish.',
    analogy: 'One completed batch of cookies baked from your recipe.',
    whereInN8n: 'Listed in the "Executions" tab so you can inspect past successes or errors.',
  },
  {
    term: 'Active vs. Test Mode',
    category: 'Core Building Blocks',
    plainDefinition: 'Test mode runs only when you click a button; Active mode runs automatically 24/7.',
    analogy: 'Practicing a presentation in your room vs. going live on stage.',
    whereInN8n: 'The "Active" toggle switch at the top-right of the workflow editor.',
  },
  {
    term: 'Item',
    category: 'Data & Mapping',
    plainDefinition: 'One individual record (like one customer, one email, or one row) moving through your workflow.',
    analogy: 'A single index card passed from worker to worker.',
    whereInN8n: 'Shown as "1 item" or "5 items" in the Output panel of every node.',
  },
  {
    term: 'JSON',
    category: 'Data & Mapping',
    plainDefinition: 'A neat text format computers use to label and share information using curly braces and quotes.',
    analogy: 'An index card written in a strict fill-in-the-blank template so machines never misread it.',
    whereInN8n: 'The "JSON" tab inside a node’s Input or Output panel (next to Table and Schema).',
  },
  {
    term: 'Key & Value',
    category: 'Data & Mapping',
    plainDefinition: 'A Key is the label (like "email"), and the Value is what is inside (like "sam@acme.com").',
    analogy: 'The printed box label "First Name:" and the handwritten answer "Sam".',
    whereInN8n: 'Visible side-by-side in Schema, Table, and JSON views.',
  },
  {
    term: 'Expression',
    category: 'Data & Mapping',
    plainDefinition: 'A dynamic placeholder that pulls live data from an earlier node.',
    analogy: 'Mail-merge tags like [First Name] in a personalized newsletter.',
    whereInN8n: 'Green-highlighted pills wrapped in `{{ ... }}` inside node fields.',
  },
  {
    term: 'Pin Data',
    category: 'Data & Mapping',
    plainDefinition: 'Freezing a sample output on a node so you can re-test later steps without calling the real app again.',
    analogy: 'Photocopying one customer order so you can practice packaging without placing 10 real orders.',
    whereInN8n: 'The thumbtack / "Pin data" button in a node’s Output panel.',
  },
  {
    term: 'Binary Data',
    category: 'Data & Mapping',
    plainDefinition: 'Actual files—such as PDFs, images, audio clips, or receipts—rather than plain text.',
    analogy: 'A physical photo or PDF attachment clipped to the back of your index card.',
    whereInN8n: 'The "Binary" tab next to JSON/Table when handling emails or Google Drive files.',
  },
  {
    term: 'IF Node',
    category: 'Logic & Flow',
    plainDefinition: 'Checks a condition and sends items down either a True path or a False path.',
    analogy: 'A fork in the road: "Is the package fragile? Yes -> Left, No -> Right."',
    whereInN8n: 'Logic category; has two output ports labeled `true` and `false`.',
  },
  {
    term: 'Switch Node',
    category: 'Logic & Flow',
    plainDefinition: 'Routes items into 3 or more separate branches based on matching rules.',
    analogy: 'Mailroom cubbies labeled Sales, Support, Billing, and Press.',
    whereInN8n: 'Logic category; outputs numbered 0, 1, 2, 3, or named routes.',
  },
  {
    term: 'Filter Node',
    category: 'Logic & Flow',
    plainDefinition: 'Keeps only items that match your rule and stops everything else.',
    analogy: 'A club bouncer checking a guest list at the door.',
    whereInN8n: 'Logic category; items that don’t match simply do not continue.',
  },
  {
    term: 'Aggregate Node',
    category: 'Logic & Flow',
    plainDefinition: 'Combines multiple separate items into one single bundled item.',
    analogy: 'Putting 10 separate sticky notes into one folder before handing it to your boss.',
    whereInN8n: 'Data Transformation category; great before sending a single digest email.',
  },
  {
    term: 'Merge Node',
    category: 'Logic & Flow',
    plainDefinition: 'Brings two separate workflow branches back together or matches records by a shared ID.',
    analogy: 'Matching a list of customer names with a separate list of their recent orders.',
    whereInN8n: 'Flow / Logic category; accepts two input wires on the left.',
  },
  {
    term: 'Error Workflow',
    category: 'Logic & Flow',
    plainDefinition: 'A backup safety-net workflow that alerts you if any main workflow fails.',
    analogy: 'A smoke alarm that texts you if the kitchen oven trips a breaker.',
    whereInN8n: 'Workflow Settings -> "Error Workflow" dropdown.',
  },
  {
    term: 'Credentials',
    category: 'Connecting Apps',
    plainDefinition: 'Your saved, encrypted login permission so n8n can talk to apps like Gmail, Slack, or Notion.',
    analogy: 'A valet key that lets n8n drive your car without seeing your master password.',
    whereInN8n: 'The "Credential to connect with" dropdown inside any app node.',
  },
  {
    term: 'OAuth',
    category: 'Connecting Apps',
    plainDefinition: 'The familiar "Sign in with Google / Slack" popup that grants safe permission with one click.',
    analogy: 'Showing your ID badge at reception instead of handing over your house keys.',
    whereInN8n: 'Inside Credential setup for Google, Slack, Microsoft, Notion, and more.',
  },
  {
    term: 'API & API Key',
    category: 'Connecting Apps',
    plainDefinition: 'An API is how two software apps talk politely; an API Key is the secret passkey proving who you are.',
    analogy: 'A restaurant waiter (API) and your VIP membership card (API Key).',
    whereInN8n: 'Used inside Credential setup for tools like OpenAI, Stripe, or Airtable.',
  },
  {
    term: 'Webhook',
    category: 'Connecting Apps',
    plainDefinition: 'A special web address n8n gives you so other apps can notify n8n the exact second something happens.',
    analogy: 'Giving a delivery driver your doorbell number instead of peeking out the window every 5 minutes.',
    whereInN8n: 'The "Webhook" Trigger node (provides a Test URL and a Production URL).',
  },
  {
    term: 'HTTP Request Node',
    category: 'Connecting Apps',
    plainDefinition: 'A universal connector node that lets n8n talk to almost any web service—even if no built-in node exists yet.',
    analogy: 'A universal adapter plug when traveling abroad.',
    whereInN8n: 'Core nodes; useful for fetching public weather, currency rates, or custom app endpoints.',
  },
];
