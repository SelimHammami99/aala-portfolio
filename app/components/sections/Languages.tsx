'use client';

import { useI18n } from '@/app/contexts/I18nContext';
import languagesData from '@/data/languages.json';
import { Awards } from "@/components/ui/award"

export function Languages() {
  const { t, language } = useI18n();

  return (
    <section id="languages" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
          {t('sections.languages')}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {languagesData.map((lang, index) => (


            <Awards
              key={index}
              variant="badge"
              title={lang.name[language]}
              subtitle={lang.proficiency[language]}
              icon={lang.icon}
            />

          ))}
        </div>
      </div>
    </section>
  );
}
