import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { EMAIL, LINKEDIN } from "../site";
import {
  buildEmail, CALL_MINUTES, formatTime, HELP_TYPES, normalizeEnquiry, TIMELINES, validateEnquiry,
} from "../enquiry";

const empty = {
  name: "", email: "", company: "", help: [], timeline: "", message: "", date: "", time: "", website: "",
};

// Half-hour slots from 8:00 to 20:00 in the visitor's own time.
const times = Array.from({ length: 25 }, (_, i) => {
  const hour = 8 + Math.floor(i / 2);
  const minutes = i % 2 ? "30" : "00";
  return {
    value: `${String(hour).padStart(2, "0")}:${minutes}`,
    label: `${hour % 12 || 12}:${minutes} ${hour < 12 ? "am" : "pm"}`,
  };
});

const inputClass =
  "w-full rounded-xl bg-[#111111] border border-white/15 px-4 py-3 text-base text-white placeholder:text-gray-500 " +
  "focus:outline-none focus:border-white/60 aria-[invalid=true]:border-red-400";

const toDateInput = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

function Field({ id, label, optional, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-white mb-2">
        {label} {optional && <span className="font-normal text-gray-400">(optional)</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="text-sm text-red-400 mt-2">{error}</p>}
    </div>
  );
}

function Choice({ type, name, label, checked, onChange }) {
  return (
    <label className="cursor-pointer">
      <input type={type} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="block rounded-full border border-white/15 px-4 py-2 text-sm text-gray-300 transition-colors hover:border-white/40 peer-checked:bg-white peer-checked:text-black peer-checked:border-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white">
        {label}
      </span>
    </label>
  );
}

// Shown when the site can't send the message itself, so nothing typed is lost.
function SendYourself({ email, onBack }) {
  const [copied, setCopied] = useState(false);
  const query = `${encodeURIComponent(email.subject)}&body=${encodeURIComponent(email.text)}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(`${email.subject}\n\n${email.text}`);
      setCopied(true);
    } catch {
      // Clipboard blocked: the text is on the page to select.
    }
  }

  return (
    <>
      <h2 className="text-white font-black text-2xl sm:text-3xl tracking-tight mb-3">One more step</h2>
      <p className="text-gray-300 leading-relaxed mb-6">
        The form couldn&apos;t send your message. It&apos;s ready below, so send it by email instead.
      </p>
      <div className="flex flex-wrap gap-3 mb-6">
        <a className="btn-white" href={`mailto:${EMAIL}?subject=${query}`}>Open in my email app</a>
        <a
          className="btn-ghost"
          target="_blank"
          rel="noopener noreferrer"
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${query}`}
        >
          Open in Gmail
        </a>
        <button type="button" className="btn-ghost" onClick={copy}>{copied ? "Copied" : "Copy message"}</button>
      </div>
      <pre className="card-dark p-5 text-sm text-gray-300 whitespace-pre-wrap break-words font-sans mb-6">{email.text}</pre>
      <p className="text-gray-300 text-sm mb-6">Send it to: <span className="text-white font-semibold">{EMAIL}</span></p>
      <button type="button" onClick={onBack} className="text-sm font-semibold text-white underline underline-offset-4">
        Back to the form
      </button>
    </>
  );
}

