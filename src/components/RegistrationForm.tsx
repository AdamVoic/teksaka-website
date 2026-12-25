import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  FileText,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { BUSINESS, SERVICES } from '../data/siteData';

interface RegistrationFormProps {
  initialService?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

interface FormValues {
  name: string;
  phone: string;
  car: string;
  service: string;
  date: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

function getTodayIso(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().split('T')[0];
}

export function RegistrationForm({
  initialService = '',
  compact = false,
}: RegistrationFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    car: '',
    service: initialService,
    date: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialService) {
      setValues((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = 'Įveskite savo vardą (bent 2 simbolius).';
    }
    const digitsOnly = data.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone = 'Įveskite galiojantį telefono numerį (pvz., +370 614 38383).';
    }
    if (data.car.trim().length < 2) {
      nextErrors.car = 'Nurodykite automobilio markę ir modelį.';
    }
    if (!data.service.trim()) {
      nextErrors.service = 'Pasirinkite reikalingą paslaugą.';
    }
    if (data.date && data.date < getTodayIso()) {
      nextErrors.date = 'Pasirinkite šios dienos arba vėlesnę datą.';
    }
    return nextErrors;
  };

  const handleChange = (
    field: keyof FormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const lines = [
      `Užklausa servisui ${BUSINESS.name}`,
      `Vardas: ${values.name.trim()}`,
      `Telefonas: ${values.phone.trim()}`,
      `Automobilis: ${values.car.trim()}`,
      `Paslauga: ${values.service}`,
      values.date ? `Pageidaujama data: ${values.date}` : null,
      values.notes.trim() ? `Papildoma informacija: ${values.notes.trim()}` : null,
    ].filter(Boolean);

    setPreparedSummary(lines.join('\n'));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setPreparedSummary(null);
    setCopied(false);
  };

