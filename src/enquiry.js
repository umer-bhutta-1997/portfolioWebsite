// Shared by the contact page and the api/contact function, so both check and word an enquiry the same way.

export const HELP_TYPES = [
  "AI agents",
  "Search over documents (RAG)",
  "Document automation",
  "Chatbot or assistant",
  "Model training",
  "Evaluation and testing",
  "Local or private models",
  "Architecture or team advice",
  "Not sure yet",
];

export const TIMELINES = ["As soon as possible", "In 1 to 3 months", "Later", "Just exploring"];

export const CALL_MINUTES = 30;

const LIMITS = { name: 100, email: 200, company: 100, message: 4000, timeZone: 60 };

const clean = (value) => (typeof value === "string" ? value.trim() : "");
const oneLine = (value) => clean(value).replace(/\s+/g, " ");

// Returns only known fields, trimmed.
export function normalizeEnquiry(input) {
  const data = input && typeof input === "object" ? input : {};
  return {
    kind: data.kind === "call" ? "call" : "project",
    name: oneLine(data.name),
    email: oneLine(data.email),
    company: oneLine(data.company),
    help: (Array.isArray(data.help) ? data.help : []).filter((item) => HELP_TYPES.includes(item)),
    timeline: TIMELINES.includes(data.timeline) ? data.timeline : "",
    message: clean(data.message),
    start: clean(data.start),
    timeZone: oneLine(data.timeZone),
  };
}

// Field name -> what to fix. Empty when the enquiry is ready to send.
export function validateEnquiry(enquiry, now = Date.now()) {
  const errors = {};
  if (!enquiry.name) errors.name = "Enter your name.";
  if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(enquiry.email)) errors.email = "Enter a valid email address.";
  if (enquiry.kind === "project" && enquiry.message.length < 10) {
    errors.message = "Add a sentence or two about the problem.";
  }
  if (enquiry.kind === "call") {
    const start = Date.parse(enquiry.start);
    if (Number.isNaN(start)) errors.start = "Choose a date and time.";
    else if (start <= now) errors.start = "Choose a time in the future.";
  }
  for (const [field, limit] of Object.entries(LIMITS)) {
    if (enquiry[field].length > limit) errors[field] = `Keep this under ${limit} characters.`;
  }
  return errors;
}

export function formatTime(start, timeZone) {
  const options = { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit" };
  try {
    return new Intl.DateTimeFormat("en-GB", { ...options, hour12: true, timeZone }).format(new Date(start));
  } catch {
    // Unknown time zone name.
    return new Intl.DateTimeFormat("en-GB", { ...options, hour12: true, timeZone: "UTC" }).format(new Date(start)) + " UTC";
  }
}

// Opens Google Calendar with the call filled in and the visitor invited.
function calendarLink({ name, email, message, start }) {
  const stamp = (time) => new Date(time).toISOString().replace(/[-:]|\.\d{3}/g, "");
  const begin = Date.parse(start);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `Call: ${name} and Umer Bhutta`,
    dates: `${stamp(begin)}/${stamp(begin + CALL_MINUTES * 60_000)}`,
    details: message.slice(0, 800),
    add: email,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

export function buildEmail(enquiry) {
  const { kind, name, email, company, help, timeline, message, start, timeZone } = enquiry;
  const isCall = kind === "call";
  const from = company ? `${name}, ${company}` : name;
  const subject = isCall ? `Call request: ${from}` : `Project enquiry: ${from}`;

  const rows = [
    ["Name", name],
    ["Email", email],
    ["Company", company],
    ...(isCall
      ? [
          ["Your time", formatTime(start, "Asia/Karachi")],
          ["Their time", `${formatTime(start, timeZone || "UTC")} (${timeZone || "UTC"})`],
        ]
      : []),
    ["Needs help with", help.join(", ")],
    ["Timeline", timeline],
  ].filter(([, value]) => value);

  const text = [
    "Hi Umer,",
    isCall
      ? `I'd like to book a ${CALL_MINUTES}-minute call.\n\nMy time: ${formatTime(start, timeZone || "UTC")} (${timeZone || "UTC"})\nIslamabad time: ${formatTime(start, "Asia/Karachi")}`
      : "I'd like to discuss a project.",
    help.length > 0 && `I need help with: ${help.join(", ")}`,
    timeline && `Timeline: ${timeline}`,
    message && `${isCall ? "What I'd like to talk about" : "The problem"}:\n${message}`,
    `${from}\n${email}`,
  ]
    .filter(Boolean)
    .join("\n\n");

  return { subject, text, rows, calendarUrl: isCall ? calendarLink(enquiry) : undefined };
}
