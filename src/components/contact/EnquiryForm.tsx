import React, { useEffect, useId, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  List,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  User,
} from 'lucide-react';
import { contactConfig, type ContactLocaleContent } from '../../config/contactConfig';
import {
  ENQUIRY_TOPICS,
  validateContactEnquiryInput,
  type ContactEnquiryErrors,
} from '../../utils/contactValidation';

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme?: 'light' | 'dark' | 'auto';
      callback?: (token: string) => void;
      'expired-callback'?: () => void;
      'error-callback'?: () => void;
    }
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

interface EnquiryFormProps {
  content: ContactLocaleContent['form'];
  availabilityNotice?: string | null;
}

const INITIAL_VALUES = {
  fullName: '',
  mobileNumber: '',
  email: '',
  enquiryAbout: '',
  message: '',
};

export const EnquiryForm: React.FC<EnquiryFormProps> = ({ content, availabilityNotice }) => {
  const formIdPrefix = useId();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactEnquiryErrors>({});
  const [turnstileToken, setTurnstileToken] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const submittingLockRef = useRef(false);
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  const siteKey = contactConfig.turnstileSiteKey;
  const requireTurnstile = Boolean(siteKey);

  // Mount real Cloudflare Turnstile widget strictly when site key is configured
  useEffect(() => {
    if (!siteKey || !turnstileContainerRef.current) return;

    let cancelled = false;

    const mountWidget = () => {
      if (cancelled || !window.turnstile || !turnstileContainerRef.current) return;
      if (turnstileWidgetIdRef.current) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
      turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
        sitekey: siteKey,
        theme: 'light',
        callback: (token: string) => {
          setTurnstileToken(token);
          setErrors((prev) => ({ ...prev, turnstileToken: undefined }));
        },
        'expired-callback': () => {
          setTurnstileToken('');
        },
        'error-callback': () => {
          setTurnstileToken('');
          setErrors((prev) => ({
            ...prev,
            turnstileToken: 'Unable to load security verification. Please refresh and try again.',
          }));
        },
      });
    };

    if (window.turnstile) {
      mountWidget();
    } else {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[data-cf-turnstile="true"]'
      );
      if (existingScript) {
        existingScript.addEventListener('load', mountWidget, { once: true });
      } else {
        const script = document.createElement('script');
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.defer = true;
        script.dataset.cfTurnstile = 'true';
        script.addEventListener('load', mountWidget, { once: true });
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [siteKey]);

  const handleFieldChange = (field: keyof typeof INITIAL_VALUES, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError(null);
    if (submittedRef) setSubmittedRef(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingLockRef.current) return;

    setSubmitError(null);
    setSubmittedRef(null);

    const validation = validateContactEnquiryInput(
      { ...values, turnstileToken },
      { requireTurnstile }
    );

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    submittingLockRef.current = true;
    setIsSubmitting(true);

    try {
      const response = await fetch(contactConfig.enquiryEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: validation.normalized.fullName,
          mobileNumber: validation.normalized.mobileNumber,
          email: validation.normalized.email,
          enquiryAbout: validation.normalized.enquiryAbout,
          message: validation.normalized.message,
          turnstileToken,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        referenceCode?: string;
        errors?: ContactEnquiryErrors;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.errors) {
          setErrors(data.errors);
        }
        setSubmitError(
          data?.message ||
            'Unable to submit your enquiry right now. Please check your details and try again.'
        );
        return;
      }

      setValues(INITIAL_VALUES);
      setTurnstileToken('');
      setSubmittedRef(data.referenceCode || 'CONFIRMED');
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetIdRef.current);
      }
    } catch {
      setSubmitError(
        'A network error occurred while submitting your enquiry. Please try again in a moment.'
      );
    } finally {
      submittingLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    'w-full rounded-[13px] bg-white border text-[14.5px] text-[#102B50] placeholder:text-[#8A9BA8] py-3 pl-11 pr-4 transition-[border-color,box-shadow] duration-200 focus:outline-none focus:border-[#079B50] focus:ring-3 focus:ring-[#079B50]/15';

  return (
    <div id="contact-enquiry-form" className="scroll-mt-24">
      <div className="inline-flex items-center gap-2.5 mb-2.5">
        <span className="w-6 h-[2px] rounded-full bg-[#079B50]" aria-hidden="true" />
        <span className="text-[11.5px] font-bold tracking-[0.14em] uppercase text-[#079B50]">
          {content.eyebrow}
        </span>
      </div>

      <h2 className="font-heading text-[clamp(1.65rem,2.4vw,2.15rem)] font-bold leading-[1.18] tracking-[-0.024em] text-[#102B50]">
        <span>{content.headingPrefix}</span>
        <span className="text-[#079B50]">{content.headingHighlight}</span>
      </h2>

      <p className="mt-2 text-[14.5px] leading-[1.6] text-[#536477]">{content.description}</p>

      {availabilityNotice && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-2xl bg-[#ECF9F3] border border-[#CBEAD9] px-4 py-3 text-[13.5px] text-[#0F3F34]"
        >
          <AlertCircle className="w-4 h-4 text-[#079B50] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{availabilityNotice}</span>
        </div>
      )}

      {submittedRef && (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 rounded-2xl bg-[#ECF9F3] border border-[#9FD9BC] px-4 py-4 text-[#0E432C]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#079B50] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-[14px] font-semibold leading-[1.55]">{content.successMessage}</p>
              <p className="mt-1.5 text-[12.5px] font-medium text-[#006B52] tabular-nums">
                {content.referencePrefix} <span className="font-bold">{submittedRef}</span>
              </p>
            </div>
          </div>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          aria-live="assertive"
          className="mt-5 flex items-start gap-2.5 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-3.5 text-[13.5px] text-[#991B1B]"
        >
          <AlertCircle className="w-4.5 h-4.5 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {/* Row 1: Your Name + Mobile Number */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={`${formIdPrefix}-name`}
              className="block text-[13.5px] font-semibold text-[#102B50] mb-1.5"
            >
              {content.fields.fullNameLabel}{' '}
              <span className="text-[#E53935]" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative">
              <User
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#079B50] stroke-[1.9]"
                aria-hidden="true"
              />
              <input
                id={`${formIdPrefix}-name`}
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={values.fullName}
                onChange={(e) => handleFieldChange('fullName', e.target.value)}
                placeholder={content.fields.fullNamePlaceholder}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? `${formIdPrefix}-name-err` : undefined}
                className={`${inputBaseClass} ${
                  errors.fullName ? 'border-[#DC2626]' : 'border-[#D7E8E0]'
                }`}
              />
            </div>
            {errors.fullName && (
              <p
                id={`${formIdPrefix}-name-err`}
                role="alert"
                className="mt-1 text-[12.5px] font-medium text-[#DC2626]"
              >
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${formIdPrefix}-mobile`}
              className="block text-[13.5px] font-semibold text-[#102B50] mb-1.5"
            >
              {content.fields.mobileLabel}{' '}
              <span className="text-[#E53935]" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative">
              <Phone
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#079B50] stroke-[1.9]"
                aria-hidden="true"
              />
              <input
                id={`${formIdPrefix}-mobile`}
                name="mobileNumber"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                value={values.mobileNumber}
                onChange={(e) => handleFieldChange('mobileNumber', e.target.value)}
                placeholder={content.fields.mobilePlaceholder}
                aria-invalid={Boolean(errors.mobileNumber)}
                aria-describedby={errors.mobileNumber ? `${formIdPrefix}-mobile-err` : undefined}
                className={`${inputBaseClass} tabular-nums ${
                  errors.mobileNumber ? 'border-[#DC2626]' : 'border-[#D7E8E0]'
                }`}
              />
            </div>
            {errors.mobileNumber && (
              <p
                id={`${formIdPrefix}-mobile-err`}
                role="alert"
                className="mt-1 text-[12.5px] font-medium text-[#DC2626]"
              >
                {errors.mobileNumber}
              </p>
            )}
          </div>
        </div>

        {/* Row 2: Email Address */}
        <div>
          <label
            htmlFor={`${formIdPrefix}-email`}
            className="block text-[13.5px] font-semibold text-[#102B50] mb-1.5"
          >
            {content.fields.emailLabel}{' '}
            <span className="text-[#E53935]" aria-hidden="true">
              *
            </span>
          </label>
          <div className="relative">
            <Mail
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#079B50] stroke-[1.9]"
              aria-hidden="true"
            />
            <input
              id={`${formIdPrefix}-email`}
              name="email"
              type="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              placeholder={content.fields.emailPlaceholder}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${formIdPrefix}-email-err` : undefined}
              className={`${inputBaseClass} ${
                errors.email ? 'border-[#DC2626]' : 'border-[#D7E8E0]'
              }`}
            />
          </div>
          {errors.email && (
            <p
              id={`${formIdPrefix}-email-err`}
              role="alert"
              className="mt-1 text-[12.5px] font-medium text-[#DC2626]"
            >
              {errors.email}
            </p>
          )}
        </div>

        {/* Row 3: Enquiry About */}
        <div>
          <label
            htmlFor={`${formIdPrefix}-topic`}
            className="block text-[13.5px] font-semibold text-[#102B50] mb-1.5"
          >
            {content.fields.topicLabel}{' '}
            <span className="text-[#E53935]" aria-hidden="true">
              *
            </span>
          </label>
          <div className="relative">
            <List
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#079B50] stroke-[1.9]"
              aria-hidden="true"
            />
            <select
              id={`${formIdPrefix}-topic`}
              name="enquiryAbout"
              required
              value={values.enquiryAbout}
              onChange={(e) => handleFieldChange('enquiryAbout', e.target.value)}
              aria-invalid={Boolean(errors.enquiryAbout)}
              aria-describedby={errors.enquiryAbout ? `${formIdPrefix}-topic-err` : undefined}
              className={`${inputBaseClass} appearance-none pr-10 cursor-pointer ${
                !values.enquiryAbout ? 'text-[#8A9BA8]' : 'text-[#102B50]'
              } ${errors.enquiryAbout ? 'border-[#DC2626]' : 'border-[#D7E8E0]'}`}
            >
              <option value="">{content.fields.topicPlaceholder}</option>
              {ENQUIRY_TOPICS.map((topic) => (
                <option key={topic} value={topic} className="text-[#102B50]">
                  {topic}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#536477]"
              aria-hidden="true"
            />
          </div>
          {errors.enquiryAbout && (
            <p
              id={`${formIdPrefix}-topic-err`}
              role="alert"
              className="mt-1 text-[12.5px] font-medium text-[#DC2626]"
            >
              {errors.enquiryAbout}
            </p>
          )}
        </div>

        {/* Row 4: Your Message */}
        <div>
          <label
            htmlFor={`${formIdPrefix}-message`}
            className="block text-[13.5px] font-semibold text-[#102B50] mb-1.5"
          >
            {content.fields.messageLabel}{' '}
            <span className="text-[#E53935]" aria-hidden="true">
              *
            </span>
          </label>
          <div className="relative">
            <MessageSquare
              className="pointer-events-none absolute left-3.5 top-3.5 w-4.5 h-4.5 text-[#079B50] stroke-[1.9]"
              aria-hidden="true"
            />
            <textarea
              id={`${formIdPrefix}-message`}
              name="message"
              rows={4}
              required
              value={values.message}
              onChange={(e) => handleFieldChange('message', e.target.value)}
              placeholder={content.fields.messagePlaceholder}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? `${formIdPrefix}-message-err` : undefined}
              className={`${inputBaseClass} resize-y min-h-[118px] leading-[1.6] ${
                errors.message ? 'border-[#DC2626]' : 'border-[#D7E8E0]'
              }`}
            />
          </div>
          {errors.message && (
            <p
              id={`${formIdPrefix}-message-err`}
              role="alert"
              className="mt-1 text-[12.5px] font-medium text-[#DC2626]"
            >
              {errors.message}
            </p>
          )}
        </div>

        {/* Cloudflare Turnstile CAPTCHA (Real integration when configured; honest non-fake status otherwise) */}
        <div className="pt-1">
          {siteKey ? (
            <div>
              <div ref={turnstileContainerRef} className="min-h-[66px]" />
              {errors.turnstileToken && (
                <p role="alert" className="mt-1.5 text-[12.5px] font-medium text-[#DC2626]">
                  {errors.turnstileToken}
                </p>
              )}
            </div>
          ) : (
            <div className="flex items-start gap-2.5 rounded-xl bg-[#F4FBF8] border border-[#DCEEE5] px-3.5 py-2.5 text-[12.5px] text-[#4C6573]">
              <ShieldCheck
                className="w-4 h-4 text-[#079B50] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{content.turnstileNotConfiguredNote}</span>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-1.5">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary-green w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-[15px] font-semibold cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed whitespace-nowrap"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4.5 h-4.5 animate-spin" aria-hidden="true" />
                <span>{content.submittingLabel}</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4 stroke-[2.15]" aria-hidden="true" />
                <span>{content.submitLabel}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.15] btn-arrow" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