  if (preparedSummary) {
    return (
      <div className="space-y-6">
        <div className="p-5 bg-[#0E1113] border border-[#B8F500]/45 space-y-2.5">
          <div className="flex items-start gap-3">
            <AlertCircle
              className="w-5 h-5 text-[#B8F500] shrink-0 mt-0.5"
              strokeWidth={1.9}
            />
            <div className="space-y-1.5">
              <h3 className="text-base font-semibold text-[#F5F7F8]">
                Užklausos juodraštis paruoštas (demonstracinė forma)
              </h3>
              <p className="text-sm leading-relaxed text-[#B8C0C8]">
                Tai yra demonstracinė forma – duomenys niekur nebuvo išsiųsti ir
                vizitas dar <strong className="text-[#F5F7F8] font-semibold">neužregistruotas</strong>. Norėdami
                susitarti dėl tikslaus laiko, paskambinkite į servisą.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#0A0B0C] border border-white/12 p-5">
          <div className="flex items-center gap-2 text-xs font-medium text-[#9EA7B0] mb-3">
            <FileText className="w-3.5 h-3.5 text-[#B8F500]" strokeWidth={1.8} />
            <span>Paruoštas užklausos tekstas</span>
          </div>
          <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[#E6EBEF]">
            {preparedSummary}
          </pre>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={BUSINESS.phoneHref}
            className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#B8F500] hover:bg-[#CAFF2E] text-[#0A0B0C] text-[15px] font-semibold transition-colors min-h-[48px] whitespace-nowrap"
          >
            <Phone className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span className="tabular-nums">Skambinti {BUSINESS.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#14171A] hover:bg-[#1E2227] border border-white/20 text-[#F5F7F8] text-sm font-medium transition-colors cursor-pointer min-h-[48px] whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#B8F500]" strokeWidth={2} />
                <span>Nukopijuota</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#9EA7B0]" strokeWidth={1.75} />
                <span>Kopijuoti tekstą</span>
              </>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 text-sm text-[#9EA7B0] hover:text-[#F5F7F8] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>Redaguoti užklausą</span>
        </button>
      </div>
    );
  }

  const inputBase =
    'w-full bg-[#0A0B0C] border text-[#F5F7F8] placeholder-[#6B747E] px-4 py-3 text-[15px] transition-colors focus:border-[#B8F500] focus:outline-none min-h-[46px]';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <p className="text-xs leading-relaxed text-[#A7B0B9] p-3.5 bg-[#0A0B0C]/75 border border-white/10">
        Pastaba: tai demonstracinė registracijos forma. Ji paruošia užklausos
        tekstą, tačiau automatiškai vizito neužsako – laikui suderinti visada
        galite paskambinti{' '}
        <a
          href={BUSINESS.phoneHref}
          className="text-[#B8F500] hover:underline whitespace-nowrap tabular-nums"
        >
          {BUSINESS.phoneDisplay}
        </a>
        .
      </p>

      <div
        className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}
      >
        <div>
          <label
            htmlFor={compact ? 'modal-name' : 'page-name'}
            className="block text-sm font-medium text-[#E6EBEF] mb-1.5"
          >
            Vardas *
          </label>
          <input
            id={compact ? 'modal-name' : 'page-name'}
            type="text"
            autoComplete="name"
            placeholder="Jūsų vardas"
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            className={`${inputBase} ${
              errors.name ? 'border-[#FF6B6B]' : 'border-white/15'
            }`}
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-[#FF8C8C]">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={compact ? 'modal-phone' : 'page-phone'}
            className="block text-sm font-medium text-[#E6EBEF] mb-1.5"
          >
            Telefono numeris *
          </label>
          <input
            id={compact ? 'modal-phone' : 'page-phone'}
            type="tel"
            autoComplete="tel"
            placeholder="+370 6XX XXXXX"
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBase} tabular-nums ${
              errors.phone ? 'border-[#FF6B6B]' : 'border-white/15'
            }`}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-[#FF8C8C]">{errors.phone}</p>
          )}
        </div>
      </div>

      <div
        className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}
      >
        <div>
          <label
            htmlFor={compact ? 'modal-car' : 'page-car'}
            className="block text-sm font-medium text-[#E6EBEF] mb-1.5"
          >
            Automobilio markė ir modelis *
          </label>
          <input
            id={compact ? 'modal-car' : 'page-car'}
            type="text"
            placeholder="Pvz., Volvo V60, 2018 m."
            value={values.car}
            onChange={(e) => handleChange('car', e.target.value)}
            aria-invalid={Boolean(errors.car)}
            className={`${inputBase} ${
              errors.car ? 'border-[#FF6B6B]' : 'border-white/15'
            }`}
          />
          {errors.car && (
            <p className="mt-1.5 text-xs text-[#FF8C8C]">{errors.car}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={compact ? 'modal-service' : 'page-service'}
            className="block text-sm font-medium text-[#E6EBEF] mb-1.5"
          >
            Reikalinga paslauga *
          </label>
          <select
            id={compact ? 'modal-service' : 'page-service'}
            value={values.service}
            onChange={(e) => handleChange('service', e.target.value)}
            aria-invalid={Boolean(errors.service)}
            className={`${inputBase} ${
              errors.service ? 'border-[#FF6B6B]' : 'border-white/15'
            }`}
          >
            <option value="">Pasirinkite paslaugą</option>
            {SERVICES.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Kita / Reikalinga apžiūra">
              Kita / Reikalinga apžiūra
            </option>
          </select>
          {errors.service && (
            <p className="mt-1.5 text-xs text-[#FF8C8C]">{errors.service}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={compact ? 'modal-date' : 'page-date'}
          className="block text-sm font-medium text-[#E6EBEF] mb-1.5"
        >
          Pageidaujama vizito data
        </label>
        <input
          id={compact ? 'modal-date' : 'page-date'}
          type="date"
          min={getTodayIso()}
          value={values.date}
          onChange={(e) => handleChange('date', e.target.value)}
          aria-invalid={Boolean(errors.date)}
          className={`${inputBase} tabular-nums ${
            errors.date ? 'border-[#FF6B6B]' : 'border-white/15'
          }`}
        />
        {errors.date && (
          <p className="mt-1.5 text-xs text-[#FF8C8C]">{errors.date}</p>
        )}
      </div>

      <div>
        <label
          htmlFor={compact ? 'modal-notes' : 'page-notes'}
          className="block text-sm font-medium text-[#E6EBEF] mb-1.5"
        >
          Papildoma informacija
        </label>
        <textarea
          id={compact ? 'modal-notes' : 'page-notes'}
          rows={compact ? 3 : 4}
          placeholder="Trumpai aprašykite pastebėtus simptomus ar klausimus..."
          value={values.notes}
          onChange={(e) => handleChange('notes', e.target.value)}
          className={`${inputBase} border-white/15 resize-y min-h-[96px]`}
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex items-center justify-center px-7 py-3.5 bg-[#B8F500] hover:bg-[#CAFF2E] text-[#0A0B0C] text-[15px] font-semibold transition-colors cursor-pointer min-h-[48px] whitespace-nowrap"
        >
          Paruošti užklausą
        </button>

        <a
          href={BUSINESS.phoneHref}
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-white/20 hover:border-white/40 text-[#F5F7F8] text-sm font-medium transition-colors min-h-[48px] whitespace-nowrap"
        >
          <Phone className="w-4 h-4 text-[#B8F500] shrink-0" strokeWidth={1.75} />
          <span className="tabular-nums">Skambinti dabar</span>
        </a>
      </div>
    </form>
  );
}
