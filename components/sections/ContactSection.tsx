"use client";

import * as React from "react";
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Paperclip,
  Send,
  ArrowUpRight,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { profileConfig } from "@/content/portfolio-data";
import {
  initialFormValues,
  opportunityTypes,
  type FormErrors,
  type FormValues,
} from "@/components/portfolio/content";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export function ContactSection() {
  const [values, setValues] = React.useState<FormValues>(initialFormValues);
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [successMessage, setSuccessMessage] = React.useState("");
  const [serverError, setServerError] = React.useState("");
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [copiedEmail, setCopiedEmail] = React.useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profileConfig.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback: ignore if clipboard API unavailable
    }
  }

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    setSelectedFile(file);
    if (file && file.size > MAX_FILE_SIZE) {
      setErrors((prev) => ({ ...prev, file: "Please upload a file smaller than 5MB." }));
    } else {
      setErrors((prev) => ({ ...prev, file: undefined }));
    }
  }

  function validateForm(): boolean {
    const nextErrors: FormErrors = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }
    if (!values.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!values.description.trim()) {
      nextErrors.description = "Please include a short message.";
    } else if (values.description.trim().length < 15) {
      nextErrors.description = "Please add a little more context (at least 15 characters).";
    }
    if (selectedFile && selectedFile.size > MAX_FILE_SIZE) {
      nextErrors.file = "Please upload a file smaller than 5MB.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccessMessage("");
    setServerError("");

    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("fullName", values.fullName.trim());
      formData.append("email", values.email.trim());
      formData.append("phone", values.phone.trim());
      formData.append("projectType", values.opportunityType);
      formData.append("budget", "");
      formData.append("timeline", "");
      formData.append("description", values.description.trim());
      formData.append("company", values.company.trim());

      if (selectedFile) {
        formData.append("attachment", selectedFile);
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      const result = (await response.json()) as { error?: string; message?: string };

      if (!response.ok) {
        throw new Error(result.error || "Unable to send your message right now.");
      }

      setSuccessMessage(result.message || "Thanks! I’ll get back to you within 24 hours.");
      setValues(initialFormValues);
      setSelectedFile(null);
      setErrors({});
      event.currentTarget.reset();
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : "Unable to send right now. Please try emailing directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const mailtoFallbackHref = `mailto:${profileConfig.email}?subject=${encodeURIComponent(
    `[${values.opportunityType}] Inquiry from ${values.fullName || "Portfolio Visitor"}`
  )}&body=${encodeURIComponent(
    `${values.description || "Hi Aryan,"}\n\nFrom: ${values.fullName} (${values.email})${
      values.company ? `\nCompany: ${values.company}` : ""
    }`
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#0B0C0F] py-16 lg:py-24"
    >
      <div className="section-shell space-y-10">
        {/* Section Header */}
        <div className="space-y-2 border-b border-[#242833] pb-6">
          <p className="section-eyebrow">07 / Contact</p>
          <h2 id="contact-heading" className="section-heading">
            Have an idea? Let&apos;s build something useful.
          </h2>
        </div>

        {/* Split Card */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column */}
          <div className="flex flex-col justify-between space-y-6 rounded-lg border border-[#242833] bg-[#12141A] p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="inline-flex w-fit items-center gap-2 rounded border border-[#22C55E]/30 bg-[#22C55E]/10 px-3 py-1.5 font-mono text-xs text-[#22C55E]">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
                <span>Open to Full-Time &amp; Freelance Opportunities</span>
              </div>

              <p className="text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                Available for full-time Software Engineer roles (Flutter, Full-Stack, Backend, or
                AI product engineering) and selective freelance product collaborations.
              </p>

              {/* Direct Channels */}
              <div className="space-y-3 border-t border-[#242833] pt-5">
                {/* Email with copy */}
                <div className="flex items-center justify-between gap-3 rounded border border-[#242833] bg-[#171A21] p-3.5">
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                      Direct Email
                    </div>
                    <a
                      href={`mailto:${profileConfig.email}`}
                      className="mt-0.5 block truncate font-mono text-xs font-medium text-[#F3F4F6] hover:text-[#3B82F6] sm:text-sm"
                    >
                      {profileConfig.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded border border-[#242833] bg-[#12141A] px-2.5 font-mono text-[11px] text-[#D1D5DB] transition-colors hover:border-[#363C4D] hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={13} className="text-[#22C55E]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn & GitHub */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={profileConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[56px] items-center justify-between rounded border border-[#242833] bg-[#171A21] px-3.5 py-2.5 transition-colors hover:border-[#363C4D]"
                  >
                    <div className="flex items-center gap-2.5">
                      <LinkedInIcon size={16} className="text-[#3B82F6]" />
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                          LinkedIn
                        </div>
                        <div className="font-mono text-xs text-[#F3F4F6]">Connect</div>
                      </div>
                    </div>
                    <ArrowUpRight size={14} className="text-[#6B7280]" aria-hidden="true" />
                  </a>

                  <a
                    href={profileConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[56px] items-center justify-between rounded border border-[#242833] bg-[#171A21] px-3.5 py-2.5 transition-colors hover:border-[#363C4D]"
                  >
                    <div className="flex items-center gap-2.5">
                      <GitHubIcon size={16} className="text-[#F3F4F6]" />
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                          GitHub
                        </div>
                        <div className="font-mono text-xs text-[#F3F4F6]">AryanArora512</div>
                      </div>
                    </div>
                    <ArrowUpRight size={14} className="text-[#6B7280]" aria-hidden="true" />
                  </a>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2.5 rounded border border-[#242833] bg-[#171A21] px-3.5 py-3 font-mono text-xs text-[#9CA3AF]">
                  <MapPin size={15} className="shrink-0 text-[#3B82F6]" aria-hidden="true" />
                  <span>
                    {profileConfig.location} · Open to Remote &amp; Relocation
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#242833] pt-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
                Collaboration Focus
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#D1D5DB]">
                <li className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#3B82F6]" aria-hidden="true" />
                  <span>Full-time Software / Flutter / Full-Stack Engineer roles</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#3B82F6]" aria-hidden="true" />
                  <span>Freelance mobile, FastAPI backend, web &amp; AI product builds</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label="Portfolio contact form"
            className="rounded-lg border border-[#242833] bg-[#12141A] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="border-b border-[#242833] pb-4">
              <h3 className="font-display text-xl font-bold text-[#F3F4F6]">
                Send a Message
              </h3>
              <p className="mt-1 text-xs text-[#9CA3AF]">
                Share a role description, product idea, or engineering brief.
              </p>
            </div>

            {/* Honeypot */}
            <div className="hidden" aria-hidden="true" tabIndex={-1}>
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                autoComplete="off"
                tabIndex={-1}
                onChange={() => undefined}
              />
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]"
                >
                  Full Name <span className="text-[#3B82F6]">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.fullName}
                  onChange={handleChange}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? "fullName-error" : undefined}
                  className="min-h-[44px] w-full rounded border border-[#242833] bg-[#0B0C0F] px-3.5 py-2.5 text-sm text-[#F3F4F6] placeholder:text-[#6B7280] focus:border-[#3B82F6] focus:outline-none"
                />
                {errors.fullName ? (
                  <p id="fullName-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.fullName}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]"
                >
                  Email Address <span className="text-[#3B82F6]">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={values.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className="min-h-[44px] w-full rounded border border-[#242833] bg-[#0B0C0F] px-3.5 py-2.5 text-sm text-[#F3F4F6] placeholder:text-[#6B7280] focus:border-[#3B82F6] focus:outline-none"
                />
                {errors.email ? (
                  <p id="email-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="company"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]"
                >
                  Company / Team (Optional)
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={values.company}
                  onChange={handleChange}
                  placeholder="Company or organization"
                  className="min-h-[44px] w-full rounded border border-[#242833] bg-[#0B0C0F] px-3.5 py-2.5 text-sm text-[#F3F4F6] placeholder:text-[#6B7280] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="opportunityType"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]"
                >
                  Opportunity Type
                </label>
                <select
                  id="opportunityType"
                  name="opportunityType"
                  value={values.opportunityType}
                  onChange={handleChange}
                  className="min-h-[44px] w-full rounded border border-[#242833] bg-[#0B0C0F] px-3.5 py-2.5 text-sm text-[#F3F4F6] focus:border-[#3B82F6] focus:outline-none"
                >
                  {opportunityTypes.map((type) => (
                    <option key={type} value={type} className="bg-[#12141A] text-[#F3F4F6]">
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="description"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]"
              >
                Message / Project Scope <span className="text-[#3B82F6]">*</span>
              </label>
              <textarea
                id="description"
                name="description"
                rows={5}
                required
                value={values.description}
                onChange={handleChange}
                placeholder="Tell me about the role, project goals, stack, or timeline..."
                aria-invalid={Boolean(errors.description)}
                aria-describedby={errors.description ? "description-error" : undefined}
                className="w-full rounded border border-[#242833] bg-[#0B0C0F] px-3.5 py-2.5 text-sm text-[#F3F4F6] placeholder:text-[#6B7280] focus:border-[#3B82F6] focus:outline-none"
              />
              {errors.description ? (
                <p id="description-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                  {errors.description}
                </p>
              ) : null}
            </div>

            {/* Optional Attachment */}
            <div className="mt-4">
              <label
                htmlFor="attachment"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]"
              >
                Attachment <span className="text-[#6B7280]">(Optional · Max 5MB)</span>
              </label>
              <label
                htmlFor="attachment"
                className="flex min-h-[44px] cursor-pointer items-center justify-between gap-3 rounded border border-[#242833] bg-[#0B0C0F] px-3.5 py-2.5 text-xs text-[#9CA3AF] transition-colors hover:border-[#363C4D]"
              >
                <span className="flex items-center gap-2 truncate">
                  <Paperclip size={14} className="shrink-0 text-[#6B7280]" aria-hidden="true" />
                  <span className="truncate">
                    {selectedFile ? selectedFile.name : "Job spec, brief, or document"}
                  </span>
                </span>
                <span className="shrink-0 rounded border border-[#242833] bg-[#171A21] px-2.5 py-1 font-mono text-[11px] text-[#D1D5DB]">
                  Browse
                </span>
              </label>
              <input
                id="attachment"
                name="attachment"
                type="file"
                onChange={handleFileChange}
                className="sr-only"
              />
              {errors.file ? (
                <p role="alert" className="mt-1.5 text-xs text-rose-400">
                  {errors.file}
                </p>
              ) : null}
            </div>

            {successMessage ? (
              <div
                role="status"
                className="mt-4 rounded border border-[#22C55E]/30 bg-[#22C55E]/10 px-4 py-3 text-xs text-[#D1FAE5]"
              >
                {successMessage}
              </div>
            ) : null}

            {serverError ? (
              <div
                role="alert"
                className="mt-4 space-y-2 rounded border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200"
              >
                <p>{serverError}</p>
                <a
                  href={mailtoFallbackHref}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#3B82F6] hover:underline"
                >
                  <Mail size={13} aria-hidden="true" />
                  <span>Open prefilled message in your email app</span>
                </a>
              </div>
            ) : null}

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded bg-[#3B82F6] px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#2563EB] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send size={14} aria-hidden="true" />
                <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
              </button>

              <a
                href={mailtoFallbackHref}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
              >
                <Mail size={13} aria-hidden="true" />
                <span>Or email directly</span>
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
