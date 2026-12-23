import React, { useEffect, useId, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Hash,
  Loader2,
  Phone,
  ShieldCheck,
  Stethoscope,
  User,
  type LucideIcon,
} from 'lucide-react';
import {
  APPOINTMENT_DEPARTMENTS,
  APPOINTMENT_TYPES,
  getAppointmentDoctors,
} from '../config/appointmentConfig';
import { HOME_CONTENT_BY_LANG } from '../config/homeContentByLang';
import { getTeamMemberBySlug } from '../config/teamData';
import { getLocalizedTeamMember } from '../config/teamTranslations';
import { useLanguage, type SiteLanguage } from '../context/LanguageContext';
import {
  createSubmissionFingerprint,
  getAppointmentDepartmentForService,
  getTodayIsoDate,
  normalizeXrayLabel,
  validateAppointmentInput,
  type AppointmentValidationErrors,
} from '../utils/appointmentValidation';
import { trackEvent } from '../utils/analytics';

export interface AppointmentServiceSelection {
  service: string;
}

interface AppointmentFormProps {
  serviceSelection?: AppointmentServiceSelection;
}

interface SubmissionSuccess {
  referenceCode: string;
  fullName: string;
  age: number;
  service: string;
  preferredDate: string;
  appointmentType: string;
  department: string;
  doctorId: string;
  doctorName: string;
  message?: string;
}

interface SubmissionError {
  key: 'duplicateError' | 'reviewError' | 'genericError' | 'networkError';
  message?: string;
}

function getDoctorLabel(doctorId: string, fallback: string, language: SiteLanguage) {
  if (language === 'en') return fallback;
  const member = getTeamMemberBySlug(doctorId);
  return member ? getLocalizedTeamMember(member, language).displayName : fallback;
}

const VALIDATION_ERROR_TRANSLATIONS: Record<SiteLanguage, Record<string, string>> = {
  en: {},
  mr: {
    'Please select an appointment type.': 'कृपया अपॉइंटमेंटचा प्रकार निवडा.',
    'Please select a department.': 'कृपया विभाग निवडा.',
    'Please select a doctor for this department.': 'कृपया या विभागातील डॉक्टर निवडा.',
    'The selected service must match the department.': 'निवडलेली सेवा आणि विभाग जुळणे आवश्यक आहे.',
    'Please enter your full name.': 'कृपया तुमचे पूर्ण नाव लिहा.',
    'Name must be at least 2 characters.': 'नाव किमान २ अक्षरांचे असावे.',
    'Please enter a valid full name.': 'कृपया वैध पूर्ण नाव लिहा.',
    'Please enter the patient’s age.': 'कृपया रुग्णाचे वय लिहा.',
    'Enter an age from 0 to 130 in whole years.': '० ते १३० दरम्यान पूर्ण वर्षांमध्ये वय लिहा.',
    'Please enter your mobile number.': 'कृपया तुमचा मोबाईल क्रमांक लिहा.',
    'Enter a valid 10-digit Indian mobile number.': 'कृपया वैध १० अंकी भारतीय मोबाईल क्रमांक लिहा.',
    'Please select a service.': 'कृपया सेवा निवडा.',
    'Please choose an approved clinic service.': 'कृपया क्लिनिकमधील मान्य सेवा निवडा.',
    'Please choose a preferred date.': 'कृपया पसंतीची तारीख निवडा.',
    'Please select a valid date.': 'कृपया वैध तारीख निवडा.',
    'Please select today or a future date.': 'कृपया आजची किंवा पुढील तारीख निवडा.',
  },
  hi: {
    'Please select an appointment type.': 'कृपया अपॉइंटमेंट का प्रकार चुनें।',
    'Please select a department.': 'कृपया विभाग चुनें।',
    'Please select a doctor for this department.': 'कृपया इस विभाग में एक डॉक्टर चुनें।',
    'The selected service must match the department.': 'चुनी गई सेवा विभाग से मेल खानी चाहिए।',
    'Please enter your full name.': 'कृपया अपना पूरा नाम लिखें।',
    'Name must be at least 2 characters.': 'नाम कम से कम 2 अक्षरों का होना चाहिए।',
    'Please enter a valid full name.': 'कृपया एक मान्य पूरा नाम लिखें।',
    'Please enter the patient’s age.': 'कृपया रोगी की आयु लिखें।',
    'Enter an age from 0 to 130 in whole years.': '० से १३० के बीच पूरे वर्षों में आयु लिखें।',
    'Please enter your mobile number.': 'कृपया अपना मोबाइल नंबर लिखें।',
    'Enter a valid 10-digit Indian mobile number.': 'कृपया एक मान्य 10 अंकों का भारतीय मोबाइल नंबर लिखें।',
    'Please select a service.': 'कृपया एक सेवा चुनें।',
    'Please choose an approved clinic service.': 'कृपया क्लिनिक की मान्य सेवा चुनें।',
    'Please choose a preferred date.': 'कृपया पसंदीदा तारीख चुनें।',
    'Please select a valid date.': 'कृपया एक मान्य तारीख चुनें।',
    'Please select today or a future date.': 'कृपया आज की या आने वाली तारीख चुनें।',
  },
};

