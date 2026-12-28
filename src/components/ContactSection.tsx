import { useRef, useState, type FormEvent } from 'react';
import {
  BRIEF_FORMATS,
  CONTACT_DETAILS,
  type BriefFormat,
} from '../data/studioData';
import {
  buildEmailDraft,
  buildMailtoUrl,
  validateContactForm,
  type ContactFormErrors,
} from '../utils/studioLogic';

export function ContactSection() {
  const manualRef = useRef<HTMLTextAreaElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [format, setFormat] = useState<BriefFormat>('Trial reel · $20');
  const [footageLink, setFootageLink] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [manualText, setManualText] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm({ name, email, message });
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setSubmitted(false);
      setStatus('');
      return;
    }

    const draft = buildEmailDraft(format, message, name, email, footageLink);
    setSubmitted(true);
    setStatus(
      'Your project brief is ready. If your email app did not open, copy the brief below and email us directly.'
    );
    setManualText(null);
    window.location.href = buildMailtoUrl(CONTACT_DETAILS.email, draft);
  };

  const handleCopy = async () => {
    const draft = buildEmailDraft(format, message, name, email, footageLink);
    try {
      await navigator.clipboard.writeText(draft.clipboardText);
      setManualText(null);
      setStatus('Brief copied. Paste it into an email to YAVA.');
    } catch {
      setManualText(draft.clipboardText);
      setStatus('Copy the selected brief below and paste it into your email.');
      window.setTimeout(() => {
        manualRef.current?.focus();
        manualRef.current?.select();
      }, 0);
    }
  };

  return (
    <section
      aria-labelledby="contact-heading"
      className="min-h-[100svh] bg-[#0b0b0b] border-t border-[#282828] shadow-[0_-28px_72px_rgba(0,0,0,0.92)] py-[clamp(4.5rem,7vw,7.5rem)]"
    >
      <div className="wrap grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-[clamp(2.5rem,6vw,7rem)] max-[920px]:grid-cols-1 max-[920px]:gap-12">
        {/* Direct contact details column */}
        <div className="flex flex-col justify-between gap-10">
          <div>
            <div className="inline-flex items-center gap-[1em] font-mono text-[0.78rem] uppercase tracking-[0.14em] text-[#e6e6e6] mb-3">
              <span className="slashes" aria-hidden="true" />
              <span>Contact the studio</span>
            </div>
            <h2
              id="contact-heading"
              className="font-display uppercase font-bold text-[clamp(3.1rem,4.9vw,5.4rem)] leading-[1.01] tracking-[-0.043em] -ml-[0.024em] max-[720px]:text-[clamp(2.65rem,10.9vw,3.6rem)]"
            >
              Let&apos;s cut your next video<span className="text-[#ff2c21]">.</span>
            </h2>
            <p className="mt-5 text-[clamp(1rem,1.2vw,1.25rem)] text-[#bdbdbd] leading-[1.58] max-w-[44ch]">
              Send your footage link, deadline or a quick question. We confirm scope, pricing and
              first-cut timing before editing begins.
            </p>
          </div>

          <dl className="border-t border-[#2a2a2a] divide-y divide-[#2a2a2a]">
            <div className="py-5 flex flex-col gap-1">
              <dt className="font-mono text-[0.76rem] uppercase tracking-[0.14em] text-[#9e9e9e]">
                Lead editor
              </dt>
              <dd className="text-[1.15rem] font-bold text-[#f7f7f4]">
                {CONTACT_DETAILS.owner} ·{' '}
                <span className="font-normal text-[#bdbdbd]">{CONTACT_DETAILS.role}</span>
              </dd>
            </div>

            <div className="py-5 flex flex-col gap-1">
              <dt className="font-mono text-[0.76rem] uppercase tracking-[0.14em] text-[#9e9e9e]">
                Direct email
              </dt>
              <dd className="flex flex-col gap-1">
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="text-[1.15rem] font-bold text-[#f7f7f4] hover:text-[#ff2c21] transition-colors w-fit"
                >
                  {CONTACT_DETAILS.email}
                </a>
              </dd>
            </div>

            <div className="py-5 flex flex-col gap-1">
              <dt className="font-mono text-[0.76rem] uppercase tracking-[0.14em] text-[#9e9e9e]">
                WhatsApp
              </dt>
              <dd className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <a
                  href={CONTACT_DETAILS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-whatsapp-link"
                  className="text-[1.15rem] font-bold text-[#f7f7f4] hover:text-[#ff2c21] transition-colors w-fit tabular-nums"
                >
                  {CONTACT_DETAILS.whatsapp}
                </a>
                <a
                  href={CONTACT_DETAILS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-[#9e9e9e] hover:text-[#ff2c21] transition-colors"
                >
                  Chat on WhatsApp ↗
                </a>
              </dd>
            </div>

            <div className="py-5 flex flex-col gap-1">
              <dt className="font-mono text-[0.76rem] uppercase tracking-[0.14em] text-[#9e9e9e]">
                Location &amp; turnaround
              </dt>
              <dd className="text-[1rem] text-[#f7f7f4]">
                {CONTACT_DETAILS.location} ·{' '}
                <span className="text-[#bdbdbd]">{CONTACT_DETAILS.turnaround}</span>
              </dd>
            </div>

            <div className="py-5 flex flex-col gap-1">
              <dt className="font-mono text-[0.76rem] uppercase tracking-[0.14em] text-[#9e9e9e]">
                Availability
              </dt>
              <dd className="text-[1rem] text-[#bdbdbd]">{CONTACT_DETAILS.availability}</dd>
            </div>
          </dl>
        </div>

        {/* Full project inquiry form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          data-testid="contact-form"
          className="bg-[#121212] border border-[#2a2a2a] rounded-[8px] p-[clamp(1.5rem,3vw,2.75rem)]"
        >
          <h3 className="font-display uppercase font-bold text-[clamp(1.8rem,2.6vw,2.4rem)] leading-[1.08] tracking-[-0.03em] text-[#f7f7f4]">
            Send a brief<span className="text-[#ff2c21]">.</span>
          </h3>
          <p className="mt-2 text-[0.96rem] text-[#bdbdbd]">
            Fill in the details below and we&apos;ll reply with next steps.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-5 max-[600px]:grid-cols-1">
            <div>
              <label htmlFor="contact-name" className="block mb-2 font-bold text-[0.94rem] text-[#f7f7f4]">
                Your name
              </label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  setSubmitted(false);
                }}
                placeholder="Alex Rivera"
                aria-invalid={Boolean(errors.name)}
                className="w-full bg-[#1b1b1b] border border-[#3a3a3a] rounded-[4px] px-4 py-3 text-[1rem] text-white placeholder:text-[#8f8f8f] focus:outline focus:outline-1 focus:outline-[#ffffff] focus:outline-offset-2"
              />
              {errors.name && (
                <p role="alert" className="mt-1.5 text-[0.84rem] text-[#ff6b63]">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="block mb-2 font-bold text-[0.94rem] text-[#f7f7f4]">
                Email address
              </label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  setSubmitted(false);
                }}
                placeholder="you@brand.com"
                aria-invalid={Boolean(errors.email)}
                className="w-full bg-[#1b1b1b] border border-[#3a3a3a] rounded-[4px] px-4 py-3 text-[1rem] text-white placeholder:text-[#8f8f8f] focus:outline focus:outline-1 focus:outline-[#ffffff] focus:outline-offset-2"
              />
              {errors.email && (
                <p role="alert" className="mt-1.5 text-[0.84rem] text-[#ff6b63]">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-5 max-[600px]:grid-cols-1">
            <div>
              <label htmlFor="contact-format" className="block mb-2 font-bold text-[0.94rem] text-[#f7f7f4]">
                What do you need?
              </label>
              <div className="select-box relative">
                <select
                  id="contact-format"
                  value={format}
                  onChange={(e) => {
                    setFormat(e.target.value as BriefFormat);
                    setSubmitted(false);
                  }}
                  className="appearance-none cursor-pointer w-full bg-[#1b1b1b] border border-[#3a3a3a] rounded-[4px] py-3 pl-4 pr-10 text-[1rem] text-white focus:outline focus:outline-1 focus:outline-[#ffffff] focus:outline-offset-2"
                >
                  {BRIEF_FORMATS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="contact-link" className="block mb-2 font-bold text-[0.94rem] text-[#f7f7f4]">
                Footage or reference link{' '}
                <small className="font-normal text-[#9e9e9e] ml-1">Optional</small>
              </label>
              <input
                id="contact-link"
                type="url"
                value={footageLink}
                onChange={(e) => {
                  setFootageLink(e.target.value);
                  setSubmitted(false);
                }}
                placeholder="Drive, Dropbox or YouTube link"
                className="w-full bg-[#1b1b1b] border border-[#3a3a3a] rounded-[4px] px-4 py-3 text-[1rem] text-white placeholder:text-[#8f8f8f] focus:outline focus:outline-1 focus:outline-[#ffffff] focus:outline-offset-2"
              />
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="contact-message" className="block mb-2 font-bold text-[0.94rem] text-[#f7f7f4]">
              Project details
            </label>
            <textarea
              id="contact-message"
              rows={4}
              maxLength={1200}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                setSubmitted(false);
              }}
              placeholder="Tell us about your footage, style, number of edits and deadline."
              aria-invalid={Boolean(errors.message)}
              className="block w-full resize-y bg-[#1b1b1b] border border-[#3a3a3a] rounded-[4px] px-4 py-3 text-[1rem] text-white placeholder:text-[#8f8f8f] focus:outline focus:outline-1 focus:outline-[#ffffff] focus:outline-offset-2"
            />
            {errors.message && (
              <p role="alert" className="mt-1.5 text-[0.84rem] text-[#ff6b63]">
                {errors.message}
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            <button
              type="submit"
              className="inline-flex items-center justify-center whitespace-nowrap bg-[#dd2018] text-white font-bold text-[1rem] leading-[1.1] tracking-[-0.025em] min-h-[3.3rem] px-7 py-3 rounded-[5px] transition-colors duration-150 hover:bg-[#ff352a] active:scale-[0.97]"
            >
              Send brief
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center whitespace-nowrap font-bold text-[0.98rem] min-h-[44px] text-[#f7f7f4] underline underline-offset-[0.32rem] transition-colors hover:text-[#ff2c21]"
            >
              Copy brief
            </button>
          </div>

          {(status || submitted) && (
            <div
              role="status"
              aria-live="polite"
              data-testid="contact-status"
              className={`mt-5 text-[0.94rem] leading-[1.5] ${
                submitted ? 'text-[#f7f7f4]' : 'text-[#bdbdbd]'
              }`}
            >
              {status}
            </div>
          )}

          {manualText !== null && (
            <textarea
              ref={manualRef}
              readOnly
              rows={5}
              aria-label="Copy this project brief"
              value={manualText}
              className="mt-4 block w-full bg-[#1b1b1b] border border-[#3a3a3a] rounded-[4px] px-4 py-3 text-[0.9rem] text-[#f7f7f4]"
            />
          )}
        </form>
      </div>
    </section>
  );
}
