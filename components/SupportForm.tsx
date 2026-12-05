"use client";

import React, { useId, useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

interface SupportFormProps {
  onSuccess?: () => void;
}

export function SupportForm({ onSuccess }: SupportFormProps) {
  const uid = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    // Silent honeypot check
    if (botcheck.trim().length > 0) {
      setStatus("success");
      setFeedback("Message sent! Thanks for reaching out—we'll reply soon.");
      return;
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || cleanMessage.length < 3) {
      setStatus("error");
      setFeedback("Please fill out your name, valid email, and message.");
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      setStatus("error");
      setFeedback(
        "Support form is not configured yet (NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is unset). Please configure it in your environment variables or open a GitHub issue on siyaskc/NetGit."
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
        body: JSON.stringify({
          access_key: accessKey,
          subject: `NetGit Support & Feedback — ${cleanName}`,
          from_name: "NetGit Support Form",
          name: cleanName,
          email: cleanEmail,
          replyto: cleanEmail,
          message: cleanMessage,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !data?.success) {
        setStatus("error");
        setFeedback(
          data?.message ||
            "Could not deliver your message right now. Please try again."
        );
        return;
      }

      setStatus("success");
      setFeedback("Message sent! Thanks for reaching out—we'll reply soon.");
      setName("");
      setEmail("");
      setMessage("");
      if (onSuccess) {
        onSuccess();
      }
    } catch {
      setStatus("error");
      setFeedback("Network error while sending message. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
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

      <div>
        <label
          htmlFor={`${uid}-name`}
          className="block text-xs font-medium text-[#475569]"
        >
          Your Name
        </label>
        <input
          id={`${uid}-name`}
          type="text"
          required
          maxLength={120}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Alex Rivera"
          className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15"
        />
      </div>

      <div>
        <label
          htmlFor={`${uid}-email`}
          className="block text-xs font-medium text-[#475569]"
        >
          Your Email
        </label>
        <input
          id={`${uid}-email`}
          type="email"
          required
          maxLength={180}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15"
        />
      </div>

      <div>
        <label
          htmlFor={`${uid}-message`}
          className="block text-xs font-medium text-[#475569]"
        >
          Message / Review
        </label>
        <textarea
          id={`${uid}-message`}
          required
          minLength={3}
          maxLength={4000}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share a question, bug report, or feedback on NetGit..."
          className="mt-1.5 w-full resize-y rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15"
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="rounded-2xl border border-amber-200 bg-amber-50/90 px-4 py-2.5 text-xs font-medium text-amber-900"
        >
          {feedback}
        </div>
      )}

      {status === "success" && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(37,99,235,0.25)] transition-all hover:bg-blue-700 hover:shadow-[0_14px_30px_rgba(37,99,235,0.32)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Sending...</span>
          </>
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
