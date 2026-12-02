import React from 'react';
import { X, ExternalLink } from 'lucide-react';
import { useI18n } from '../i18n/index.js';

const REPO_URL = 'https://github.com/mmdn814/deconstruction-dozen';

const Section = ({ title, children }) => (
  <section className="space-y-1">
    <h3 className="text-xs font-black text-slate-800">{title}</h3>
    <div className="text-[12.5px] text-slate-600 leading-relaxed">{children}</div>
  </section>
);

const Link = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-blue-600 font-bold hover:underline mt-1">
    {children}
    <ExternalLink className="w-3 h-3" />
  </a>
);

// 关于：项目介绍、开源授权、声音来源与署名、隐私说明
export const AboutModal = ({ open, onClose }) => {
  const { t } = useI18n();
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-end sm:items-center justify-center p-0 sm:p-3" onClick={onClose}>
      <div
        className="bg-white w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 sticky top-0 bg-white">
          <div className="flex items-center gap-2">
            <img src="./icon-192.png" alt="" className="w-6 h-6 rounded-md" />
            <span className="text-sm font-black text-slate-900">{t('about.title')}</span>
          </div>
          <button type="button" onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:bg-slate-100" aria-label={t('common.close')}>
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-4 space-y-4">
          <p className="text-[13px] text-slate-700 leading-relaxed">{t('about.mission')}</p>
          <Section title={t('about.how.title')}>{t('about.how.body')}</Section>
          <Section title={t('about.open.title')}>
            <p>{t('about.open.body')}</p>
            <Link href={REPO_URL}>{t('about.open.link')}</Link>
          </Section>
          <Section title={t('about.audio.title')}>
            <p>{t('about.audio.body')}</p>
            <Link href={`${REPO_URL}/blob/main/public/audio/CREDITS-real-voices.txt`}>{t('about.audio.link')}</Link>
          </Section>
          <Section title={t('about.privacy.title')}>{t('about.privacy.body')}</Section>
          <Section title={t('about.thanks.title')}>{t('about.thanks.body')}</Section>
        </div>
      </div>
    </div>
  );
};
