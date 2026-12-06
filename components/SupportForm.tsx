"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

interface SupportFormProps {
  onSuccess?: () => void;
}

const MAX_NAME_LEN = 80;
const MAX_EMAIL_LEN = 160;
const MAX_SUBJECT_LEN = 120;
const MIN_MESSAGE_LEN = 10;
const MAX_MESSAGE_LEN = 2000;
const SUBMIT_COOLDOWN_SECONDS = 15;

const STRICT_EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

const INPUT_CLASS =
  "mt-1.5 w-full rounded-2xl border border-white/80 bg-white/75 px-4 py-2.5 text-sm text-[#0B1120] ring-1 ring-slate-200/70 backdrop-blur-md placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-white/15 dark:bg-white/5 dark:text-white dark:ring-white/10 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-white/10";

export function SupportForm({ onSuccess }: SupportFormProps) {
  const uid = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [cooldownLeft, setCooldownLeft] = useState(0);
  const lastSubmitTsRef = useRef<number>(0);

  useEffect(() => {
    if (cooldownLeft <= 0) return;
    const timer = window.setTimeout(() => {
      setCooldownLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [cooldownLeft]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting" || cooldownLeft > 0) return;

    const now = Date.now();
    if (now - lastSubmitTsRef.current < 1500) {
      return;
    }
    lastSubmitTsRef.current = now;

    if (botcheck.trim().length > 0) {
      setStatus("success");
      setFeedback("Message sent! Thanks for reaching out—we'll reply soon.");
      return;
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2 || cleanName.length > MAX_NAME_LEN) {
      setStatus("error");
      setFeedback(`Please enter your name (2–${MAX_NAME_LEN} characters).`);
      return;
    }

    if (
      cleanEmail.length > MAX_EMAIL_LEN ||
      !STRICT_EMAIL_REGEX.test(cleanEmail)
    ) {
      setStatus("error");
      setFeedback("Please enter a valid email address so we can reply.");
      return;
    }

    if (cleanSubject.length < 3 || cleanSubject.length > MAX_SUBJECT_LEN) {
      setStatus("error");
      setFeedback(
        `Please enter a short subject (3–${MAX_SUBJECT_LEN} characters).`
      );
      return;
    }

    if (
      cleanMessage.length < MIN_MESSAGE_LEN ||
      cleanMessage.length > MAX_MESSAGE_LEN
    ) {
      setStatus("error");
      setFeedback(
        `Please enter a message between ${MIN_MESSAGE_LEN} and ${MAX_MESSAGE_LEN} characters.`
      );
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      setStatus("error");
      setFeedback(
        "Support form is not configured yet (NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is unset). Please configure it in Cloudflare Pages Environment Variables or open an issue on siyaskc/NetGit."
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[NetGit Support] ${cleanSubject}`,
          from_name: "NetGit Support Form",
          name: cleanName,
          email: cleanEmail,
          replyto: cleanEmail,
          message: cleanMessage,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
      } | null;

      if (!response.ok || !data?.success) {
        setStatus("error");
        setFeedback(
          "Could not deliver your message right now. Please try again shortly."
        );
        return;
      }

      setStatus("success");
      setFeedback("Message sent! Thanks for reaching out—we'll reply soon.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setCooldownLeft(SUBMIT_COOLDOWN_SECONDS);
      if (onSuccess) {
        onSuccess();
      }
    } catch {
      setStatus("error");
      setFeedback("Network timeout while sending message. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <input
        type="text"
        name="botcheck"
        value={botcheck}
        onChange={(e) => setBotcheck(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${uid}-name`}
            className="block text-xs font-medium text-[#475569] dark:text-slate-300"
          >
            Your Name
          </label>
          <input
            id={`${uid}-name`}
            type="text"
            required
            minLength={2}
            maxLength={MAX_NAME_LEN}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor={`${uid}-email`}
            className="block text-xs font-medium text-[#475569] dark:text-slate-300"
          >
            Your Email
          </label>
          <input
            id={`${uid}-email`}
            type="email"
            required
            maxLength={MAX_EMAIL_LEN}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={`${uid}-subject`}
          className="block text-xs font-medium text-[#475569] dark:text-slate-300"
        >
          Subject
        </label>
        <input
          id={`${uid}-subject`}
          type="text"
          required
          minLength={3}
          maxLength={MAX_SUBJECT_LEN}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Bug report, enterprise question, or feedback"
          className={INPUT_CLASS}
        />
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label
            htmlFor={`${uid}-message`}
            className="block text-xs font-medium text-[#475569] dark:text-slate-300"
          >
            Message / Review
          </label>
          <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
            {message.length}/{MAX_MESSAGE_LEN}
          </span>
        </div>
        <textarea
          id={`${uid}-message`}
          required
          minLength={MIN_MESSAGE_LEN}
          maxLength={MAX_MESSAGE_LEN}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share a question, bug report, or feedback on NetGit..."
          className={`${INPUT_CLASS} resize-y`}
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="rounded-2xl border border-amber-300/80 bg-amber-50/90 px-4 py-2.5 text-xs font-medium text-amber-950 dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-200"
        >
          {feedback}
        </div>
      )}

      {status === "success" && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-2xl border border-emerald-300/80 bg-emerald-50/90 px-4 py-2.5 text-xs font-medium text-emerald-900 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting" || cooldownLeft > 0}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(37,99,235,0.28)] transition-all hover:bg-blue-700 hover:shadow-[0_14px_30px_rgba(37,99,235,0.36)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Sending...</span>
          </>
        ) : cooldownLeft > 0 ? (
          <span>Please wait {cooldownLeft}s before resending</span>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Send Message</span>
          </>
        )}
      </button>
    </form>
  );
}
