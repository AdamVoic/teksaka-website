import { useEffect } from 'react';
import { X } from 'lucide-react';
import { RegistrationForm } from './RegistrationForm';

interface RegistrationModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export function RegistrationModal({
  isOpen,
  initialService = '',
  onClose,
}: RegistrationModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#0A0B0C]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="registration-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-[#121518] border border-white/15 p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B8F500] mb-1.5">
              Registracija vizitui
            </p>
            <h2
              id="registration-modal-title"
              className="text-2xl font-bold tracking-[-0.02em] text-[#F5F7F8]"
            >
              Paruošti serviso užklausą
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Uždaryti registracijos langą"
            className="inline-flex items-center justify-center w-10 h-10 text-[#9EA7B0] hover:text-[#F5F7F8] hover:bg-white/5 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        <RegistrationForm initialService={initialService} compact />
      </div>
    </div>
  );
}