const EMPTY_FORM = {
  fullName: '',
  age: '',
  phoneNumber: '',
  service: '',
  preferredDate: '',
  appointmentType: '',
  department: '',
  doctorId: '',
};

function getDepartmentFields(department: string) {
  const doctors = getAppointmentDoctors(department);
  return { department, doctorId: doctors.length === 1 ? doctors[0].value : '' };
}

function getPrefilledService(value: string) {
  const service = normalizeXrayLabel(value);
  return { service, ...getDepartmentFields(getAppointmentDepartmentForService(service)) };
}

function getInputClassName(hasError: boolean, extraPadding = 'pl-10 pr-3.5') {
  return `w-full min-w-0 h-[52px] text-[16px] ${extraPadding} rounded-[13px] text-[#09254A] placeholder:text-[#7D919D] bg-white/82 backdrop-blur-sm border shadow-[inset_0_1px_2px_rgba(9,37,74,0.03)] transition-all duration-200 focus:outline-none focus:bg-white ${
    hasError
      ? 'border-[#E04436] focus:border-[#E04436] focus:ring-3 focus:ring-[#E04436]/12'
      : 'border-[#CFE7DC] hover:border-[#A7D8C2] focus:border-[#009747] focus:ring-3 focus:ring-[#009747]/14'
  }`;
}

interface AppointmentSelectFieldProps {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  icon: LucideIcon;
  options: readonly { value: string; label: string }[];
  value: string;
  error?: string;
  hint?: string;
  onChange: (value: string) => void;
}

