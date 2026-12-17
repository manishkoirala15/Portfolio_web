"use client";

import { FormEvent, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { isProvided, portfolioData } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type ToastState = {
  type: "success" | "error";
  message: string;
} | null;

/**
 * Two-column Contact section with details on the left and a flat bordered form on the right.
 */
export function Contact() {
  const { contact } = portfolioData;
  const hasLinkedIn = isProvided(contact.socials.linkedin);
  const prefersReduced = useReducedMotion();

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio inquiry from ${form.name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    return `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setToast(null);

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setToast({
        type: "error",
        message: "Please fill in all fields before sending your message.",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setToast({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setSubmitting(true);
    const endpoint =
      process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() || "/api/contact";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
        }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setToast({
        type: "success",
        message: "Thank you! Your message has been sent.",
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setToast({
        type: "error",
        message:
          "Could not send via server. You can use the email app link below.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <SectionHeading title={contact.heading} />

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12"
        >
          {/* Left: Intro & Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <p className="text-base leading-relaxed text-[#64748b] dark:text-[#93a1b8]">
              {contact.subheading}
            </p>

            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-xs font-medium text-[#64748b] dark:text-[#93a1b8]">
                  Email
                </dt>
                <dd className="mt-0.5 break-all">
                  <a
                    href={`mailto:${contact.email}`}
                    className="font-medium text-[#0f172a] hover:text-[#2563eb] dark:text-[#e8edf5] dark:hover:text-[#60a5fa]"
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium text-[#64748b] dark:text-[#93a1b8]">
                  Phone
                </dt>
                <dd className="mt-0.5">
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="font-medium text-[#0f172a] hover:text-[#2563eb] dark:text-[#e8edf5] dark:hover:text-[#60a5fa]"
                  >
                    {contact.phone}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium text-[#64748b] dark:text-[#93a1b8]">
                  Location
                </dt>
                <dd className="mt-0.5 font-medium text-[#0f172a] dark:text-[#e8edf5]">
                  {contact.location}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={contact.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex items-center px-4 py-2 text-xs font-medium"
              >
                GitHub
              </a>

              {hasLinkedIn && (
                <a
                  href={contact.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline inline-flex items-center px-4 py-2 text-xs font-medium"
                >
                  {contact.socials.linkedinLabel}
                </a>
              )}
            </div>
          </div>

          {/* Right: Clean Bordered Form */}
          <div className="flat-card p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-[#0f172a] dark:text-[#e8edf5]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-[#e2e8f0] bg-[#f7f9fc] px-3.5 py-2.5 text-sm text-[#0f172a] placeholder-[#64748b]/60 transition-colors focus:border-[#2563eb] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 dark:border-[#1f2c47] dark:bg-[#0b1220] dark:text-[#e8edf5] dark:placeholder-[#93a1b8]/60 dark:focus:border-[#3b82f6] dark:focus:ring-[#3b82f6]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-[#0f172a] dark:text-[#e8edf5]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-[#e2e8f0] bg-[#f7f9fc] px-3.5 py-2.5 text-sm text-[#0f172a] placeholder-[#64748b]/60 transition-colors focus:border-[#2563eb] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 dark:border-[#1f2c47] dark:bg-[#0b1220] dark:text-[#e8edf5] dark:placeholder-[#93a1b8]/60 dark:focus:border-[#3b82f6] dark:focus:ring-[#3b82f6]/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-[#0f172a] dark:text-[#e8edf5]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Internship, project, or collaboration"
                  className="w-full rounded-lg border border-[#e2e8f0] bg-[#f7f9fc] px-3.5 py-2.5 text-sm text-[#0f172a] placeholder-[#64748b]/60 transition-colors focus:border-[#2563eb] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 dark:border-[#1f2c47] dark:bg-[#0b1220] dark:text-[#e8edf5] dark:placeholder-[#93a1b8]/60 dark:focus:border-[#3b82f6] dark:focus:ring-[#3b82f6]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-[#0f172a] dark:text-[#e8edf5]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-lg border border-[#e2e8f0] bg-[#f7f9fc] px-3.5 py-2.5 text-sm text-[#0f172a] placeholder-[#64748b]/60 transition-colors focus:border-[#2563eb] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 dark:border-[#1f2c47] dark:bg-[#0b1220] dark:text-[#e8edf5] dark:placeholder-[#93a1b8]/60 dark:focus:border-[#3b82f6] dark:focus:ring-[#3b82f6]/20"
                />
              </div>

              {toast && (
                <div
                  role="status"
                  className={`flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs ${
                    toast.type === "success"
                      ? "border-[#2563eb]/30 bg-[#2563eb]/10 text-[#2563eb] dark:border-[#3b82f6]/30 dark:bg-[#3b82f6]/10 dark:text-[#60a5fa]"
                      : "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                  }`}
                >
                  {toast.type === "success" ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0" />
                  )}
                  <span>{toast.message}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary inline-flex items-center px-5 py-2.5 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Send Message"}
                </button>

                <a
                  href={buildMailtoHref()}
                  className="text-xs font-medium text-[#2563eb] underline-offset-4 hover:underline dark:text-[#3b82f6]"
                >
                  Or open in email app
                </a>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
