import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy } from 'lucide-react';
import { Link, usePageMeta, useRouter } from '../components/RouterContext';
import { Reveal } from '../components/Spatial3D';
import { SERVICE_NEED_CATEGORIES, SERVICES_REGISTRY } from '../config/servicesData';
import { SITE_CONFIG } from '../config/siteConfig';

const QUICK_TOPIC_STARTERS = [
  {
    label: 'Build a clean website',
    serviceValue: 'website-design-development',
    starterText: 'We would like a clean, mobile-friendly website for our organisation that is easy to update.',
  },
  {
    label: 'Organise scattered records',
    serviceValue: 'data-management-analytics',
    starterText: 'Our team tracks information across multiple spreadsheets and files, and we want a simpler system.',
  },
  {
    label: 'Build a custom app or tool',
    serviceValue: 'mobile-application-development',
    starterText: 'We have an idea for a custom web or mobile application to simplify our daily team workflows.',
  },
  {
    label: 'Not sure where to start',
    serviceValue: 'not-sure-yet',
    starterText: 'We are not sure which technology option fits best yet—we would love to explain our work and explore ideas together.',
  },
] as const;

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  serviceInterest: string;
  description: string;
  consentAccepted: boolean;
  website: string; // Honeypot
}

interface SubmissionReceipt {
  referenceId: string;
  submittedAt: string;
  fullName: string;
  serviceInterest: string;
}

