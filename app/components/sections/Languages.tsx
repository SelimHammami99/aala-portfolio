'use client';

import { useI18n } from '@/app/contexts/I18nContext';
import languagesData from '@/data/languages.json';
import { Awards } from "@/components/ui/award"

export function Languages() {
  const { t, language } = useI18n();

  return (
    <section
      id="languages"
      className="py-12 sm:py-16 flex items-center justify-center px-4 sm:px-6 lg:px-8"
    >
      <div className="container mx-auto max-w-2xl">
        <h1 className="text-foreground mb-8 text-center text-4xl font-bold tracking-tight sm:text-5xl">
          {t('sections.languages')}
        </h1>
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {languagesData.map((lang, index) => (
            <Awards
              key={index}
              variant="badge"
              title={lang.name[language]}
              subtitle={lang.proficiency[language]}
              icon={lang.icon}
              className="h-32"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
