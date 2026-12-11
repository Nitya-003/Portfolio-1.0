import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../../data/content';
import { useReducedMotion } from '../../hooks';
import { Button } from '../ui';
import {
  OpeningEnvelopeBanner,
  PaperPlaneIcon,
  WaxSealBadge,
} from './contact/ContactArtwork';

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.message.trim().length < 5) {
    errors.message = 'Please write a short message (at least 5 characters).';
  }
  return errors;
}

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [resumeExists, setResumeExists] = useState(false);
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [planeKey, setPlaneKey] = useState<number | null>(null);
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  // Check whether /resume.pdf exists before showing Download resume
  useEffect(() => {
    const controller = new AbortController();

    fetch('/resume.pdf', { method: 'HEAD', signal: controller.signal })
      .then((res) => {
        const contentType = res.headers.get('content-type') ?? '';
        setResumeExists(
          res.ok && contentType.toLowerCase().includes('application/pdf'),
        );
      })
      .catch(() => {
        setResumeExists(false);
      });

    return () => {
      controller.abort();
    };
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timeoutId = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timeoutId);
  }, [copied]);

  useEffect(() => {
    if (planeKey === null) return;
    const timeoutId = window.setTimeout(() => setPlaneKey(null), 950);
    return () => window.clearTimeout(timeoutId);
  }, [planeKey]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const temp = document.createElement('textarea');
        temp.value = PROFILE.email;
        temp.setAttribute('readonly', 'true');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleFieldChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const subject = `Hello from ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setErrors({});
    setSubmittedMailto(mailtoUrl);

    if (!prefersReducedMotion) {
      setPlaneKey(Date.now());
    }

    window.location.href = mailtoUrl;
  };

  return (
    <section aria-label="Contact" className="space-y-6">
      {/* Animated opening envelope */}
      <OpeningEnvelopeBanner reducedMotion={prefersReducedMotion} />

      {/* Unfolded letter on cream paper with wax seal */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0.16 : 0.36,
          delay: prefersReducedMotion ? 0 : 0.18,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="paper relative space-y-6 p-6 sm:p-8"
      >
        {/* Letter Header & Warm Greeting */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
          <div className="space-y-1.5">
            <p className="font-accent text-3xl leading-none font-bold text-[var(--text-accent-aa)]">
              A note for you
            </p>
            <h3 className="font-heading text-2xl font-bold text-[var(--text-primary)]">
              Say hello, I&apos;d love to hear from you.
            </h3>
          </div>
          <WaxSealBadge />
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          {/* Left column: Direct Email, Copy button, Stamp links & Optional Resume */}
          <div className="space-y-6">
            {/* Email card with mailto + Copy email */}
            <div className="rounded-[16px] border border-[var(--border-paper)] bg-[var(--bg-elevated)] p-4 shadow-sm">
              <p className="font-accent text-xl text-[var(--text-secondary)]">
                Write directly
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="focus-ring mt-1 inline-block break-all rounded-[6px] font-heading text-lg font-bold text-[var(--text-primary)] underline decoration-[var(--color-deep-sage)] decoration-2 underline-offset-4 hover:text-[var(--text-accent-aa)]"
              >
                {PROFILE.email}
              </a>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <Button variant="secondary" size="sm" onClick={handleCopyEmail}>
                  {copied ? 'Copied!' : 'Copy email'}
                </Button>
                <span
                  role="status"
                  aria-live="polite"
                  className="font-accent text-lg text-[var(--text-accent-aa)]"
                >
                  {copied ? 'Email copied to clipboard' : ''}
                </span>
              </div>
            </div>

            {/* Stamp-style link buttons (GitHub & LinkedIn) */}
            <div className="space-y-2.5">
              <p className="font-accent text-2xl leading-none text-[var(--text-primary)]">
                Postal stamps &amp; links
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring group relative flex flex-col justify-between rounded-[8px] border-2 border-dashed border-[var(--border-paper)] bg-[var(--bg-chip-sage)] p-3.5 text-[var(--text-primary)] no-underline shadow-sm transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-accent text-xl font-bold">
                      GitHub
                    </span>
                    <span aria-hidden="true" className="text-sm font-bold">
                      ↗
                    </span>
                  </div>
                  <span className="mt-1 text-sm text-[var(--text-secondary)]">
                    Code &amp; repositories
                  </span>
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring group relative flex flex-col justify-between rounded-[8px] border-2 border-dashed border-[var(--border-paper)] bg-[var(--bg-chip-blush)] p-3.5 text-[var(--text-on-blush)] no-underline shadow-sm transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-accent text-xl font-bold">
                      LinkedIn
                    </span>
                    <span aria-hidden="true" className="text-sm font-bold">
                      ↗
                    </span>
                  </div>
                  <span className="mt-1 text-sm opacity-85">
                    Connect &amp; say hi
                  </span>
                </a>
              </div>
            </div>

            {/* Conditional Download Resume button (only visible if /resume.pdf exists) */}
            {resumeExists ? (
              <div>
                <a
                  href="/resume.pdf"
                  download
                  className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-soft)] border border-[var(--border-paper)] bg-[var(--bg-surface)] px-5 py-2.5 text-base font-semibold text-[var(--text-primary)] no-underline shadow-[var(--shadow-soft)] transition-colors hover:bg-[var(--bg-elevated)]"
                >
                  <span>Download resume</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            ) : null}
          </div>

          {/* Right column: Validated mailto contact form */}
          <form
            noValidate
            onSubmit={handleSubmit}
            className="relative space-y-4 rounded-[16px] border border-[var(--border-paper)] bg-[var(--bg-elevated)] p-5 shadow-sm"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="block text-base font-bold text-[var(--text-primary)]"
              >
                Your name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                placeholder="Alex"
                className="focus-ring mt-1.5 w-full rounded-[12px] border border-[var(--border-paper)] bg-[var(--bg-surface-alt)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65"
              />
              {errors.name ? (
                <p
                  id="contact-name-error"
                  role="alert"
                  className="mt-1 text-sm font-semibold text-[var(--text-error)]"
                >
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-base font-bold text-[var(--text-primary)]"
              >
                Your email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? 'contact-email-error' : undefined
                }
                placeholder="alex@example.com"
                className="focus-ring mt-1.5 w-full rounded-[12px] border border-[var(--border-paper)] bg-[var(--bg-surface-alt)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65"
              />
              {errors.email ? (
                <p
                  id="contact-email-error"
                  role="alert"
                  className="mt-1 text-sm font-semibold text-[var(--text-error)]"
                >
                  {errors.email}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-base font-bold text-[var(--text-primary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={values.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? 'contact-message-error' : undefined
                }
                placeholder="Tell me what you're building or reading..."
                className="focus-ring mt-1.5 w-full resize-y rounded-[12px] border border-[var(--border-paper)] bg-[var(--bg-surface-alt)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65"
              />
              {errors.message ? (
                <p
                  id="contact-message-error"
                  role="alert"
                  className="mt-1 text-sm font-semibold text-[var(--text-error)]"
                >
                  {errors.message}
                </p>
              ) : null}
            </div>

            <div className="relative flex flex-wrap items-center gap-3 pt-1">
              <Button type="submit" variant="primary">
                <PaperPlaneIcon className="h-4 w-4" />
                <span>Send letter</span>
              </Button>

              {/* Paper-plane flight animation on send (skipped for reduced motion) */}
              <AnimatePresence>
                {planeKey !== null && !prefersReducedMotion ? (
                  <motion.div
                    key={planeKey}
                    aria-hidden="true"
                    initial={{ x: 0, y: 0, opacity: 0, scale: 0.9, rotate: 0 }}
                    animate={{
                      x: [0, 56, 150],
                      y: [0, -28, -88],
                      opacity: [0, 1, 0],
                      scale: [0.9, 1.15, 0.85],
                      rotate: [-8, -14, -20],
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease: 'easeOut' }}
                    className="pointer-events-none absolute left-28 top-1 text-[var(--color-deep-sage)]"
                  >
                    <PaperPlaneIcon className="h-7 w-7" />
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {submittedMailto ? (
              <p
                role="status"
                aria-live="polite"
                className="text-sm text-[var(--text-secondary)]"
              >
                Opening your email app…{' '}
                <a
                  href={submittedMailto}
                  className="focus-ring font-semibold text-[var(--text-accent-aa)] underline"
                >
                  Click here if it didn&apos;t open
                </a>
                .
              </p>
            ) : null}
          </form>
        </div>
      </motion.div>
    </section>
  );
}