export function ContactPage() {
  usePageMeta(
    "Let's Talk — Tell Us What You're Working On",
    "Have an idea, a challenge, or something you want to improve? You don't need to have everything figured out — tell NEXAARTH a little about what you need."
  );

  const { searchParams, navigate } = useRouter();
  const initialServiceParam = searchParams.get('service') || '';
  const initialTopicParam = searchParams.get('topic') || '';

  const [values, setValues] = useState<FormValues>(() => ({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    serviceInterest: initialServiceParam,
    description: initialTopicParam
      ? `I would love to talk about ${initialTopicParam}. `
      : '',
    consentAccepted: false,
    website: '',
  }));

  useEffect(() => {
    if (!initialServiceParam && !initialTopicParam) return;
    setValues((prev) => ({
      ...prev,
      serviceInterest: initialServiceParam || prev.serviceInterest,
      description: initialTopicParam
        ? `I would love to talk about ${initialTopicParam}. `
        : prev.description,
    }));
  }, [initialServiceParam, initialTopicParam]);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);
  const [copiedContact, setCopiedContact] = useState<'email' | 'phone' | null>(null);

  const groupedHelpOptions = [
    {
      group: 'Start Here',
      options: [
        { value: 'not-sure-yet', label: "I'm not sure what solution I need yet" },
        { value: 'product-collaboration', label: 'Exploring a future digital tool or product idea' },
      ],
    },
    {
      group: 'By Everyday Goal',
      options: SERVICE_NEED_CATEGORIES.map((cat) => ({
        value: cat.id,
        label: `${cat.title} — ${cat.items.slice(0, 2).join(', ')}`,
      })),
    },
    {
      group: 'Specific Services',
      options: SERVICES_REGISTRY.map((s) => ({
        value: s.slug,
        label: s.published ? s.title : `${s.title} (${s.availabilityLabel})`,
      })),
    },
  ];

  const helpOptions = groupedHelpOptions.flatMap((section) => section.options);

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const copyTextSafely = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below for restricted iframe contexts
    }
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      return copied;
    } catch {
      return false;
    }
  };

  const handleCopyContact = async (kind: 'email' | 'phone', text: string) => {
    const ok = await copyTextSafely(text);
    if (ok) {
      setCopiedContact(kind);
      setTimeout(() => setCopiedContact(null), 2000);
    }
  };

  const validateClient = (data: FormValues): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (data.fullName.trim().length < 2) {
      errors.fullName = 'Please share your name so we know who we are replying to.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (data.phone.trim() && !/^[+\d\s()\-]{7,25}$/.test(data.phone.trim())) {
      errors.phone = 'Please check the phone number format or leave it blank.';
    }
    if (!data.serviceInterest) {
      errors.serviceInterest =
        'Please pick an option above (you can choose "I\'m not sure what solution I need yet").';
    }
    if (data.description.trim().length < 15) {
      errors.description =
        'Please write a short sentence or two about what you need (at least 15 characters).';
    }
    if (!data.consentAccepted) {
      errors.consentAccepted =
        'Please tick this box so we have your permission to reply to your message.';
    }
    return errors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const clientErrors = validateClient(values);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      const firstErrorField = Object.keys(clientErrors)[0];
      document.getElementById(firstErrorField)?.focus();
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const selectedOption = helpOptions.find((o) => o.value === values.serviceInterest);
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: values.fullName,
          email: values.email,
          phone: values.phone,
          organization: values.organization,
          serviceInterest: selectedOption ? selectedOption.label : values.serviceInterest,
          description: values.description,
          budgetRange: '',
          consentAccepted: values.consentAccepted,
          website: values.website,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(
          data.error || 'Something went wrong while sending your message. Please try again.'
        );
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        submittedAt: data.submittedAt,
        fullName: values.fullName.trim(),
        serviceInterest: selectedOption ? selectedOption.label : values.serviceInterest,
      });
    } catch {
      setServerError(
        'We could not reach our server just now. Please try again, or email or call us directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyReference = async () => {
    if (!receipt) return;
    const ok = await copyTextSafely(receipt.referenceId);
    if (ok) {
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    }
  };

  const handleReset = () => {
    setReceipt(null);
    setServerError(null);
    setFieldErrors({});
    setValues({
      fullName: '',
      email: '',
      phone: '',
      organization: '',
      serviceInterest: '',
      description: '',
      consentAccepted: false,
      website: '',
    });
    if (initialServiceParam || initialTopicParam) {
      navigate('/contact');
    }
  };

  return (
    <div className="bg-[#FFFFFF] text-[#1E293B]">
      {/* Primary Navy Header */}
      <section className="relative navy-band bg-tech-grid text-white border-b border-[#172554] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-[500px] h-[300px] rounded-full bg-[#3B82F6]/16 blur-[110px]"
        />
        <div className="relative max-w-[1160px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#22D3EE] mb-3">
              Let&apos;s Talk
            </p>
            <h1
              className="font-display font-bold text-white leading-[1.12] tracking-[-0.02em] max-w-3xl"
              style={{ fontSize: 'clamp(2.05rem, 4vw, 3.25rem)' }}
            >
              Tell us what you&apos;re working on.
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#CBD5E1] max-w-[60ch]">
              Have an idea, a challenge or something you want to improve? We&apos;d love to hear about
              it. You don&apos;t need to have everything figured out—just tell us a little about what
              you need.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Form + Sidebar (#F1F5F9 Section Neutral) */}
      <section className="py-14 sm:py-20 bg-[#F1F5F9] bg-light-dots">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Form Column */}
            <div className="lg:col-span-8">
              {receipt ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-8 sm:p-10 surface-card-elevated rounded-2xl border border-[#3B82F6]/40 space-y-6"
                >
                  <div className="inline-flex items-center gap-2 text-[#3B82F6] font-mono text-xs uppercase tracking-[0.1em]">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    <span>Message received</span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
                    Thank you, {receipt.fullName}. We&apos;ve got your note.
                  </h2>

                  <p className="text-base leading-relaxed text-[#475569]">
                    We have safely saved your message about{' '}
                    <span className="font-semibold text-[#0B1120]">
                      {receipt.serviceInterest}
                    </span>
                    . {SITE_CONFIG.contact.responseWindow}
                  </p>

                  <div className="p-5 bg-[#0B1120] border border-[#172554] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#94A3B8] mb-1">
                        Your Reference Number
                      </p>
                      <p className="font-mono text-lg font-semibold text-[#22D3EE] tabular-nums">
                        {receipt.referenceId}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyReference}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#172554] border border-[#3B82F6]/40 hover:border-[#22D3EE] rounded-lg transition-colors whitespace-nowrap"
                    >
                      {copiedRef ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy Reference
                        </>
                      )}
                    </button>
                  </div>

                  <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-2.5 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg transition-colors"
                    >
                      Send another message
                    </button>
                    <Link
                      to="/services"
                      className="text-sm font-semibold text-[#3B82F6] hover:text-[#172554] transition-colors"
                    >
                      See how we can help
                    </Link>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="p-7 sm:p-10 surface-card-elevated rounded-2xl space-y-6"
                >
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#0B1120]">
                      Tell Us What You Need
                    </h2>
                    <p className="mt-1.5 text-sm text-[#475569]">
                      Everyday words are welcome—fields marked with * just help us reply to you.
                    </p>
                  </div>

                  {/* Quick-Start Conversation Starters */}
                  <div className="pt-1">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#64748B] mb-2.5">
                      Quick starters (click to pre-fill):
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_TOPIC_STARTERS.map((starter) => {
                        const isSelected = values.serviceInterest === starter.serviceValue;
                        return (
                          <button
                            key={starter.label}
                            type="button"
                            onClick={() => {
                              updateField('serviceInterest', starter.serviceValue);
                              if (!values.description.trim()) {
                                updateField('description', starter.starterText);
                              }
                            }}
                            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                              isSelected
                                ? 'bg-[#3B82F6] text-white border-[#3B82F6] font-semibold'
                                : 'bg-[#F1F5F9] text-[#1E293B] border-[#CBD5E1] hover:border-[#3B82F6] hover:text-[#3B82F6]'
                            }`}
                          >
                            {starter.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
                      <span>{serverError}</span>
                    </div>
                  )}

                  {/* Hidden spam honeypot */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website-field">Website</label>
                    <input
                      id="website-field"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.website}
                      onChange={(e) => setValues({ ...values, website: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-[#0B1120] mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={values.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="e.g., Priya Sharma"
                        aria-invalid={Boolean(fieldErrors.fullName)}
                        className={`w-full px-4 py-3 text-sm bg-[#F8FAFC] border rounded-lg text-[#0B1120] placeholder:text-[#64748B] focus:border-[#3B82F6] transition-colors ${
                          fieldErrors.fullName ? 'border-red-500' : 'border-[#CBD5E1]'
                        }`}
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1.5 text-xs text-red-600">{fieldErrors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[#0B1120] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="you@organisation.org"
                        aria-invalid={Boolean(fieldErrors.email)}
                        className={`w-full px-4 py-3 text-sm bg-[#F8FAFC] border rounded-lg text-[#0B1120] placeholder:text-[#64748B] focus:border-[#3B82F6] transition-colors ${
                          fieldErrors.email ? 'border-red-500' : 'border-[#CBD5E1]'
                        }`}
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 text-xs text-red-600">{fieldErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-[#0B1120] mb-1.5"
                      >
                        Phone Number{' '}
                        <span className="font-normal text-[#64748B]">(optional)</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+91 98765 43210"
                        aria-invalid={Boolean(fieldErrors.phone)}
                        className={`w-full px-4 py-3 text-sm bg-[#F8FAFC] border rounded-lg text-[#0B1120] placeholder:text-[#64748B] focus:border-[#3B82F6] transition-colors ${
                          fieldErrors.phone ? 'border-red-500' : 'border-[#CBD5E1]'
                        }`}
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1.5 text-xs text-red-600">{fieldErrors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="organization"
                        className="block text-sm font-medium text-[#0B1120] mb-1.5"
                      >
                        Organisation Name{' '}
                        <span className="font-normal text-[#64748B]">(optional)</span>
                      </label>
                      <input
                        id="organization"
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        value={values.organization}
                        onChange={(e) => updateField('organization', e.target.value)}
                        placeholder="Your non-profit, school, business, or team"
                        className="w-full px-4 py-3 text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg text-[#0B1120] placeholder:text-[#64748B] focus:border-[#3B82F6] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="serviceInterest"
                      className="block text-sm font-medium text-[#0B1120] mb-1.5"
                    >
                      What do you need help with? *
                    </label>
                    <select
                      id="serviceInterest"
                      name="serviceInterest"
                      required
                      value={values.serviceInterest}
                      onChange={(e) => updateField('serviceInterest', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.serviceInterest)}
                      className={`w-full px-4 py-3 text-sm bg-[#F8FAFC] border rounded-lg text-[#0B1120] focus:border-[#3B82F6] transition-colors ${
                        fieldErrors.serviceInterest ? 'border-red-500' : 'border-[#CBD5E1]'
                      }`}
                    >
                      <option value="">Choose an option (it&apos;s okay if you&apos;re unsure)</option>
                      {groupedHelpOptions.map((section) => (
                        <optgroup key={section.group} label={section.group}>
                          {section.options.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    {fieldErrors.serviceInterest && (
                      <p className="mt-1.5 text-xs text-red-600">
                        {fieldErrors.serviceInterest}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="description"
                      className="block text-sm font-medium text-[#0B1120] mb-1.5"
                    >
                      Tell us a little more about it *
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      required
                      rows={5}
                      value={values.description}
                      onChange={(e) => updateField('description', e.target.value)}
                      placeholder="For example: 'We keep our records in many Excel files and need a simpler way to prepare monthly reports' or 'We want a clean website for our school.'"
                      aria-invalid={Boolean(fieldErrors.description)}
                      className={`w-full px-4 py-3 text-sm bg-[#F8FAFC] border rounded-lg text-[#0B1120] placeholder:text-[#64748B] leading-relaxed focus:border-[#3B82F6] transition-colors ${
                        fieldErrors.description ? 'border-red-500' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {fieldErrors.description && (
                      <p className="mt-1.5 text-xs text-red-600">
                        {fieldErrors.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        id="consentAccepted"
                        type="checkbox"
                        checked={values.consentAccepted}
                        onChange={(e) => updateField('consentAccepted', e.target.checked)}
                        className="mt-1 w-4 h-4 accent-[#3B82F6] rounded border-[#CBD5E1]"
                      />
                      <span className="text-xs sm:text-sm leading-relaxed text-[#475569]">
                        You may store and review the details above purely to respond to my
                        message, as explained in our{' '}
                        <Link
                          to="/privacy"
                          className="underline text-[#3B82F6] hover:text-[#172554]"
                        >
                          Privacy Policy
                        </Link>
                        . *
                      </span>
                    </label>
                    {fieldErrors.consentAccepted && (
                      <p className="mt-1.5 text-xs text-red-600">
                        {fieldErrors.consentAccepted}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center px-8 py-3.5 text-sm sm:text-[15px] font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-colors shadow-[0_8px_20px_rgba(59,130,246,0.3)]"
                    >
                      {isSubmitting ? 'Sending your message...' : 'Send Your Message'}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="p-7 navy-panel text-white rounded-2xl space-y-3 shadow-[0_20px_50px_-24px_rgba(11,17,32,0.4)]">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#22D3EE]">
                  Plain English
                </p>
                <h2 className="font-display text-lg font-bold text-white">
                  No technical knowledge required
                </h2>
                <p className="text-sm leading-relaxed text-[#CBD5E1]">
                  Many people write to us knowing only the everyday problem they want to solve—not
                  what software or website they need. That is the best place to start.
                </p>
              </div>

              <div className="p-7 surface-card rounded-2xl space-y-4">
                <h2 className="font-display text-lg font-bold text-[#0B1120]">
                  Reach us directly
                </h2>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                      {SITE_CONFIG.contact.emailLabel}
                    </dt>
                    <dd className="mt-1 flex items-center justify-between gap-2">
                      <a
                        href={SITE_CONFIG.contact.emailHref}
                        className="text-[#0B1120] font-medium hover:text-[#3B82F6] transition-colors break-all"
                      >
                        {SITE_CONFIG.contact.emailValue}
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyContact('email', SITE_CONFIG.contact.emailValue)
                        }
                        aria-label="Copy email address"
                        className="p-1.5 text-[#475569] hover:text-[#3B82F6] rounded-md border border-[#CBD5E1] bg-[#F1F5F9] shrink-0 transition-colors"
                      >
                        {copiedContact === 'email' ? (
                          <Check className="w-3.5 h-3.5 text-[#3B82F6]" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                      {SITE_CONFIG.contact.phoneLabel}
                    </dt>
                    <dd className="mt-1 flex items-center justify-between gap-2">
                      <a
                        href={SITE_CONFIG.contact.phoneHref}
                        className="text-[#0B1120] font-medium hover:text-[#3B82F6] transition-colors tabular-nums"
                      >
                        {SITE_CONFIG.contact.phoneValue}
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyContact('phone', SITE_CONFIG.contact.phoneRaw)
                        }
                        aria-label="Copy phone number"
                        className="p-1.5 text-[#475569] hover:text-[#3B82F6] rounded-md border border-[#CBD5E1] bg-[#F1F5F9] shrink-0 transition-colors"
                      >
                        {copiedContact === 'phone' ? (
                          <Check className="w-3.5 h-3.5 text-[#3B82F6]" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#64748B]">
                      {SITE_CONFIG.contact.locationLabel}
                    </dt>
                    <dd className="text-[#475569] mt-0.5">
                      {SITE_CONFIG.contact.locationValue}
                    </dd>
                  </div>
                </dl>
                <p className="pt-3 border-t border-[#E2E8F0] text-xs text-[#64748B] leading-relaxed">
                  {SITE_CONFIG.contact.responseWindow}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
