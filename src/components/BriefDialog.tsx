import { useEffect, useRef, useState, type FormEvent } from 'react';
import { BRIEF_FORMATS, STUDIO_EMAIL, type BriefFormat } from '../data/studioData';
import {
  buildEmailDraft,
  buildMailtoUrl,
  getBriefDialogTitle,
  isTrialFormat,
} from '../utils/studioLogic';
import { CloseIcon } from './Icons';

interface BriefDialogProps {
  open: boolean;
  initialFormat: BriefFormat;
  onClose: () => void;
}

export function BriefDialog({ open, initialFormat, onClose }: BriefDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const manualRef = useRef<HTMLTextAreaElement>(null);
  const [format, setFormat] = useState<BriefFormat>(initialFormat);
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState('');
  const [manualText, setManualText] = useState<string | null>(null);

  useEffect(() => {
    setFormat(initialFormat);
    setStatus('');
    setManualText(null);
  }, [initialFormat, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const trial = isTrialFormat(format);
  const heading = getBriefDialogTitle(format);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const draft = buildEmailDraft(format, notes);
    window.location.href = buildMailtoUrl(STUDIO_EMAIL, draft);
    setStatus('If your email app didn’t open, use Copy brief and paste it into a new email.');
  };

  const handleCopy = async () => {
    const draft = buildEmailDraft(format, notes);
    try {
      await navigator.clipboard.writeText(draft.clipboardText);
      setManualText(null);
      setStatus('Brief copied. Paste it into an email to YAVA.');
    } catch {
      setManualText(draft.clipboardText);
      setStatus('Copy the selected text and paste it into your email.');
      window.setTimeout(() => {
        manualRef.current?.focus();
        manualRef.current?.select();
      }, 0);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id="brief"
      aria-labelledby="briefTitle"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          dialogRef.current?.close();
        }
      }}
      className="yava-dialog"
    >
      <div className="p-[clamp(1.35rem,3vw,2.35rem)] max-[500px]:pt-[0.82rem]">
        <div className="flex items-center justify-between -mr-[0.45rem] mb-[1.45rem] max-[720px]:mb-4">
          <span className="inline-flex items-center gap-[1em] font-mono text-[0.8rem] uppercase tracking-[0.125em] text-[#e6e6e6]">
            <span className="slashes" aria-hidden="true" />
            <span>YAVA Studio</span>
          </span>
          <button
            type="button"
            aria-label="Close project brief"
            onClick={() => dialogRef.current?.close()}
            className="inline-flex items-center justify-center min-w-[40px] min-h-[44px] text-white transition-colors duration-150 hover:text-[#ff2c21]"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <h2
          id="briefTitle"
          className="font-display uppercase font-bold text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.07] tracking-[-0.043em] mb-8"
        >
          {heading}
          <span className="text-[#ff2c21]">.</span>
        </h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="format" className="block mt-[1.35rem] mb-[0.52rem] font-bold text-white">
            What do you need?
          </label>
          <div className="select-box relative">
            <select
              id="format"
              name="format"
              value={format}
              onChange={(e) => {
                setFormat(e.target.value as BriefFormat);
                setStatus('');
                setManualText(null);
              }}
              className="appearance-none cursor-pointer w-full bg-[#1e1e1e] border border-[#414141] rounded-[4px] py-[0.86rem] pl-[0.95rem] pr-[2.5rem] text-[1rem] leading-[1.4] text-white focus:outline focus:outline-1 focus:outline-[#ccc] focus:outline-offset-2"
            >
              {BRIEF_FORMATS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {trial && (
            <p className="mt-3 text-[0.92rem] text-[#bbb] leading-[1.52]">
              One vertical reel up to 30 seconds. Includes captions, sound cleanup and one revision.
            </p>
          )}

          <label htmlFor="notes" className="block mt-[1.35rem] mb-[0.52rem] font-bold text-white">
            Project details <small className="font-normal text-[#adadad] ml-[0.28em]">Optional</small>
          </label>
          <textarea
            id="notes"
            value={notes}
            onChange={(e) => {
              setNotes(e.target.value);
              setStatus('');
              setManualText(null);
            }}
            placeholder="Tell us about your footage, deadline or a reference you like."
            rows={4}
            maxLength={800}
            className="block w-full resize-y bg-[#1e1e1e] border border-[#414141] rounded-[4px] px-[0.95rem] py-[0.86rem] text-[1rem] leading-[1.4] text-white placeholder:text-[#aaa] focus:outline focus:outline-1 focus:outline-[#ccc] focus:outline-offset-2"
          />

          <div className="flex items-center gap-[1.6rem] max-[500px]:gap-[1.2rem] max-[386px]:gap-4 mt-[1.45rem] mb-[1.15rem]">
            <button
              type="submit"
              className="inline-flex items-center justify-center whitespace-nowrap bg-[#dd2018] text-white font-bold text-[1rem] max-[500px]:text-[0.94rem] leading-[1.1] tracking-[-0.027em] min-h-[3.45rem] px-[1.7rem] max-[500px]:px-[1.2rem] max-[386px]:px-[0.95rem] py-[0.875rem] rounded-[5px] transition-colors duration-150 hover:bg-[#ff352a] active:scale-[0.97]"
            >
              Open email draft
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center whitespace-nowrap font-bold text-[1rem] max-[500px]:text-[0.94rem] min-h-[44px] text-white underline underline-offset-[0.32rem] transition-colors duration-150 hover:text-[#ff2c21]"
            >
              Copy brief
            </button>
          </div>

          <div
            id="status"
            role="status"
            aria-live="polite"
            className="text-[0.92rem] leading-[1.52] text-[#f7f7f4] empty:hidden mb-[0.8rem]"
          >
            {status}
          </div>

          {manualText !== null && (
            <textarea
              ref={manualRef}
              id="manual"
              aria-label="Copy this project brief"
              readOnly
              rows={4}
              value={manualText}
              className="block w-full mb-[0.8rem] bg-[#1e1e1e] border border-[#414141] rounded-[4px] px-[0.95rem] py-[0.86rem] text-[0.92rem] leading-[1.45] text-[#f7f7f4]"
            />
          )}

          <p className="text-[0.92rem] text-[#bbb] leading-[1.52]">
            Review and send in your email app, or email{' '}
            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="text-white transition-colors duration-150 hover:text-[#ff2c21]"
            >
              {STUDIO_EMAIL}
            </a>{' '}
            directly.
          </p>
        </form>
      </div>
    </dialog>
  );
}
