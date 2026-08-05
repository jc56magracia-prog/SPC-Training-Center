"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  type LucideIcon,
} from "lucide-react";
import type { ContactForm } from "@/data/types";

const initialForm: ContactForm = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactForm, string>>
  >({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function updateField(field: keyof ContactForm, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => ({
      ...current,
      [field]: undefined,
    }));
  }

  function validate() {
    const nextErrors: Partial<Record<keyof ContactForm, string>> = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!form.subject.trim()) {
      nextErrors.subject = "Subject is required.";
    }

    if (!form.message.trim()) {
      nextErrors.message = "Message is required.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess(false);

    if (!validate()) {
      window.requestAnimationFrame(() => {
        document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      });
      return;
    }

    setLoading(true);

    window.setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setForm(initialForm);
    }, 700);
  }

  return (
    <section className="advisory-page contact-page container-page py-16 lg:py-24">
      <div className="page-intro mb-12" data-reveal>
        <span className="section-badge">Contact Support</span>

        <h1 className="page-title">
          Talk with our training advisors.
        </h1>

        <p className="page-description">
          Ask about programs, schedules, enrollment support, or custom
          professional training options.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[0.85fr_1fr]">
        <div className="space-y-5" data-reveal-group>
          <ContactCard
            icon={Mail}
            title="Email"
            text="hello@trainingcenter.dev"
          />

          <ContactCard
            icon={Phone}
            title="Phone"
            text="+1 (555) 014-9200"
          />

          <ContactCard
            icon={MapPin}
            title="Address"
            text="120 Innovation Drive, Suite 400"
          />

          <ContactCard
            icon={Clock}
            title="Operating Hours"
            text="Monday to Friday, 9:00 AM - 6:00 PM"
          />

          <div className="panel p-6">
            <p className="flex items-center gap-2 font-semibold text-slate-50">
              <MessageSquare className="h-5 w-5 text-cyan-300" aria-hidden="true" />
              Support response time
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Most messages receive a response within one business day.
            </p>
          </div>

          <div className="panel relative flex min-h-64 overflow-hidden bg-tech-grid bg-[size:32px_32px] p-6" data-parallax="0.018">
            <div className="absolute inset-0 bg-linear-to-br from-cyan-400/8 via-slate-950/75 to-blue-500/8" />
            <div className="relative mt-auto max-w-sm rounded-2xl border border-slate-700/70 bg-slate-950/85 p-5 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/10 text-cyan-300">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold text-slate-100">Training campus</p>
                  <p className="mt-0.5 text-sm text-slate-400">
                    120 Innovation Drive, Suite 400
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="form-panel grid gap-5 lg:sticky lg:top-28"
          data-reveal="left"
          noValidate
        >
          {success && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-emerald-300/30 bg-emerald-400/10 p-4 text-emerald-200"
            >
              Message sent successfully. We will reply soon.
            </div>
          )}

          <Input
            label="Full name"
            value={form.fullName}
            error={errors.fullName}
            autoComplete="name"
            onChange={(value) => updateField("fullName", value)}
          />

          <Input
            label="Email"
            type="email"
            value={form.email}
            error={errors.email}
            autoComplete="email"
            onChange={(value) => updateField("email", value)}
          />

          <Input
            label="Subject"
            value={form.subject}
            error={errors.subject}
            onChange={(value) => updateField("subject", value)}
          />

          <div>
            <label htmlFor="contact-message" className="field-label">
              Message
            </label>

            <textarea
              id="contact-message"
              value={form.message}
              onChange={(event) =>
                updateField("message", event.target.value)
              }
              rows={7}
              required
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              className="field resize-y"
            />

            {errors.message && (
              <p id="contact-message-error" className="mt-2 text-sm text-red-300">
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="primary-button disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}

type ContactCardProps = {
  icon: LucideIcon;
  title: string;
  text: string;
};

function ContactCard({
  icon: Icon,
  title,
  text,
}: ContactCardProps) {
  return (
    <div className="panel flex gap-4 p-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/10 text-cyan-300">
        <Icon className="h-5 w-5" />
      </div>

      <div>
        <h2 className="font-semibold text-slate-50">{title}</h2>
        <p className="mt-1 text-sm text-slate-400">{text}</p>
      </div>
    </div>
  );
}

type InputProps = {
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
};

function Input({
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
}: InputProps) {
  const id = label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>

      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        required
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="field"
      />

      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