export default function ContactPage() {
  const { hash } = useLocation();
  const [kind, setKind] = useState("project");
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("editing"); // editing, sending, sent, failed
  const [sent, setSent] = useState(null);
  const formRef = useRef(null);
  const resultRef = useRef(null);

  // Set after the first render because the pre-built page doesn't know the hash.
  useEffect(() => setKind(hash === "#call" ? "call" : "project"), [hash]);

  useEffect(() => {
    if (status === "sent" || status === "failed") {
      window.scrollTo({ top: 0, behavior: "instant" });
      resultRef.current?.focus();
    }
  }, [status]);

  const isCall = kind === "call";
  const set = (field) => (event) => {
    setForm({ ...form, [field]: event.target.value });
    // Stop showing a problem as soon as the visitor starts fixing it.
    setErrors({ ...errors, [field === "date" || field === "time" ? "start" : field]: undefined });
  };
  const toggleHelp = (item) =>
    setForm({ ...form, help: form.help.includes(item) ? form.help.filter((x) => x !== item) : [...form.help, item] });

  function readEnquiry() {
    const picked = isCall && form.date && form.time ? new Date(`${form.date}T${form.time}`) : null;
    return normalizeEnquiry({
      ...form,
      kind,
      timeline: isCall ? "" : form.timeline,
      start: picked && !Number.isNaN(picked.getTime()) ? picked.toISOString() : "",
      timeZone: isCall ? Intl.DateTimeFormat().resolvedOptions().timeZone : "",
    });
  }

  async function submit(event) {
    event.preventDefault();
    const enquiry = readEnquiry();
    const found = validateEnquiry(enquiry);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // Wait for aria-invalid to reach the page, then take the visitor to the first problem.
      requestAnimationFrame(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus());
      return;
    }

    setSent(enquiry);
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...enquiry, website: form.website }),
        signal: AbortSignal.timeout(15000),
      });
      const body = await response.json();
      setStatus(response.ok && body.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  const field = (name) => ({
    id: name,
    value: form[name],
    onChange: set(name),
    className: inputClass,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  if (status === "sent" || status === "failed") {
    return (
      <main style={{ background: "#080808", minHeight: "80vh" }}>
        <div ref={resultRef} tabIndex={-1} className="max-w-2xl mx-auto px-5 py-20 focus:outline-none">
          <h1 className="sr-only">Contact Umer Bhutta</h1>
          {status === "failed" ? (
            <SendYourself email={buildEmail(sent)} onBack={() => setStatus("editing")} />
          ) : (
            <>
              <h2 className="text-white font-black text-3xl sm:text-4xl tracking-tight mb-4">
                Thanks, {sent.name.split(" ")[0]}. {sent.kind === "call" ? "Your request is in." : "Your message is in."}
              </h2>
              {sent.kind === "call" ? (
                <p className="text-gray-300 leading-relaxed">
                  You asked for {formatTime(sent.start, sent.timeZone)}. This isn&apos;t confirmed yet. I&apos;ll
                  email {sent.email} with a calendar invite, or suggest another time.
                </p>
              ) : (
                <p className="text-gray-300 leading-relaxed">
                  I&apos;ll read it and reply to {sent.email}.
                </p>
              )}
              <button
                type="button"
                className="btn-ghost mt-8"
                onClick={() => {
                  setForm({ ...empty, name: form.name, email: form.email, company: form.company });
                  setStatus("editing");
                }}
              >
                Send another message
              </button>
            </>
          )}
        </div>
      </main>
    );
  }

  const picked = isCall ? readEnquiry().start : "";
  const today = new Date();

  return (
    <main style={{ background: "#080808", minHeight: "80vh" }}>
      <div className="max-w-2xl mx-auto px-5 py-16">
        <h1
          className="font-black text-white leading-none mb-5"
          style={{ fontSize: "clamp(2.2rem, 7vw, 4rem)", letterSpacing: "-0.03em" }}
        >
          Let&apos;s talk about<br />
          <span className="text-gray-400">your project.</span>
        </h1>
        <p className="text-gray-300 leading-relaxed mb-8">
          A few details are enough to start. I read every message myself.
        </p>

        <fieldset className="mb-8">
          <legend className="sr-only">How would you like to start?</legend>
          <div className="grid grid-cols-2 gap-1 rounded-2xl border border-white/15 p-1">
            {[["project", "Send details"], ["call", "Book a call"]].map(([value, label]) => (
              <label key={value} className="cursor-pointer">
                <input
                  type="radio"
                  name="kind"
                  checked={kind === value}
                  onChange={() => {
                    setErrors({});
                    setKind(value);
                  }}
                  className="peer sr-only"
                />
                <span className="block rounded-xl py-3 text-center text-sm font-semibold text-gray-300 transition-colors peer-checked:bg-white peer-checked:text-black peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-white">
                  {label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <form ref={formRef} onSubmit={submit} noValidate className="flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Field id="name" label="Your name" error={errors.name}>
              <input type="text" autoComplete="name" required {...field("name")} />
            </Field>
            <Field id="email" label="Email" error={errors.email}>
              <input type="email" autoComplete="email" required {...field("email")} />
            </Field>
          </div>

          {isCall && (
            <div>
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <Field id="date" label="Date">
                  <input
                    type="date"
                    required
                    min={toDateInput(today)}
                    {...field("date")}
                    aria-invalid={Boolean(errors.start)}
                    aria-describedby="start-help"
                    style={{ colorScheme: "dark" }}
                  />
                </Field>
                <Field id="time" label="Time">
                  <select
                    required
                    {...field("time")}
                    aria-invalid={Boolean(errors.start)}
                    aria-describedby="start-help"
                    style={{ colorScheme: "dark" }}
                  >
                    <option value="">Choose</option>
                    {times.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                  </select>
                </Field>
              </div>
              <p id="start-help" className={`text-sm mt-2 ${errors.start ? "text-red-400" : "text-gray-400"}`}>
                {errors.start ||
                  (picked
                    ? `In Islamabad: ${formatTime(picked, "Asia/Karachi")}`
                    : `A ${CALL_MINUTES}-minute call, in your own time zone. I'll confirm by email.`)}
              </p>
            </div>
          )}

          {!isCall && (
            <Field id="company" label="Company" optional error={errors.company}>
              <input type="text" autoComplete="organization" {...field("company")} />
            </Field>
          )}

          <fieldset>
            <legend className="text-sm font-semibold text-white mb-3">
              What do you need help with? <span className="font-normal text-gray-400">(optional)</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {HELP_TYPES.map((item) => (
                <Choice
                  key={item}
                  type="checkbox"
                  name="help"
                  label={item}
                  checked={form.help.includes(item)}
                  onChange={() => toggleHelp(item)}
                />
              ))}
            </div>
          </fieldset>

          <Field
            id="message"
            label={isCall ? "What would you like to talk about?" : "What problem do you want to solve?"}
            optional={isCall}
            error={errors.message}
          >
            <textarea
              rows={isCall ? 3 : 5}
              required={!isCall}
              placeholder={isCall ? undefined : "For example: our team spends hours copying data from PDF invoices."}
              {...field("message")}
            />
          </Field>

          {!isCall && (
            <fieldset>
              <legend className="text-sm font-semibold text-white mb-3">
                When do you need it? <span className="font-normal text-gray-400">(optional)</span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {TIMELINES.map((item) => (
                  <Choice
                    key={item}
                    type="radio"
                    name="timeline"
                    label={item}
                    checked={form.timeline === item}
                    onChange={() => setForm({ ...form, timeline: item })}
                  />
                ))}
              </div>
            </fieldset>
          )}

          {/* Trap for bots; people never see it. */}
          <div aria-hidden="true" className="hidden">
            <label htmlFor="website">Leave this empty</label>
            <input id="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
          </div>

          <div>
            <button type="submit" disabled={status === "sending"} className="btn-white w-full sm:w-auto text-center justify-center disabled:opacity-60">
              {status === "sending" ? "Sending…" : isCall ? "Request this time" : "Send message"}
            </button>
            <p className="text-sm text-gray-400 leading-relaxed mt-4">
              I only use your details to reply. Prefer to write directly? Email{" "}
              <a href={`mailto:${EMAIL}`} className="text-white underline underline-offset-4 break-words">{EMAIL}</a> or message me on{" "}
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-4">LinkedIn</a>.
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}
