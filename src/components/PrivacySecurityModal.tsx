import React from 'react';
import { X, Trash2 } from 'lucide-react';
import { ZetaPsycLogo } from './ZetaPsycLogo';
import { useLanguage } from '../i18n/LanguageContext';

interface PrivacySecurityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClearAll: () => void;
  hasActiveData: boolean;
}

export const PrivacySecurityModal: React.FC<PrivacySecurityModalProps> = ({
  isOpen,
  onClose,
  onClearAll,
  hasActiveData,
}) => {
  const { t } = useLanguage();
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141B19]/45 backdrop-blur-[2px] no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-dialog-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#FFFFFF] border border-[#DAE0DD] rounded-xl p-6 sm:p-9 shadow-lg animate-settle"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#DAE0DD]">
          <div className="flex items-center gap-3">
            <ZetaPsycLogo size={36} variant="badge" />
            <div>
              <h2 id="privacy-dialog-title" className="text-xl font-serif font-medium text-[#141B19]">
                {t.privacyModal.title}
              </h2>
              <p className="text-xs text-[#687470]">
                ZetaPsyc · Powered by Tekzilver
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy details"
            className="p-2 text-[#687470] hover:text-[#141B19] rounded-md hover:bg-[#EFF2F0] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-6 space-y-6 text-sm text-[#4B5653] leading-relaxed">
          <p className="text-[#141B19]">
            {t.privacyModal.intro}
          </p>

          <dl className="divide-y divide-[#EFF2F0] border-y border-[#EFF2F0]">
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="font-semibold text-[#141B19]">Local Storage & Cookies</dt>
              <dd className="sm:col-span-2">Zero use of cookies, localStorage, sessionStorage, or IndexedDB.</dd>
            </div>
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="font-semibold text-[#141B19]">Server Transmission</dt>
              <dd className="sm:col-span-2">No backend database, no API submissions, and no response logging. All scoring runs locally in TypeScript inside your browser.</dd>
            </div>
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="font-semibold text-[#141B19]">Trackers & Accounts</dt>
              <dd className="sm:col-span-2">No sign-in, no email collection, no advertising pixels, and no behavioral analytics scripts.</dd>
            </div>
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="font-semibold text-[#141B19]">GitHub Pages Static Host</dt>
              <dd className="sm:col-span-2">Compiled as pure HTML, CSS, and JS—auditable directly in source code with zero server-side secret exposure.</dd>
            </div>
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
              <dt className="font-semibold text-[#141B19]">Referrer Policy</dt>
              <dd className="sm:col-span-2">Configured with <span className="font-mono text-xs text-[#141B19]">no-referrer</span> and strict React escaping (no unsafe HTML injection).</dd>
            </div>
          </dl>

          <p className="text-xs text-[#687470]">
            Note for Printing: Choosing “Print / Save PDF” hands the formatted page directly to your own browser print dialog. ZetaPsyc never receives or stores a copy of your printout.
          </p>
        </div>

        <div className="pt-5 border-t border-[#DAE0DD] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={!hasActiveData}
            onClick={() => {
              onClearAll();
              onClose();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#8F493C] border border-[#DAE0DD] rounded-md hover:bg-[#FAF2F0] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            {t.privacyModal.wipeBtn}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-medium bg-[#184E43] text-white rounded-md hover:bg-[#113A32] transition-colors cursor-pointer"
          >
            {t.privacyModal.doneBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