function AppointmentSelectField({
  id,
  name,
  label,
  placeholder,
  icon: Icon,
  options,
  value,
  error,
  hint,
  onChange,
}: AppointmentSelectFieldProps) {
  const description = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(' ');

  return (
    <div data-form-row>
      <label htmlFor={id} className="block text-[13px] font-bold text-[#09254A] mb-1.5">
        {label} <span className="text-[#FF4935]" aria-hidden="true">*</span>
      </label>
      <div className="relative">
        <Icon
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 z-10 w-[17px] h-[17px] text-[#009747]"
          aria-hidden="true"
        />
        <select
          id={id}
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-required="true"
          aria-invalid={Boolean(error)}
          aria-describedby={description || undefined}
          className={`appearance-none cursor-pointer ${getInputClassName(Boolean(error), 'pl-10 pr-9')} ${
            value ? 'text-[#09254A]' : 'text-[#7D919D]'
          }`}
        >
          <option value="" disabled>{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value} className="text-[#09254A]">
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 z-10 w-4 h-4 text-[#536B78]"
          aria-hidden="true"
        />
      </div>
      {hint && <p id={`${id}-hint`} className="mt-1 text-[12px] text-[#526775]">{hint}</p>}
      {error && <p id={`${id}-err`} role="alert" className="mt-1 text-[12px] text-[#D13426]">{error}</p>}
    </div>
  );
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({
  serviceSelection,
}) => {
  const id = useId();
  const { language } = useLanguage();
  const { appointment, appointmentForm: copy } = HOME_CONTENT_BY_LANG[language];
  const [formData, setFormData] = useState(() => ({
    ...EMPTY_FORM,
    ...getPrefilledService(serviceSelection?.service ?? ''),
  }));
  const [errors, setErrors] = useState<AppointmentValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<SubmissionError | null>(null);
  const [successData, setSuccessData] = useState<SubmissionSuccess | null>(null);
  const [lastFingerprint, setLastFingerprint] = useState<string | null>(null);

  const hasStartedRef = useRef(false);

  const minDate = getTodayIsoDate();
  const types = APPOINTMENT_TYPES.map(({ value }) => ({ value, label: copy.appointmentTypes[value] }));
  const departments = APPOINTMENT_DEPARTMENTS.map(({ value }) => ({ value, label: copy.departments[value] }));
  const doctors = getAppointmentDoctors(formData.department).map(({ value, label }) => ({
    value,
    label: getDoctorLabel(value, label, language),
  }));
  const serviceLabel = (service: string) => copy.serviceOptionLabels[service] ?? service;
  const fieldError = (field: keyof AppointmentValidationErrors) => {
    const error = errors[field];
    return error ? VALIDATION_ERROR_TRANSLATIONS[language][error] ?? error : undefined;
  };

  useEffect(() => {
    if (!serviceSelection) return;
    const prefilled = getPrefilledService(serviceSelection.service);
    setFormData((prev) => ({
      ...prev,
      ...prefilled,
      doctorId: prefilled.department === prev.department ? prev.doctorId || prefilled.doctorId : prefilled.doctorId,
    }));
    setErrors((prev) => ({ ...prev, service: undefined, department: undefined, doctorId: undefined }));
    setServerError(null);
    setSuccessData(null);
  }, [serviceSelection]);

  const handleFormStart = () => {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;
    trackEvent('appointment_form_start');
  };

  const handleFieldChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) {
      setServerError(null);
    }
  };

  const handleDepartmentChange = (department: string) => {
    setFormData((prev) => ({
      ...prev,
      ...getDepartmentFields(department),
      service: getAppointmentDepartmentForService(prev.service) === department ? prev.service : '',
    }));
    setErrors((prev) => ({ ...prev, service: undefined, department: undefined, doctorId: undefined }));
    setServerError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const validation = validateAppointmentInput(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setServerError(null);
      return;
    }

    const fingerprint = createSubmissionFingerprint(validation.normalized);
    if (lastFingerprint && lastFingerprint === fingerprint) {
      setServerError({ key: 'duplicateError' });
      return;
    }

    setSubmitting(true);
    setErrors({});
    setServerError(null);

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.normalized),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok || !payload?.ok) {
        if (payload?.errors) {
          setErrors(payload.errors);
        }
        const key = payload?.code === 'DUPLICATE_REQUEST'
          ? 'duplicateError'
          : payload?.errors ? 'reviewError' : 'genericError';
        setServerError({ key, message: payload?.message });
        return;
      }

      trackEvent('appointment_submit');
      const request = validation.normalized;
      setLastFingerprint(fingerprint);
      setSuccessData({
        referenceCode: payload.referenceCode,
        fullName: payload.request?.fullName ?? request.fullName,
        age: payload.request?.age ?? request.age,
        service: payload.request?.service ?? request.service,
        preferredDate: payload.request?.preferredDate ?? request.preferredDate,
        appointmentType: request.appointmentType ?? '',
        department: request.department ?? '',
        doctorId: request.doctorId ?? '',
        doctorName: payload.request?.doctorName ?? getAppointmentDoctors(request.department ?? '')
          .find((doctor) => doctor.value === request.doctorId)?.label ?? '',
        message: payload.message,
      });
    } catch {
      setServerError({ key: 'networkError' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(EMPTY_FORM);
    setErrors({});
    setServerError(null);
    setSuccessData(null);
  };

  const bookedDepartment = departments.find((department) => department.value === successData?.department)?.label;
  const bookedService = successData && getAppointmentDepartmentForService(successData.service)
    ? serviceLabel(successData.service)
    : undefined;

  return (
    <div className="pt-6 sm:pt-8">
      {successData ? (
        <div
          role="status"
          aria-live="polite"
          data-testid="appointment-success"
          className="py-1 text-left"
        >
          <div className="flex items-start gap-3.5">
            <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#E4F8EE] to-[#CEEFDF] border border-white text-[#009747] flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
              <CheckCircle2 className="w-5 h-5" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#008477]">
                {copy.successEyebrow}
              </p>
              <h4 className="mt-1 text-[19px] font-extrabold text-[#09254A]">
                {copy.successGreetingPrefix}{successData.fullName}
              </h4>
              <p className="mt-1.5 text-[14px] leading-[1.55] text-[#455B69]">
                {(language === 'en' && successData.message) || copy.successDefaultMessage}
              </p>

              <dl className="mt-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-[#D4ECE1] p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                {[
                  [copy.refLabel, successData.referenceCode],
                  [copy.ageLabel, successData.age.toLocaleString(language)],
                  [copy.preferredDateLabel, successData.preferredDate],
                  [copy.appointmentTypeLabel, types.find((type) => type.value === successData.appointmentType)?.label],
                  [copy.doctorLabel, getDoctorLabel(successData.doctorId, successData.doctorName, language)],
                  [copy.departmentLabel, [bookedDepartment, bookedService].filter(Boolean).join(' · ')],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[11px] font-semibold text-[#677982] uppercase">{label}</dt>
                    <dd className="font-bold text-[#09254A] tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn-secondary-outline px-5 py-2.5 text-[13.5px] font-semibold cursor-pointer"
                >
                  {copy.submitAnotherLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} onChange={handleFormStart} noValidate>
          <fieldset disabled={submitting} className="min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
            {/* Field 1: Full Name */}
            <div data-form-row>
              <label
                htmlFor={`${id}-appt-full-name`}
                className="block text-[13px] font-bold text-[#09254A] mb-1.5"
              >
                {copy.fullNameLabel} <span className="text-[#FF4935]" aria-hidden="true">*</span>
              </label>
              <div className="relative">
                <User
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 z-10 w-[17px] h-[17px] text-[#009747]"
                  aria-hidden="true"
                />
                <input
                  id={`${id}-appt-full-name`}
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder={copy.fullNamePlaceholder}
                  value={formData.fullName}
                  onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? `${id}-appt-full-name-err` : undefined}
                  className={getInputClassName(Boolean(errors.fullName))}
                />
              </div>
              {errors.fullName && (
                <p id={`${id}-appt-full-name-err`} role="alert" className="mt-1 text-[12px] text-[#D13426]">
                  {fieldError('fullName')}
                </p>
              )}
            </div>

            <div data-form-row>
              <label
                htmlFor={`${id}-appt-age`}
                className="block text-[13px] font-bold text-[#09254A] mb-1.5"
              >
                {copy.ageLabel} <span className="text-[#FF4935]" aria-hidden="true">*</span>
              </label>
              <div className="relative">
                <Hash
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 z-10 w-[17px] h-[17px] text-[#009747]"
                  aria-hidden="true"
                />
                <input
                  id={`${id}-appt-age`}
                  name="age"
                  type="text"
                  inputMode="numeric"
                  placeholder={copy.agePlaceholder}
                  value={formData.age}
                  onChange={(event) => handleFieldChange('age', event.currentTarget.value)}
                  aria-required="true"
                  aria-invalid={Boolean(errors.age)}
                  aria-describedby={errors.age ? `${id}-appt-age-err` : `${id}-appt-age-hint`}
                  className={getInputClassName(Boolean(errors.age))}
                />
              </div>
              {errors.age ? (
                <p id={`${id}-appt-age-err`} role="alert" className="mt-1 text-[12px] text-[#D13426]">
                  {fieldError('age')}
                </p>
              ) : (
                <p id={`${id}-appt-age-hint`} className="mt-1 text-[12px] text-[#526775]">
                  {copy.ageHint}
                </p>
              )}
            </div>

            {/* Phone Number */}
            <div data-form-row>
              <label
                htmlFor={`${id}-appt-phone`}
                className="block text-[13px] font-bold text-[#09254A] mb-1.5"
              >
                {copy.phoneLabel} <span className="text-[#FF4935]" aria-hidden="true">*</span>
              </label>
              <div className="relative">
                <Phone
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 z-10 w-[17px] h-[17px] text-[#009747]"
                  aria-hidden="true"
                />
                <input
                  id={`${id}-appt-phone`}
                  name="phoneNumber"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder={copy.phonePlaceholder}
                  value={formData.phoneNumber}
                  onChange={(e) => handleFieldChange('phoneNumber', e.target.value)}
                  aria-invalid={Boolean(errors.phoneNumber)}
                  aria-describedby={errors.phoneNumber ? `${id}-appt-phone-err` : undefined}
                  className={getInputClassName(Boolean(errors.phoneNumber))}
                />
              </div>
              {errors.phoneNumber && (
                <p id={`${id}-appt-phone-err`} role="alert" className="mt-1 text-[12px] text-[#D13426]">
                  {fieldError('phoneNumber')}
                </p>
              )}
            </div>

            <AppointmentSelectField
              id={`${id}-appt-type`}
              name="appointmentType"
              label={copy.appointmentTypeLabel}
              placeholder={copy.appointmentTypePlaceholder}
              icon={ClipboardList}
              options={types}
              value={formData.appointmentType}
              error={fieldError('appointmentType')}
              onChange={(value) => handleFieldChange('appointmentType', value)}
            />

            <AppointmentSelectField
              id={`${id}-appt-department`}
              name="department"
              label={copy.departmentLabel}
              placeholder={copy.departmentPlaceholder}
              icon={Stethoscope}
              options={departments}
              value={formData.department}
              hint={formData.service ? `${copy.requestedServiceLabel} · ${serviceLabel(formData.service)}` : undefined}
              error={fieldError('department') ?? fieldError('service')}
              onChange={handleDepartmentChange}
            />

            {formData.department && (
              <AppointmentSelectField
                id={`${id}-appt-doctor`}
                name="doctorId"
                label={formData.department === 'investigation' ? copy.radiologyDoctorLabel : copy.doctorLabel}
                placeholder={copy.doctorPlaceholder}
                icon={User}
                options={doctors}
                value={formData.doctorId}
                error={fieldError('doctorId')}
                onChange={(value) => handleFieldChange('doctorId', value)}
              />
            )}

            {/* Preferred Date */}
            <div data-form-row>
              <label
                htmlFor={`${id}-appt-date`}
                className="block text-[13px] font-bold text-[#09254A] mb-1.5"
              >
                {copy.dateLabel} <span className="text-[#FF4935]" aria-hidden="true">*</span>
              </label>
              <div className="relative">
                <CalendarDays
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 z-10 w-[17px] h-[17px] text-[#009747]"
                  aria-hidden="true"
                />
                <input
                  id={`${id}-appt-date`}
                  name="preferredDate"
                  type="date"
                  min={minDate}
                  value={formData.preferredDate}
                  onChange={(e) => handleFieldChange('preferredDate', e.target.value)}
                  aria-invalid={Boolean(errors.preferredDate)}
                  aria-describedby={errors.preferredDate ? `${id}-appt-date-err` : undefined}
                  className={`${getInputClassName(Boolean(errors.preferredDate))} ${
                    formData.preferredDate ? 'text-[#09254A]' : 'text-[#7D919D]'
                  }`}
                />
              </div>
              {errors.preferredDate && (
                <p id={`${id}-appt-date-err`} role="alert" className="mt-1 text-[12px] text-[#D13426]">
                  {fieldError('preferredDate')}
                </p>
              )}
            </div>
          </fieldset>

          {serverError && (
            <div
              role="alert"
              className="mt-4 rounded-xl bg-[#FFF3F2]/95 border border-[#F5C6C2] px-3.5 py-2.5 flex items-start gap-2 text-[13px] text-[#B92A1E]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{(language === 'en' && serverError.message) || copy[serverError.key]}</span>
            </div>
          )}

          {/* Footer Bar: Reassurance + Primary CTA */}
          <div className="mt-6 pt-5 border-t border-[#D6EDE2]/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start sm:items-center gap-2 text-[12.5px] text-[#526775]">
              <ShieldCheck className="w-4 h-4 text-[#009747] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
              <span>{appointment.confirmationNote}</span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary-green w-full sm:w-auto shrink-0 min-w-[220px] px-7 py-3 text-[14px] font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{copy.submittingLabel}</span>
                </>
              ) : (
                <>
                  <span>{appointment.submitLabel}</span>
                  <ArrowRight className="w-4 h-4 btn-arrow" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
